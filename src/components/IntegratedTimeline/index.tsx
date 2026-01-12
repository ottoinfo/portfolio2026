'use client';

import { Box, Typography } from '@mui/material';
import classnames from 'classnames';
import { useState, useMemo } from 'react';
import { TimelinePoint } from '@/components/Timeline';
import { CompanyEmployment } from '@/components/TimelineChart';
import colors from '@/styles/muiTheme/colors';

export type IntegratedTimelinePoint = TimelinePoint & {
  tags?: string[];
};

type IntegratedTimelineProps = {
  startYear: number;
  endYear: number;
  points: IntegratedTimelinePoint[];
  companies?: CompanyEmployment[];
  name?: string;
  contactDetails?: string;
  className?: string;
  height?: number;
};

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

// Company colors
const companyColors = [
  colors.blue[300],
  colors.orange[400],
  colors.red[300],
  colors.green[300],
  colors.teal[300],
  colors.purple[400],
];

// Arrow segment colors (matching the image pattern)
const arrowSegmentColors = [
  colors.purple[600],
  '#8B7355', // Brown/Taupe
  colors.blue[400],
  colors.red[400],
  colors.orange[400],
  colors.green[300],
];

export default function IntegratedTimeline({
  startYear,
  endYear,
  points,
  companies = [],
  name,
  contactDetails,
  className,
  height = 600,
}: IntegratedTimelineProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  const [hoveredCompany, setHoveredCompany] = useState<number | null>(null);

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

  const timelineHeight = 300;
  const timelineCenterY = timelineHeight / 2;
  const barHeight = 30;
  const markerRadius = 6;
  const yearLabelHeight = 45;
  const arrowSegmentHeight = 35;

  return (
    <Box
      className={classnames('relative w-full', className)}
      sx={{
        minHeight: `${height}px`,
      }}
    >
      {/* Header Section */}
      {(name || contactDetails) && (
        <Box
          sx={{
            backgroundColor: colors.grey[700],
            color: colors.white,
            padding: '16px 24px',
            borderRadius: '4px',
            marginBottom: '16px',
            maxWidth: '300px',
          }}
        >
          {name && (
            <Typography variant="h6" className="font-semibold">
              {name}
            </Typography>
          )}
          {contactDetails && (
            <Typography variant="body2" sx={{ marginTop: '4px', fontSize: '14px' }}>
              {contactDetails}
            </Typography>
          )}
        </Box>
      )}

      {/* Work Experiences Title */}
      <Box
        sx={{
          marginBottom: '16px',
        }}
      >
        <Typography variant="h5" className="font-semibold">
          Work Experiences
        </Typography>
      </Box>

      {/* Main Timeline Container */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: `${timelineHeight + yearLabelHeight}px`,
        }}
      >
        {/* Vertical grid lines for each year */}
        {years.map((year) => {
          const position = ((year - startYear) / (totalYears - 1)) * 100;
          return (
            <Box
              key={`grid-${year}`}
              sx={{
                position: 'absolute',
                left: `${position}%`,
                top: 0,
                bottom: `${yearLabelHeight}px`,
                width: '1px',
                backgroundColor: colors.grey[300],
                opacity: 0.3,
                borderLeft: `1px dashed ${colors.grey[300]}`,
              }}
            />
          );
        })}

        {/* Central timeline axis */}
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${timelineCenterY}px`,
            height: '2px',
            backgroundColor: colors.grey[400],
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
                border: `2px solid ${colors.white}`,
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'opacity 0.2s',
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
                    color: colors.white,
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
                    marginBottom: '8px',
                    backgroundColor: colors.black,
                    color: colors.white,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    zIndex: 1000,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      border: `4px solid transparent`,
                      borderTopColor: colors.black,
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: '600' }}>
                    {company.companyName}
                  </Typography>
                  {company.role && (
                    <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '2px' }}>
                      {company.role}
                    </Typography>
                  )}
                  <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '2px' }}>
                    {formatDate(company.startYear, company.startMonth)} -{' '}
                    {company.endYear ? formatDate(company.endYear, company.endMonth) : 'Present'}
                  </Typography>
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
                border: `2px solid ${colors.white}`,
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'opacity 0.2s',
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
                    color: colors.white,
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
                    marginTop: '8px',
                    backgroundColor: colors.black,
                    color: colors.white,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    zIndex: 1000,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      border: `4px solid transparent`,
                      borderBottomColor: colors.black,
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: '600' }}>
                    {company.companyName}
                  </Typography>
                  {company.role && (
                    <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '2px' }}>
                      {company.role}
                    </Typography>
                  )}
                  <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '2px' }}>
                    {formatDate(company.startYear, company.startMonth)} -{' '}
                    {company.endYear ? formatDate(company.endYear, company.endMonth) : 'Present'}
                  </Typography>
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
          const markerOffset = -60 - (variation * 10); // -60px, -70px, -80px, -90px alternating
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
                  borderLeft: `1px dashed ${colors.grey[400]}`,
                  transform: 'translateX(-50%)',
                }}
              />

              {/* Marker circle */}
              <Box
                sx={{
                  position: 'absolute',
                  left: `${position}%`,
                  top: `${markerY}px`,
                  transform: 'translate(-50%, -50%)',
                  width: `${markerRadius * 2}px`,
                  height: `${markerRadius * 2}px`,
                  borderRadius: '50%',
                  backgroundColor: colors.white,
                  border: `2px solid ${colors.grey[400]}`,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translate(-50%, -50%) scale(1.2)',
                  },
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
                    backgroundColor: colors.black,
                    color: colors.white,
                    padding: '8px 12px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    maxWidth: '200px',
                    zIndex: 1000,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      border: `4px solid transparent`,
                      ...(markerOffset < 0
                        ? {
                            bottom: '-8px',
                            borderTopColor: colors.black,
                          }
                        : {
                            top: '-8px',
                            borderBottomColor: colors.black,
                          }),
                    },
                  }}
                >
                  <Typography variant="body2" sx={{ fontSize: '12px', fontWeight: '600' }}>
                    {point.title}
                  </Typography>
                  {point.description && (
                    <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '4px' }}>
                      {point.description}
                    </Typography>
                  )}
                  <Typography variant="body2" sx={{ fontSize: '11px', marginTop: '4px' }}>
                    {formatDate(point.year, point.month)}
                  </Typography>
                </Box>
              )}
            </Box>
          );
        })}

        {/* Arrow-shaped year segments */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: `${yearLabelHeight}px`,
            display: 'flex',
            alignItems: 'flex-end',
          }}
        >
          {jobStartYears.map((year, index) => {
            const currentPosition = ((year - startYear) / (totalYears - 1)) * 100;
            const nextYear = jobStartYears[index + 1];
            const nextPosition = nextYear
              ? ((nextYear - startYear) / (totalYears - 1)) * 100
              : 100;
            const segmentWidth = nextPosition - currentPosition;
            const segmentColor = arrowSegmentColors[index % arrowSegmentColors.length];
            const arrowPointHeight = 15;

            return (
              <Box
                key={year}
                sx={{
                  position: 'absolute',
                  left: `${currentPosition}%`,
                  width: `${segmentWidth}%`,
                  height: `${arrowSegmentHeight}px`,
                  clipPath: 'polygon(0 0, calc(100% - 15px) 0, 100% 50%, calc(100% - 15px) 100%, 0 100%)',
                  backgroundColor: segmentColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  paddingLeft: '8px',
                  zIndex: jobStartYears.length - index, // Later segments on top
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: '11px',
                    fontWeight: '400',
                    color: colors.white,
                    textAlign: 'left',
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
