'use client';

import CloseIcon from '@mui/icons-material/Close';
import { Button, Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material';
import { useState } from 'react';
import TetrisGame from '../TetrisGame';

type TetrisDialogProps = {
  buttonText?: string;
  buttonVariant?: 'text' | 'outlined' | 'contained';
};

export default function TetrisDialog({
  buttonText = 'Play Tetris',
  buttonVariant = 'contained'
}: TetrisDialogProps) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button variant={buttonVariant} onClick={handleOpen}>
        {buttonText}
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: 'background.paper',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Tetris Game
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TetrisGame />
        </DialogContent>
      </Dialog>
    </>
  );
}
