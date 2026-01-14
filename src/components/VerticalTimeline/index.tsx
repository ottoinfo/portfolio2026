'use client';

import { Box, Typography, useTheme } from '@mui/material';
import classnames from 'classnames';
import { useMemo } from 'react';
import { jobHistoryData } from "@/constants";
import { CompanyEmployment } from '@/types/company';
import Event from './Event';

type VerticalTimelineProps = {
  className?: string;
};

// Layout constants;
const PATH_WIDTH = 16;

export default function VerticalTimeline({
  className,
}: VerticalTimelineProps) {
  const theme = useTheme();

  const companies = useMemo(() => {
    return [...jobHistoryData] as CompanyEmployment[];
  }, []);

  // Sort companies by start year
  const sortedCompanies = useMemo(() => {
    return [...companies].sort((a, b) => {
      const aStart = a.startYear + (a.startMonth ? a.startMonth / 12 : 0);
      const bStart = b.startYear + (b.startMonth ? b.startMonth / 12 : 0);
      return aStart - bStart;
    });
  }, [companies]);

  // Company colors using theme palette
  const companyColors = useMemo(() => {
    // @ts-expect-error - tertiary is a custom palette property
    const tertiary = theme.palette.tertiary?.main;
    return [
      theme.palette.primary.main,
      theme.palette.secondary.main,
      theme.palette.info.main,
      theme.palette.warning.main,
      theme.palette.error.main,
      theme.palette.success.main,
      tertiary || theme.palette.info.main,
    ];
  }, [theme.palette]);

  return (
    <Box className={classnames('flex flex-col w-full', className)} >

      {sortedCompanies.map((company, index) => {
        const align = index % 2 === 0 ? 'left' : 'right' // Alternating: first is left, second is right, etc.
        const color =  company.color || companyColors[index % companyColors.length]

        return (
          <Event key={`company-${index}`} company={company} align={align} color={color} />
        );
      })}
    </Box>
  );
}
