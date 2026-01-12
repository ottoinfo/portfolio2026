import { Box } from "@mui/material";
import classnames from "classnames";
import { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  component?: ElementType;
}

export default function Section({
  children,
  className,
  component="section"
}: Props) {
  return (
    <Box component={component} className={classnames("flex flex-col gap-4 xl:mx-auto min-w-['calc(100% - 50px)'] xl:w-full max-w-xl", className)}>
      {children}
    </Box>
  )
}
