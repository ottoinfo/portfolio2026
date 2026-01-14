'use client';

import { Box, Typography, Button } from '@mui/material';
import { useState, useEffect, useCallback, useRef } from 'react';

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

// Tetromino shapes
const TETROMINOES = {
  I: [
    [[1, 1, 1, 1]],
    [[1], [1], [1], [1]],
  ],
  O: [
    [[1, 1], [1, 1]],
  ],
  T: [
    [[0, 1, 0], [1, 1, 1]],
    [[1, 0], [1, 1], [1, 0]],
    [[1, 1, 1], [0, 1, 0]],
    [[0, 1], [1, 1], [0, 1]],
  ],
  S: [
    [[0, 1, 1], [1, 1, 0]],
    [[1, 0], [1, 1], [0, 1]],
  ],
  Z: [
    [[1, 1, 0], [0, 1, 1]],
    [[0, 1], [1, 1], [1, 0]],
  ],
  J: [
    [[1, 0, 0], [1, 1, 1]],
    [[1, 1], [1, 0], [1, 0]],
    [[1, 1, 1], [0, 0, 1]],
    [[0, 1], [0, 1], [1, 1]],
  ],
  L: [
    [[0, 0, 1], [1, 1, 1]],
    [[1, 0], [1, 0], [1, 1]],
    [[1, 1, 1], [1, 0, 0]],
    [[1, 1], [0, 1], [0, 1]],
  ],
};

const COLORS = {
  I: '#00f0f0',
  O: '#f0f000',
  T: '#a000f0',
  S: '#00f000',
  Z: '#f00000',
  J: '#0000f0',
  L: '#f0a000',
};

type Piece = {
  shape: number[][];
  color: string;
  x: number;
  y: number;
};

const createEmptyBoard = (): number[][] => {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(0));
};

const createPiece = (type: keyof typeof TETROMINOES): Piece => {
  const shapes = TETROMINOES[type];
  return {
    shape: shapes[0],
    color: COLORS[type],
    x: Math.floor(BOARD_WIDTH / 2) - Math.floor(shapes[0][0].length / 2),
    y: 0,
  };
};

const getRandomPiece = (): Piece => {
  const types = Object.keys(TETROMINOES) as Array<keyof typeof TETROMINOES>;
  return createPiece(types[Math.floor(Math.random() * types.length)]);
};

export default function TetrisGame() {
  const [board, setBoard] = useState<number[][]>(createEmptyBoard());
  const [currentPiece, setCurrentPiece] = useState<Piece | null>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const pieceRef = useRef<Piece | null>(null);

  const canMove = useCallback((piece: Piece, dx: number, dy: number, newShape?: number[][]): boolean => {
    const shape = newShape || piece.shape;
    const newX = piece.x + dx;
    const newY = piece.y + dy;

    for (let y = 0; y < shape.length; y++) {
      for (let x = 0; x < shape[y].length; x++) {
        if (shape[y][x]) {
          const boardX = newX + x;
          const boardY = newY + y;

          if (
            boardX < 0 ||
            boardX >= BOARD_WIDTH ||
            boardY >= BOARD_HEIGHT ||
            (boardY >= 0 && board[boardY][boardX])
          ) {
            return false;
          }
        }
      }
    }
    return true;
  }, [board]);

  const placePiece = useCallback((piece: Piece) => {
    const newBoard = board.map(row => [...row]);
    for (let y = 0; y < piece.shape.length; y++) {
      for (let x = 0; x < piece.shape[y].length; x++) {
        if (piece.shape[y][x]) {
          const boardY = piece.y + y;
          const boardX = piece.x + x;
          if (boardY >= 0) {
            newBoard[boardY][boardX] = 1;
          }
        }
      }
    }
    return newBoard;
  }, [board]);

  const clearLines = useCallback((newBoard: number[][]): number[][] => {
    const cleared = newBoard.filter(row => !row.every(cell => cell === 1));
    const linesCleared = BOARD_HEIGHT - cleared.length;
    const emptyRows = Array(linesCleared).fill(null).map(() => Array(BOARD_WIDTH).fill(0));
    return [...emptyRows, ...cleared];
  }, []);

  const movePiece = useCallback((dx: number, dy: number) => {
    if (!pieceRef.current || gameOver || isPaused) return;

    if (canMove(pieceRef.current, dx, dy)) {
      setCurrentPiece(prev => prev ? { ...prev, x: prev.x + dx, y: prev.y + dy } : null);
      pieceRef.current = { ...pieceRef.current, x: pieceRef.current.x + dx, y: pieceRef.current.y + dy };
    } else if (dy > 0) {
      // Piece can't move down, place it
      const newBoard = placePiece(pieceRef.current);
      const clearedBoard = clearLines(newBoard);
      setBoard(clearedBoard);
      setScore(prev => prev + 10);

      // Check game over
      if (pieceRef.current.y <= 0) {
        setGameOver(true);
        if (gameLoopRef.current) {
          clearInterval(gameLoopRef.current);
        }
        return;
      }

      // Spawn new piece
      const newPiece = getRandomPiece();
      setCurrentPiece(newPiece);
      pieceRef.current = newPiece;
    }
  }, [canMove, placePiece, clearLines, gameOver, isPaused]);

  const rotatePiece = useCallback(() => {
    if (!pieceRef.current || gameOver || isPaused) return;

    const type = Object.keys(TETROMINOES).find(
      key => COLORS[key as keyof typeof COLORS] === pieceRef.current!.color
    ) as keyof typeof TETROMINOES;

    if (!type) return;

    const shapes = TETROMINOES[type];
    if (shapes.length <= 1 && type === 'O') return; // O piece doesn't rotate

    const currentShapeIndex = shapes.findIndex(
      shape => JSON.stringify(shape) === JSON.stringify(pieceRef.current!.shape)
    );
    const nextShapeIndex = (currentShapeIndex + 1) % shapes.length;
    const nextShape = shapes[nextShapeIndex];

    if (canMove(pieceRef.current, 0, 0, nextShape)) {
      setCurrentPiece(prev => prev ? { ...prev, shape: nextShape } : null);
      pieceRef.current = { ...pieceRef.current, shape: nextShape };
    }
  }, [canMove, gameOver, isPaused]);

  const startGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    const newPiece = getRandomPiece();
    setCurrentPiece(newPiece);
    pieceRef.current = newPiece;

    if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }

    gameLoopRef.current = setInterval(() => {
      movePiece(0, 1);
    }, 500);
  }, [movePiece]);

  const togglePause = useCallback(() => {
    if (gameOver) return;
    setIsPaused(prev => !prev);
  }, [gameOver]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (gameOver) return;

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          movePiece(-1, 0);
          break;
        case 'ArrowRight':
          e.preventDefault();
          movePiece(1, 0);
          break;
        case 'ArrowDown':
          e.preventDefault();
          movePiece(0, 1);
          break;
        case 'ArrowUp':
        case ' ':
          e.preventDefault();
          rotatePiece();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          togglePause();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [movePiece, rotatePiece, togglePause, gameOver]);

  useEffect(() => {
    if (currentPiece) {
      pieceRef.current = currentPiece;
    }
  }, [currentPiece]);

  const renderBoard = () => {
    const displayBoard = board.map(row => [...row]);

    if (currentPiece && !gameOver && !isPaused) {
      for (let y = 0; y < currentPiece.shape.length; y++) {
        for (let x = 0; x < currentPiece.shape[y].length; x++) {
          if (currentPiece.shape[y][x]) {
            const boardY = currentPiece.y + y;
            const boardX = currentPiece.x + x;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              displayBoard[boardY][boardX] = 2; // Mark current piece
            }
          }
        }
      }
    }

    return displayBoard;
  };

  const displayBoard = renderBoard();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, p: 2 }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
        <Typography variant="h6">Score: {score}</Typography>
        {gameOver && <Typography variant="h6" color="error">Game Over!</Typography>}
        {isPaused && !gameOver && <Typography variant="h6" color="warning.main">Paused</Typography>}
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
          gap: '1px',
          backgroundColor: '#333',
          padding: '4px',
          border: '2px solid #666',
        }}
      >
        {displayBoard.map((row, y) =>
          row.map((cell, x) => (
            <Box
              key={`${y}-${x}`}
              sx={{
                width: '24px',
                height: '24px',
                backgroundColor:
                  cell === 2 && currentPiece
                    ? currentPiece.color
                    : cell === 1
                    ? '#666'
                    : '#111',
                border: cell ? '1px solid rgba(255,255,255,0.1)' : 'none',
              }}
            />
          ))
        )}
      </Box>

      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>
        {!currentPiece || gameOver ? (
          <Button variant="contained" onClick={startGame}>
            Start Game
          </Button>
        ) : (
          <Button variant="outlined" onClick={togglePause}>
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        )}
        {currentPiece && !gameOver && (
          <Button variant="outlined" onClick={startGame}>
            Restart
          </Button>
        )}
      </Box>

      <Box sx={{ mt: 1 }}>
        <Typography variant="caption" sx={{ display: 'block', textAlign: 'center' }}>
          Controls: ← → ↓ to move, ↑ or Space to rotate, P to pause
        </Typography>
      </Box>
    </Box>
  );
}
