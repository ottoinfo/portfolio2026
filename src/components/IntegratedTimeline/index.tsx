'use client';

import { Box, Typography, useTheme, Button } from '@mui/material';
import classnames from 'classnames';
import { useState, useMemo } from 'react';
import { jobHistoryData } from "@/constants";
import { CompanyEmployment } from '@/types/company';
import { TimelinePoint } from '@/types/timeline';

export type IntegratedTimelinePoint = TimelinePoint & {
  tags?: string[];
};

type IntegratedTimelineProps = {
  className?: string;
  endYear?: number;
  height?: number;
  startYear?: number;
};

const START_YEAR = 2006;
const END_YEAR = new Date().getFullYear();

// TODO - Format
const milestonePoints: IntegratedTimelinePoint[] = jobHistoryData.flatMap((job) => {
  if (!job.milestone || job.milestone.length === 0) {
    return [];
  }

  // For each milestone, create a timeline point
  // Use milestone.year and milestone.month if provided, otherwise calculate based on job start
  return job.milestone.map((milestone: IntegratedTimelinePoint, index: number) => {
    // Use milestone.year and milestone.month if provided
    if (milestone.year !== undefined && milestone.month !== undefined) {
      return {
        year: milestone.year,
        month: milestone.month,
        title: milestone.title,
        description: milestone.description,
        category: 'milestone' as const,
      };
    }

    // Fallback: Calculate a month offset for multiple milestones (space them 3 months apart)
    const monthOffset = index * 3;
    const milestoneMonth = (job.startMonth || 1) + monthOffset;
    const milestoneYear = job.startYear + Math.floor((milestoneMonth - 1) / 12);
    const adjustedMonth = ((milestoneMonth - 1) % 12) + 1;

    return {
      year: milestoneYear,
      month: adjustedMonth,
      title: milestone.title,
      description: milestone.description,
      category: 'milestone' as const,
    };
  });
});

// Helper function to format date as MM/YYYY
const formatDate = (year: number, month?: number): string => {
  if (month) {
    return `${String(month).padStart(2, '0')}/${year}`;
  }
  return year.toString();
};

// Helper function to calculate approximate years worked
const calculateYearsWorked = (company: CompanyEmployment): number => {
  const start = company.startYear + (company.startMonth ? company.startMonth / 12 : 0);
  const end = company.endYear
    ? company.endYear + (company.endMonth ? company.endMonth / 12 : 0)
    : new Date().getFullYear() + new Date().getMonth() / 12;
  return Math.round((end - start) * 10) / 10; // Round to 1 decimal place
};

export default function IntegratedTimeline({
  className,
  endYear = END_YEAR,
  height = 200,
  startYear = START_YEAR,
}: IntegratedTimelineProps) {

  const points = useMemo(() => {
    return milestonePoints;
  }, []);
  const companies = useMemo(() => {
    return jobHistoryData as CompanyEmployment[];
  }, []);
  const theme = useTheme();
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [hoveredCompany, setHoveredCompany] = useState<number | null>(null);

  // Get color based on category using theme colors
  const getCategoryColor = (category?: string): string => {
    // @ts-expect-error - tertiary is a custom palette property
    const tertiary = theme.palette.tertiary?.main;
    switch (category) {
      case 'education':
        return tertiary || theme.palette.info.main;
      case 'work':
        return theme.palette.primary.main;
      case 'milestone':
        return theme.palette.warning.main;
      case 'skill':
        return theme.palette.info.main;
      default:
        return theme.palette.primary.main;
    }
  };

  // Company colors using theme palette
  const companyColors = useMemo(() => {
    // @ts-expect-error - tertiary is a custom palette property
    const tertiary = theme.palette.tertiary?.main;
    return [
      theme.palette.info.main,
      theme.palette.warning.main,
      theme.palette.error.main,
      theme.palette.success.main,
      tertiary || theme.palette.info.main,
      theme.palette.secondary.main,
    ];
  }, [theme.palette]);

  // Breadcrumb segment colors using theme palette
  const breadcrumbColors = useMemo(() => {
    return [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.info.main,
      theme.palette.error.main,
      theme.palette.warning.main,
      theme.palette.success.main,
    ];
  }, [theme.palette]);

  const totalYears = endYear - startYear + 1;
  const years = Array.from({ length: totalYears }, (_, i) => startYear + i);

  // Get unique start years from companies, sorted
  const jobStartYears = useMemo(() => {
    const startYears = new Set<number>();
    companies.forEach((company) => {
      startYears.add(company.startYear);
    });
    return Array.from(startYears).sort((a, b) => a - b);
  }, [companies]);

  // Calculate position for a point (0-100%)
  const getPointPosition = (point: TimelinePoint): number => {
    const yearProgress = (point.year - startYear) / totalYears;
    const monthProgress = point.month ? (point.month - 1) / 12 : 0;
    return (yearProgress + monthProgress / totalYears) * 100;
  };

  // Calculate position for a company (0-100%)
  const getCompanyStartPosition = (company: CompanyEmployment): number => {
    const yearProgress = (company.startYear - startYear) / totalYears;
    const monthProgress = company.startMonth ? (company.startMonth - 1) / 12 : 0;
    return (yearProgress + monthProgress / totalYears) * 100;
  };

  const getCompanyEndPosition = (company: CompanyEmployment): number => {
    if (!company.endYear) return 100;
    const yearProgress = (company.endYear - startYear) / totalYears;
    const monthProgress = company.endMonth ? (company.endMonth - 1) / 12 : 0;
    return (yearProgress + monthProgress / totalYears) * 100;
  };

  const getCompanyWidth = (company: CompanyEmployment): number => {
    const start = getCompanyStartPosition(company);
    const end = getCompanyEndPosition(company);
    return Math.max(end - start, 2); // Minimum 2% width
  };

  // Group companies into lanes (above and below timeline)
  const companyLanes = useMemo(() => {
    const sortedCompanies = [...companies].sort((a, b) => {
      const aStart = a.startYear + (a.startMonth ? a.startMonth / 12 : 0);
      const bStart = b.startYear + (b.startMonth ? b.startMonth / 12 : 0);
      return aStart - bStart;
    });

    const lanes: { above: CompanyEmployment[]; below: CompanyEmployment[] } = {
      above: [],
      below: [],
    };

    sortedCompanies.forEach((company, index) => {
      // Alternate between above and below
      const lane = index % 2 === 0 ? 'above' : 'below';
      lanes[lane].push(company);
    });

    return lanes;
  }, [companies]);

  const timelineHeight = 150;
  const timelineCenterY = timelineHeight - 50;
  const barHeight = 28;
  const markerRadius = 10;
  const arrowSegmentHeight = 32;

  return (
    <Box
      className={classnames('relative w-full', className)}
      sx={{
        minHeight: `${height}px`,
        userSelect: 'none',
      }}
    >
      {/* Main Timeline Container */}
      <Box
        className="relative w-full"
         sx={{
          height: `${timelineHeight}px`,
        }}
      >
        {/* Vertical grid lines for each year */}
        {years.map((year) => {
          const position = ((year - startYear) / (totalYears - 1)) * 100;
          return (
            <Box
              key={`grid-${year}`}
              className="absolute top-0 bottom-0 w-px"
              sx={{
                left: `${position}%`,
                borderLeft: `1px dashed ${theme.palette.text.primary}`,
                opacity: 0.3,
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
          );
        })}

        {/* Central timeline axis */}
        <Box
          className="absolute top-0 right-0"
          sx={{
            top: `${timelineCenterY}px`,
            height: '2px',
            backgroundColor: theme.palette.text.primary,
          }}
        />

        {/* Horizontal divider line between jobs */}
        <Box
          className="absolute left-0 right-0"
          sx={{
            top: `${timelineCenterY}px`,
            height: '1px',
            backgroundColor: theme.palette.text.primary,
            opacity: 0.5,
          }}
        />

        {/* Company bars - Above timeline */}
        {companyLanes.above.map((company, index) => {
          const startPosition = getCompanyStartPosition(company);
          const width = getCompanyWidth(company);
          const companyColor = company.color || companyColors[index % companyColors.length];
          const barY = timelineCenterY - barHeight - 2;
          const isHovered = hoveredCompany === index;

          return (
            <Box
              key={`company-above-${index}`}
              sx={{
                position: 'absolute',
                left: `${startPosition}%`,
                top: `${barY}px`,
                width: `${width}%`,
                height: `${barHeight}px`,
                backgroundColor: companyColor,
                opacity: isHovered ? 1 : 0.8,
                border: `2px solid ${theme.palette.background.paper}`,
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'opacity 0.2s',
                zIndex: 10,
              }}
              onMouseEnter={() => setHoveredCompany(index)}
              onMouseLeave={() => setHoveredCompany(null)}
            >
              {width > 3 && (
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: theme.palette.common.white,
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                    padding: '0 4px',
                  }}
                >
                  {company.companyName.charAt(0).toUpperCase()} ~{calculateYearsWorked(company)}y
                </Typography>
              )}
              {/* Tooltip on hover */}
              {isHovered && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    marginBottom: '12px',
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                    padding: '16px',
                    borderRadius: '8px',
                    minWidth: '220px',
                    maxWidth: '280px',
                    zIndex: 9999,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    pointerEvents: 'none',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 0,
                      height: 0,
                      border: '6px solid transparent',
                      borderTopColor: theme.palette.background.paper,
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: theme.palette.text.primary,
                      userSelect: 'none',
                      lineHeight: 1.4,
                    }}
                  >
                    {company.companyName}
                  </Typography>
                  {company.role && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '13px',
                        color: theme.palette.text.secondary,
                        marginTop: '4px',
                        userSelect: 'none',
                        lineHeight: 1.5,
                      }}
                    >
                      {company.role}
                    </Typography>
                  )}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        color: theme.palette.text.secondary,
                        userSelect: 'none',
                      }}
                    >
                      {formatDate(company.startYear, company.startMonth)} -{' '}
                      {company.endYear ? formatDate(company.endYear, company.endMonth) : 'Present'}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        textTransform: 'none',
                        fontSize: '12px',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        minWidth: 'auto',
                        '&:hover': {
                          backgroundColor: theme.palette.primary.dark,
                        },
                      }}
                    >
                      Details
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}

        {/* Company bars - Below timeline */}
        {companyLanes.below.map((company, index) => {
          const startPosition = getCompanyStartPosition(company);
          const width = getCompanyWidth(company);
          const companyColor =
            company.color || companyColors[(companyLanes.above.length + index) % companyColors.length];
          const barY = timelineCenterY + 2;
          const isHovered = hoveredCompany === companyLanes.above.length + index;

          return (
            <Box
              key={`company-below-${index}`}
              sx={{
                position: 'absolute',
                left: `${startPosition}%`,
                top: `${barY}px`,
                width: `${width}%`,
                height: `${barHeight}px`,
                backgroundColor: companyColor,
                opacity: isHovered ? 1 : 0.8,
                border: `2px solid ${theme.palette.background.paper}`,
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'opacity 0.2s',
                zIndex: 10,
              }}
              onMouseEnter={() => setHoveredCompany(companyLanes.above.length + index)}
              onMouseLeave={() => setHoveredCompany(null)}
            >
              {width > 3 && (
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: theme.palette.common.white,
                    textAlign: 'center',
                    whiteSpace: 'nowrap',
                    padding: '0 4px',
                  }}
                >
                  {company.companyName.charAt(0).toUpperCase()} ~{calculateYearsWorked(company)}y
                </Typography>
              )}
              {/* Tooltip on hover */}
              {isHovered && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    marginTop: '12px',
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                    padding: '16px',
                    borderRadius: '8px',
                    minWidth: '220px',
                    maxWidth: '280px',
                    zIndex: 9999,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    pointerEvents: 'none',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 0,
                      height: 0,
                      border: '6px solid transparent',
                      borderBottomColor: theme.palette.background.paper,
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: theme.palette.text.primary,
                      userSelect: 'none',
                      lineHeight: 1.4,
                    }}
                  >
                    {company.companyName}
                  </Typography>
                  {company.role && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '13px',
                        color: theme.palette.text.secondary,
                        marginTop: '4px',
                        userSelect: 'none',
                        lineHeight: 1.5,
                      }}
                    >
                      {company.role}
                    </Typography>
                  )}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        color: theme.palette.text.secondary,
                        userSelect: 'none',
                      }}
                    >
                      {formatDate(company.startYear, company.startMonth)} -{' '}
                      {company.endYear ? formatDate(company.endYear, company.endMonth) : 'Present'}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        textTransform: 'none',
                        fontSize: '12px',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        minWidth: 'auto',
                        '&:hover': {
                          backgroundColor: theme.palette.primary.dark,
                        },
                      }}
                    >
                      Details
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}

        {/* Timeline points with markers */}
        {points.map((point, index) => {
          const position = getPointPosition(point);
          const pointColor = getCategoryColor(point.category);
          const isHovered = hoveredPoint === index;

          // Alternate marker positions above the timeline
          // Create variation: alternate between different heights above the plane
          const variation = index % 4;
          const markerOffset = -50 - (variation * 8); // -50px, -58px, -66px, -74px alternating
          const markerY = timelineCenterY + markerOffset;

          return (
            <Box key={`point-${index}`}>
              {/* Dashed line from timeline to marker */}
              <Box
                sx={{
                  position: 'absolute',
                  left: `${position}%`,
                  top: `${Math.min(timelineCenterY, markerY)}px`,
                  width: '1px',
                  height: `${Math.abs(markerOffset)}px`,
                  borderLeft: `1px dashed ${theme.palette.warning.main}`,
                  transform: 'translateX(-50%)',
                }}
              />

              {/* Marker circle */}
              <Box
                className="timeline-point-pulse"
                sx={{
                  position: 'absolute',
                  left: `${position}%`,
                  top: `${markerY}px`,
                  transform: 'translate(-50%, -50%)',
                  width: `${markerRadius * 2}px`,
                  height: `${markerRadius * 2}px`,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.background.paper,
                  border: `2px solid ${theme.palette.divider}`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  color: pointColor,
                }}
                onMouseEnter={() => setHoveredPoint(index)}
                onMouseLeave={() => setHoveredPoint(null)}
              >
                <Box
                  sx={{
                    width: `${(markerRadius - 2) * 2}px`,
                    height: `${(markerRadius - 2) * 2}px`,
                    borderRadius: '50%',
                    backgroundColor: pointColor,
                    opacity: isHovered ? 1 : 0.7,
                  }}
                />
              </Box>

              {/* Tooltip on hover */}
              {isHovered && (
                <Box
                  sx={{
                    position: 'absolute',
                    left: `${position}%`,
                    top: `${markerY}px`,
                    transform: markerOffset < 0 ? 'translate(-50%, calc(-100% - 12px))' : 'translate(-50%, 12px)',
                    backgroundColor: theme.palette.background.paper,
                    color: theme.palette.text.primary,
                    padding: '16px',
                    borderRadius: '8px',
                    minWidth: '220px',
                    maxWidth: '280px',
                    zIndex: 9999,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    pointerEvents: 'none',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: 0,
                      height: 0,
                      border: '6px solid transparent',
                      ...(markerOffset < 0
                        ? {
                            bottom: '-12px',
                            borderTopColor: theme.palette.background.paper,
                          }
                        : {
                            top: '-12px',
                            borderBottomColor: theme.palette.background.paper,
                          }),
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: theme.palette.text.primary,
                      userSelect: 'none',
                      lineHeight: 1.4,
                    }}
                  >
                    {point.title}
                  </Typography>
                  {point.description && (
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '13px',
                        color: theme.palette.text.secondary,
                        marginTop: '4px',
                        userSelect: 'none',
                        lineHeight: 1.5,
                      }}
                    >
                      {point.description}
                    </Typography>
                  )}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        color: theme.palette.text.secondary,
                        userSelect: 'none',
                      }}
                    >
                      {formatDate(point.year, point.month)}
                    </Typography>
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.common.white,
                        textTransform: 'none',
                        fontSize: '12px',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        minWidth: 'auto',
                        '&:hover': {
                          backgroundColor: theme.palette.primary.dark,
                        },
                      }}
                    >
                      Details
                    </Button>
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}

        {/* Flat breadcrumb-style year segments */}
        <Box
          className="absolute left-0 right-0 flex items-end"
          sx={{
            bottom: `-${arrowSegmentHeight}px`,
            height: `${arrowSegmentHeight}px`,
          }}
        >
          {jobStartYears.map((year, index) => {
            const currentPosition = ((year - startYear) / (totalYears - 1)) * 100;
            const nextYear = jobStartYears[index + 1];
            const nextPosition = nextYear
              ? ((nextYear - startYear) / (totalYears - 1)) * 100
              : 100;
            const segmentWidth = (nextPosition - currentPosition);
            const segmentColor = breadcrumbColors[index % breadcrumbColors.length];
            const chevronSize = 20; // Size of the chevron triangle
            const isFirst = index === 0;
            const isLast = index === jobStartYears.length - 1;

            return (
              <Box
                key={year}
                sx={{
                  position: 'absolute',
                  left: `${currentPosition}%`,
                  width: isLast ? 'auto' : `${segmentWidth}%`,
                  right: isLast ? 0 : 'auto',
                  height: `${arrowSegmentHeight}px`,
                  backgroundColor: segmentColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  paddingLeft: isFirst ? '12px' : '28px',
                  paddingRight: isLast ? '16px' : '12px',
                  marginRight: isLast ? 0 : `${chevronSize}px`,
                  zIndex: jobStartYears.length - index, // Later segments on top
                  overflow: 'visible',
                  // Rounded corners for first and last
                  ...(isFirst && {
                    borderTopLeftRadius: '4px',
                    borderBottomLeftRadius: '4px',
                  }),
                  ...(isLast && {
                    borderTopRightRadius: '4px',
                    borderBottomRightRadius: '4px',
                  }),
                  // Chevron on the right (except last item)
                  ...(!isLast && {
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      right: `-${chevronSize}px`,
                      top: 0,
                      width: 0,
                      height: 0,
                      borderTop: `${arrowSegmentHeight / 2}px solid transparent`,
                      borderBottom: `${arrowSegmentHeight / 2}px solid transparent`,
                      borderLeft: `${chevronSize}px solid ${segmentColor}`,
                      zIndex: 1,
                    },
                  }),
                  // Chevron on the left (except first item) - creates the notch
                  ...(!isFirst && {
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      width: 0,
                      height: 0,
                      borderTop: `${arrowSegmentHeight / 2}px solid transparent`,
                      borderBottom: `${arrowSegmentHeight / 2}px solid transparent`,
                      borderLeft: `${chevronSize}px solid ${theme.palette.background.default}`,
                      zIndex: 2,
                    },
                  }),
                }}
              >
                <Typography
                  variant="body2" fontSize="10px" fontWeight="400" color={theme.palette.getContrastText(segmentColor)}
                  className="relative z-3 select-none whitespace-nowrap overflow-visible text-left"
                  sx={{
                    color: theme.palette.getContrastText(segmentColor),
                  }}
                >
                  {year}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
