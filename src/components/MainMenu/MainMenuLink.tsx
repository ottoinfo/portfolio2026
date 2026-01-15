"use client";

import Button, { ButtonProps } from "@mui/material/Button";
import MuiLink, { LinkProps as MuiLinkProps } from "@mui/material/Link";
import classnames from "classnames";
import Link, { LinkProps } from "next/link";
import { forwardRef } from "react";

type NextMuiLinkProps = {
  href: LinkProps["href"];
} & MuiLinkProps;

const NextMuiLink = forwardRef<HTMLAnchorElement, NextMuiLinkProps>(
  ({ href, ...props }, ref) => (
    <MuiLink ref={ref} {...props} component={Link} passHref href={href} />
  )
);

NextMuiLink.displayName = "NextMuiLink";

export default function MainMenuLink({
  children,
  className,
  href,
  variant = "text",
  ...props
}: {
  href: NextMuiLinkProps["href"];
} & ButtonProps) {
  return (
    <Button
      component={NextMuiLink}
      className={classnames("hover:text-white", className)}
      href={href}
      variant={variant}
      {...props}
    >
      {children}
    </Button>
  );
}
