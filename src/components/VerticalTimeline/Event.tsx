"use client";

import { Box, Typography, useTheme } from "@mui/material";
import classNames from "classnames";
import { CompanyEmployment } from "@/types/company";

type EventProps = {
  className?: string;
  align: "left" | "right";
  color: string;
  company: CompanyEmployment;
};

/**
 * Calculates the duration at a company and returns a formatted string
 * @param company - The company employment data
 * @returns Formatted duration string (e.g., "3 years 2 months")
 */
function calculateTimeAtCompany(company: CompanyEmployment): string {
  const startMonth = company.startMonth || 1;
  const startDate = new Date(company.startYear, startMonth - 1, 1);

  const now = new Date();
  const endYear = company.endYear || now.getFullYear();
  const endMonth =
    company.endMonth || (company.endYear ? 1 : now.getMonth() + 1);
  const endDate = new Date(endYear, endMonth - 1, 1);

  // Calculate the difference in months
  let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
  months += endDate.getMonth() - startDate.getMonth();

  // Calculate years and remaining months
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  // Format the output
  const parts: string[] = [];
  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  }
  if (remainingMonths > 0) {
    parts.push(
      `${remainingMonths} ${remainingMonths === 1 ? "month" : "months"}`
    );
  }

  return parts.length > 0 ? parts.join(" ") : "Less than 1 month";
}

// Layout constants
const EVENT_MIN_HEIGHT = 150;
const Y_CONNECTOR_WIDTH = 16; // 4 times wider than before (vertical axis)
const YEAR_FONT_SIZE = 18;
const TITLE_FONT_SIZE = 24;
const YEAR_OFFSET = 24; // Distance from vertical axis to year

export default function Event({ align = "left", color, company }: EventProps) {
  const theme = useTheme();

  // Calculate positions for each item
  const isLeft = align === "left";

  return (
    <Box
      component="article"
      className={classNames("relative flex flex-col w-[50%] min-h-[100px]", {
        "self-start": isLeft,
        "self-end": !isLeft,
      })}
    >
      {/* Colored segment on central axis - only after the year */}
      <Box
        width={Y_CONNECTOR_WIDTH}
        className={classNames("absolute h-full", {
          "left-full": isLeft,
          "left-0": !isLeft,
        })}
        sx={{
          minHeight: `${EVENT_MIN_HEIGHT}px`,
          backgroundColor: color,
          transform: "translateX(-50%)",
        }}
      />

      {/* Year  */}
      <Typography
        className={classNames("absolute top-[-30px] px-6 w-full", {})}
        align={isLeft ? "right" : "left"}
        variant="h5"
        fontWeight="bold"
        color={color}
        fontSize={YEAR_FONT_SIZE}
      >
        {company.startYear}
      </Typography>

      {/* Connecting dot on center line */}
      <Box
        className={classNames("absolute top-0 drop-shadow-lg shadow-lg", {
          "left-full": isLeft,
          "left-0": !isLeft,
        })}
        width={24}
        height={24}
        sx={{
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          backgroundColor: color,
          border: `3px solid ${theme.palette.background.default}`,
          zIndex: 10,
        }}
      />

      {/* Year - positioned close to the central line, alternating sides */}
      <Box
        className="absolute top-0"
        sx={{
          left: isLeft
            ? `calc(50% - ${YEAR_OFFSET}px)`
            : `calc(50% + ${YEAR_OFFSET}px)`,
          transform: isLeft ? "translate(-100%, -50%)" : "translate(0, -50%)",
        }}
      />

      {/* Title - aligned with horizontal bar  */}
      <Box
        className={classNames("flex w-full items-center gap-2", {
          "self-start flex-row-reverse": isLeft,
          "self-end flex-row": !isLeft,
        })}
        sx={{
          transform: "translate(0, -50%)",
        }}
      >
        <Box
          className="flex flex-col grow shrink-1 min-w-[15%] max-w-[45%] h-1"
          sx={{
            backgroundColor: color,
          }}
        />
        <Typography
          className="flex m-0 p-0"
          variant="h4"
          fontSize={TITLE_FONT_SIZE}
          color={color}
          textTransform="uppercase"
          align={isLeft ? "right" : "left"}
        >
          {company.companyName}
        </Typography>
      </Box>

      {/* Role - Engineer | 3 years 2 months */}
      <Typography
        variant="body2"
        className="m-0 p-0 overflow-visible px-10 w-full"
        align={isLeft ? "right" : "left"}
        color={theme.palette.text.secondary}
      >
        {company.role} | {calculateTimeAtCompany(company)}
      </Typography>

      {/* Description */}
      <Typography
        variant="body3"
        className="m-0 p-0 overflow-visible px-10 w-full"
        align={isLeft ? "right" : "left"}
        color={theme.palette.text.primary}
      >
        {company.description || "No description available."}
      </Typography>
    </Box>
  );
}
