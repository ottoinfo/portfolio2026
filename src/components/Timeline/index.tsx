'use client';

import { Box, Tooltip, Typography } from '@mui/material';
import classnames from 'classnames';
import { useState } from 'react';
import colors from '@/styles/muiTheme/colors';

export type TimelinePoint = {
  year: number;
  month?: number; // 1-12, optional for more precise positioning
  title: string;
  description?: string;
  category?: 'education' | 'work' | 'milestone' | 'skill';
  level?: number; // 0-100, for skill/experience level
};

type TimelineProps = {
  startYear: number;
  endYear: number;
  points: TimelinePoint[];
  className?: string;
};

export default function Timeline({
  startYear,
  endYear,
  points,
  className,
}: TimelineProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  const totalYears = endYear - startYear + 1;
  const years = Array.from({ length: totalYears }, (_, i) => startYear + i);

  // Calculate position for a point (0-100%)
  const getPointPosition = (point: TimelinePoint): number => {
    const yearProgress = (point.year - startYear) / totalYears;
    const monthProgress = point.month ? (point.month - 1) / 12 : 0;
    return (yearProgress + monthProgress / totalYears) * 100;
  };

  // Get color based on category
  const getPointColor = (point: TimelinePoint): string => {
    switch (point.category) {
      case 'education':
        return colors.teal[300];
      case 'work':
        return colors.purple[600];
      case 'milestone':
        return colors.orange[400];
      case 'skill':
        return colors.blue[300];
      default:
        return colors.purple[500];
    }
  };

  // Get experience level height (0-100%)
  const getExperienceHeight = (point: TimelinePoint): number => {
    return point.level || 50;
  };

  return (
    <Box className={classnames('relative w-full', className)}>
      {/* Timeline container */}
      <Box className="relative w-full py-8">
        {/* Main timeline line */}
        <Box
          className="absolute left-0 right-0 top-1/2 h-1 transform -translate-y-1/2"
          sx={{
            background: `linear-gradient(to right, ${colors.purple[200]}, ${colors.purple[400]}, ${colors.purple[600]})`,
          }}
        />

        {/* Year markers */}
        <Box className="relative flex justify-between mb-4">
          {years.map((year) => (
            <Box key={year} className="flex flex-col items-center">
              <Box
                className="w-0.5 h-4"
                sx={{ backgroundColor: colors.grey[400] }}
              />
              <Typography
                variant="body2"
                className="mt-2 text-xs font-medium"
                sx={{ color: colors.grey[600] }}
              >
                {year}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Timeline points */}
        <Box className="relative">
          {points.map((point, index) => {
            const position = getPointPosition(point);
            const isHovered = hoveredPoint === index;
            const isSelected = selectedPoint === index;
            const experienceHeight = getExperienceHeight(point);

            return (
              <Box
                key={index}
                className="absolute transform -translate-x-1/2"
                style={{ left: `${position}%` }}
              >
                {/* Experience level bar (if level is provided) */}
                {point.level !== undefined && (
                  <Box
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 transition-all duration-300"
                    sx={{
                      width: '4px',
                      height: `${experienceHeight * 0.3}rem`,
                      bottom: '100%',
                      backgroundColor: getPointColor(point),
                      opacity: 0.3,
                    }}
                  />
                )}

                {/* Timeline point */}
                <Tooltip
                  title={
                    <Box>
                      <Typography variant="body2" className="font-semibold">
                        {point.title}
                      </Typography>
                      {point.description && (
                        <Typography variant="body2" className="mt-1">
                          {point.description}
                        </Typography>
                      )}
                      {point.level !== undefined && (
                        <Typography variant="body2" className="mt-1 text-xs">
                          Level: {point.level}%
                        </Typography>
                      )}
                    </Box>
                  }
                  arrow
                  placement="top"
                  open={isHovered || isSelected}
                  onClose={() => setHoveredPoint(null)}
                >
                  <Box
                    className={classnames(
                      'relative w-4 h-4 rounded-full border-2 cursor-pointer transition-all duration-300 transform',
                      isHovered || isSelected
                        ? 'scale-150 shadow-lg z-10'
                        : 'scale-100 hover:scale-125',
                      'hover:shadow-md'
                    )}
                    sx={{
                      backgroundColor: getPointColor(point),
                      borderColor: colors.white,
                    }}
                    onMouseEnter={() => setHoveredPoint(index)}
                    onMouseLeave={() => setHoveredPoint(null)}
                    onClick={() =>
                      setSelectedPoint(selectedPoint === index ? null : index)
                    }
                  >
                    {/* Pulse animation for selected point */}
                    {isSelected && (
                      <Box
                        className="absolute inset-0 rounded-full animate-ping"
                        sx={{
                          backgroundColor: getPointColor(point),
                          opacity: 0.75,
                        }}
                      />
                    )}
                  </Box>
                </Tooltip>

                {/* Point label (shown when selected) */}
                {isSelected && (
                  <Box className="absolute top-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-20">
                    <Box
                      className="px-3 py-2 rounded-lg shadow-lg"
                      sx={{
                        backgroundColor: colors.black,
                        color: colors.white,
                      }}
                    >
                      <Typography variant="body2" className="font-semibold text-sm">
                        {point.title}
                      </Typography>
                      {point.description && (
                        <Typography
                          variant="body2"
                          className="text-xs mt-1"
                          sx={{ color: colors.grey[200] }}
                        >
                          {point.description}
                        </Typography>
                      )}
                      <Typography
                        variant="body2"
                        className="text-xs mt-1"
                        sx={{ color: colors.grey[400] }}
                      >
                        {point.year}
                        {point.month && `/${String(point.month).padStart(2, '0')}`}
                      </Typography>
                    </Box>
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Legend */}
      <Box className="flex flex-wrap gap-4 mt-8 justify-center">
        <Box className="flex items-center gap-2">
          <Box
            className="w-3 h-3 rounded-full"
            sx={{ backgroundColor: colors.purple[600] }}
          />
          <Typography variant="body2" className="text-sm" sx={{ color: colors.grey[600] }}>
            Work
          </Typography>
        </Box>
        <Box className="flex items-center gap-2">
          <Box
            className="w-3 h-3 rounded-full"
            sx={{ backgroundColor: colors.teal[300] }}
          />
          <Typography variant="body2" className="text-sm" sx={{ color: colors.grey[600] }}>
            Education
          </Typography>
        </Box>
        <Box className="flex items-center gap-2">
          <Box
            className="w-3 h-3 rounded-full"
            sx={{ backgroundColor: colors.orange[400] }}
          />
          <Typography variant="body2" className="text-sm" sx={{ color: colors.grey[600] }}>
            Milestone
          </Typography>
        </Box>
        <Box className="flex items-center gap-2">
          <Box
            className="w-3 h-3 rounded-full"
            sx={{ backgroundColor: colors.blue[300] }}
          />
          <Typography variant="body2" className="text-sm" sx={{ color: colors.grey[600] }}>
            Skill
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
