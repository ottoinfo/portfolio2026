import { Box } from "@mui/material";
import classnames from "classnames";
import { ElementType, ReactNode } from "react";
import OnScreen from "./OnScreen";

type Props = {
  children: ReactNode;
  id?: string;
  className?: string;
  component?: ElementType;
  onScreen?: boolean;
};

export default function Section({
  children,
  id,
  className,
  onScreen = false,
  component = "section",
}: Props) {
  if (onScreen) {
    return (
      <OnScreen sectionId={id}>
        <Box
          className={classnames("flex flex-col w-full", className)}
          component={component}
          id={id}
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
