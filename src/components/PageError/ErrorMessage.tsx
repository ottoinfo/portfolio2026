import { Link } from "@mui/material";
import { ReactNode } from "react";
import constants from "@/constants";

export default function ErrorMessage({
  children = null,
}: {
  children?: ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
      <p className="type-h1">{constants.app.pageErrorOfSomeKind}</p>

      <span className="type-body1">
        {constants.app.errorsSupport.replace("{emailLink}", "")}{" "}
        <Link href={`mailto:${constants.app.supportEmailLink}`}>
          {constants.app.supportEmailLink}
        </Link>
      </span>

      {children}
    </div>
  );
}
