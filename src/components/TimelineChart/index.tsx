'use client';

import {
  Box,
  Chip,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
} from '@mui/material';
import classnames from 'classnames';
import { useState, useMemo } from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { TimelinePoint } from '@/components/Timeline';
import colors from '@/styles/muiTheme/colors';

export type TimelineChartPoint = TimelinePoint & {
  tags?: string[];
};

type TimelineChartProps = {
  startYear: number;
  endYear: number;
  points: TimelineChartPoint[];
  className?: string;
};

// Custom tooltip component (defined outside to avoid recreation)
const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: { point: TimelineChartPoint } }> }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const point = data.point as TimelineChartPoint;

    if (!point) return <></>;

    return (
      <Box
        sx={{
          backgroundColor: colors.black,
          color: colors.white,
          padding: '12px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          maxWidth: '300px',
        }}
      >
        <Typography variant="body2" className="font-semibold mb-2">
          {point.title}
        </Typography>
        {point.description && (
          <Typography variant="body2" className="text-xs mt-1 mb-2">
            {point.description}
          </Typography>
        )}
        <Typography variant="body2" className="text-xs mb-2">
          Date: {formatDate(point.year, point.month)}
        </Typography>
        {point.level !== undefined && (
          <Typography variant="body2" className="text-xs mb-2">
            Level: {point.level}%
          </Typography>
        )}
        {point.tags && point.tags.length > 0 && (
          <Box className="flex flex-wrap gap-1 mt-2">
            {point.tags.map((tag, tagIdx) => (
              <Chip
                key={tagIdx}
                label={tag}
                size="small"
                sx={{
                  height: '20px',
                  fontSize: '10px',
                  backgroundColor: colors.grey[300],
                  color: colors.black,
                }}
              />
            ))}
          </Box>
        )}
      </Box>
    );
  }
  return <></>;
};

CustomTooltip.displayName = 'CustomTooltip';

// Helper function to format date as MM/YYYY
const formatDate = (year: number, month?: number): string => {
  if (month) {
    return `${String(month).padStart(2, '0')}/${year}`;
  }
  return year.toString();
};

export default function TimelineChart({
  startYear,
  endYear,
  points,
  className,
}: TimelineChartProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Extract all unique tags from points
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    points.forEach((point) => {
      point.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [points]);

  // Extract all unique categories
  const allCategories = useMemo(() => {
    const categorySet = new Set<string>();
    points.forEach((point) => {
      if (point.category) {
        categorySet.add(point.category);
      }
    });
    return Array.from(categorySet).sort();
  }, [points]);

  // Filter points based on selected tags and categories
  const filteredPoints = useMemo(() => {
    return points.filter((point) => {
      // Filter by tags
      if (selectedTags.length > 0) {
        const hasSelectedTag = point.tags?.some((tag) =>
          selectedTags.includes(tag)
        );
        if (!hasSelectedTag) return false;
      }

      // Filter by categories
      if (selectedCategories.length > 0) {
        if (!point.category || !selectedCategories.includes(point.category)) {
          return false;
        }
      }

      return true;
    });
  }, [points, selectedTags, selectedCategories]);

  // Transform data for Timeline-style chart
  // Position all points on the same row (same Y position)
  // Use whole number years for X position
  const timelineData = useMemo(() => {
    return filteredPoints.map((point, index) => {
      // Use whole number year for X position
      const yearPosition = point.year;
      // All points on the same Y position (2.5) so they overlap
      const yPosition = 2.5;

      return {
        id: `point-${index}`,
        x: yearPosition,
        y: yPosition,
        point: point,
        category: point.category || 'other',
        level: point.level || 0,
      };
    });
  }, [filteredPoints]);

  // Group data by category for different series
  const dataByCategory = useMemo(() => {
    const grouped: Record<string, typeof timelineData> = {};

    allCategories.forEach((category) => {
      grouped[category] = timelineData.filter(
        (item) => item.category === category
      );
    });

    return grouped;
  }, [timelineData, allCategories]);

  // Get color based on category
  const getCategoryColor = (category?: string): string => {
    switch (category) {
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

  // Handle tag selection
  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  // Handle category selection
  const handleCategoryChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setSelectedCategories(typeof value === 'string' ? [value] : value);
  };

  return (
    <Box className={classnames('relative w-full', className)}>
      {/* Filter Controls */}
      <Box className="mb-6 space-y-4">
        {/* Category Filter */}
        <FormControl fullWidth size="small">
          <InputLabel>Filter by Category</InputLabel>
          <Select
            multiple
            value={selectedCategories}
            onChange={handleCategoryChange}
            label="Filter by Category"
            renderValue={(selected) => (
              <Box className="flex flex-wrap gap-1">
                {selected.map((value) => (
                  <Chip
                    key={value}
                    label={value}
                    size="small"
                    sx={{
                      height: '24px',
                      fontSize: '11px',
                      backgroundColor: getCategoryColor(value),
                      color: colors.white,
                    }}
                  />
                ))}
              </Box>
            )}
          >
            {allCategories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Tag Filter */}
        {allTags.length > 0 && (
          <Box>
            <Typography variant="body2" className="mb-2 font-semibold">
              Filter by Tags:
            </Typography>
            <Box className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  onClick={() => handleTagToggle(tag)}
                  color={selectedTags.includes(tag) ? 'primary' : 'default'}
                  sx={{
                    cursor: 'pointer',
                    backgroundColor: selectedTags.includes(tag)
                      ? colors.purple[600]
                      : colors.grey[200],
                    color: selectedTags.includes(tag)
                      ? colors.white
                      : colors.black,
                    '&:hover': {
                      backgroundColor: selectedTags.includes(tag)
                        ? colors.purple[700]
                        : colors.grey[300],
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
        )}

        {/* Active Filters Summary */}
        {(selectedTags.length > 0 || selectedCategories.length > 0) && (
          <Box className="flex items-center gap-2">
            <Typography variant="body2" className="text-sm">
              Showing {filteredPoints.length} of {points.length} points
            </Typography>
            {(selectedTags.length > 0 || selectedCategories.length > 0) && (
              <Chip
                label="Clear Filters"
                size="small"
                onClick={() => {
                  setSelectedTags([]);
                  setSelectedCategories([]);
                }}
                sx={{
                  cursor: 'pointer',
                  backgroundColor: colors.red[300],
                  color: colors.white,
                  '&:hover': {
                    backgroundColor: colors.red[400],
                  },
                }}
              />
            )}
          </Box>
        )}
      </Box>

      {/* Timeline Chart */}
      <Box className="w-full" sx={{ minHeight: '100px', height: '250px' }}>
        <Typography variant="h6" className="mb-4 font-semibold">
          Timeline View
        </Typography>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={colors.grey[300]}
              opacity={0.3}
              horizontal={false}
              vertical={true}
            />
            <XAxis
              type="number"
              dataKey="x"
              domain={[startYear - 0.5, endYear + 0.5]}
              stroke={colors.grey[600]}
              tick={{ fill: colors.grey[600], fontSize: 11 }}
              tickCount={endYear - startYear + 1}
              allowDecimals={false}
              label={{
                value: 'Year',
                position: 'insideBottom',
                offset: -10,
                fill: colors.grey[600],
                style: { fontSize: 12 },
              }}
            />
            <YAxis
              type="number"
              dataKey="y"
              domain={[2, 3]}
              stroke={colors.grey[600]}
              tick={false}
              axisLine={false}
              hide={true}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />

            {/* Add vertical reference lines for each year */}
            {Array.from({ length: endYear - startYear + 1 }, (_, i) => {
              const year = startYear + i;
              return (
                <ReferenceLine
                  key={`year-${year}`}
                  x={year}
                  stroke={colors.grey[300]}
                  strokeDasharray="2 2"
                  strokeOpacity={0.3}
                />
              );
            })}

            {/* Render scatter points for each category */}
            {allCategories.map((category) => {
              const categoryData = dataByCategory[category];
              if (!categoryData || categoryData.length === 0) return null;

              return (
                <Scatter
                  key={category}
                  name={category}
                  data={categoryData}
                  fill={getCategoryColor(category)}
                  shape={(props: { cx?: number; cy?: number; payload?: { point: TimelineChartPoint; id?: string } }) => {
                    const { cx, cy, payload } = props;
                    if (!cx || !cy || !payload) {
                      return <g />;
                    }

                    const point = payload.point as TimelineChartPoint;
                    if (!point) {
                      return <g />;
                    }

                    const size = Math.max(10, Math.min(20, (point.level || 50) / 8));
                    const categoryColor = getCategoryColor(category);

                    return (
                      <g key={`shape-${payload.id || 'default'}`}>
                        {/* Main point circle - all on same row, will overlap */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={size}
                          fill={categoryColor}
                          stroke={colors.white}
                          strokeWidth={2}
                          style={{ cursor: 'pointer' }}
                          opacity={0.9}
                        />
                        {/* Inner circle for depth */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={size * 0.6}
                          fill={colors.white}
                          opacity={0.3}
                        />
                        {/* Outer ring to help distinguish overlapping points */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r={size + 2}
                          fill="none"
                          stroke={categoryColor}
                          strokeWidth={1}
                          opacity={0.4}
                        />
                      </g>
                    );
                  }}
                  line={{ stroke: getCategoryColor(category), strokeWidth: 1 }}
                />
              );
            })}
          </ScatterChart>
        </ResponsiveContainer>
      </Box>

      {/* Points List */}
      <Box className="mt-8">
        <Typography variant="h6" className="mb-4 font-semibold">
          Filtered Points ({filteredPoints.length})
        </Typography>
        <Box className="space-y-3">
          {filteredPoints.length === 0 ? (
            <Typography variant="body2" sx={{ color: colors.grey[600] }}>
              No points match the selected filters.
            </Typography>
          ) : (
            filteredPoints.map((point, index) => (
              <Box
                key={index}
                className="p-4 rounded-lg border"
                sx={{
                  borderColor: colors.grey[300],
                  backgroundColor: colors.grey[100],
                }}
              >
                <Box className="flex items-start justify-between">
                  <Box className="flex-1">
                    <Typography variant="body1" className="font-semibold">
                      {point.title}
                    </Typography>
                    {point.description && (
                      <Typography
                        variant="body2"
                        className="mt-1"
                        sx={{ color: colors.grey[600] }}
                      >
                        {point.description}
                      </Typography>
                    )}
                    <Box className="flex items-center gap-3 mt-2">
                      <Typography
                        variant="body2"
                        className="text-sm"
                        sx={{ color: colors.grey[600] }}
                      >
                        {formatDate(point.year, point.month)}
                      </Typography>
                      {point.category && (
                        <Chip
                          label={point.category}
                          size="small"
                          sx={{
                            height: '24px',
                            fontSize: '11px',
                            backgroundColor: getCategoryColor(point.category),
                            color: colors.white,
                          }}
                        />
                      )}
                      {point.level !== undefined && (
                        <Typography
                          variant="body2"
                          className="text-sm"
                          sx={{ color: colors.grey[600] }}
                        >
                          Level: {point.level}%
                        </Typography>
                      )}
                    </Box>
                    {point.tags && point.tags.length > 0 && (
                      <Box className="flex flex-wrap gap-1 mt-2">
                        {point.tags.map((tag, tagIdx) => (
                          <Chip
                            key={tagIdx}
                            label={tag}
                            size="small"
                            onClick={() => handleTagToggle(tag)}
                            sx={{
                              height: '20px',
                              fontSize: '10px',
                              cursor: 'pointer',
                              backgroundColor: selectedTags.includes(tag)
                                ? colors.purple[600]
                                : colors.grey[300],
                              color: selectedTags.includes(tag)
                                ? colors.white
                                : colors.black,
                              '&:hover': {
                                backgroundColor: selectedTags.includes(tag)
                                  ? colors.purple[700]
                                  : colors.grey[400],
                              },
                            }}
                          />
                        ))}
                      </Box>
                    )}
                  </Box>
                </Box>
              </Box>
            ))
          )}
        </Box>
      </Box>
    </Box>
  );
}
