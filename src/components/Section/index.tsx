import { Box } from "@mui/material";
import classnames from "classnames";
import { ElementType, ReactNode } from "react";
import OnScreen from "./OnScreen";

type Props = {
  children: ReactNode;
  className?: string;
  component?: ElementType;
  id?: string;
  onScreen?: boolean;
  role?: string;
};

export default function Section({
  children,
  className,
  component = "section",
  id,
  onScreen = false,
  role,
}: Props) {
  if (onScreen) {
    return (
      <OnScreen sectionId={id}>
        <Box
          className={classnames("flex flex-col w-full", className)}
          component={component}
          id={id}
          role={role}
        >
          {children}
        </Box>
      </OnScreen>
    );
  }

  return (
    <Box
      className={classnames("flex flex-col w-full", className)}
      component={component}
      id={id}
    >
      {children}
    </Box>
  );
}
