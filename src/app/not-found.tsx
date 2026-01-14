import { Typography } from "@mui/material";
import { Metadata } from "next";
import Link from "next/link";
import constants from "@/constants";

export const metadata: Metadata = {
  title: `${constants.app.pageNotFound} - ${constants.seoMetadata.title}`,
  description: `${constants.app.pageNotFound}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-start justify-start md:flex-row md:items-center md:justify-center md:space-x-6">
      <div className="space-x-2 pb-8 pt-6 md:space-y-5">
        <Typography
          variant="h1"
          className="text-6xl font-extrabold leading-9 tracking-tight  md:border-r-2 md:px-6 md:text-8xl md:leading-14"
        >
          {constants.app.pageNotFound}
        </Typography>
      </div>
      <div className="max-w-md">
        <Typography className="mb-4 text-xl font-bold leading-normal md:text-2xl">
          {constants.app.pageNotFound}
        </Typography>

        <Link href="/" className="underline">
          {constants.app.backToSafety}
        </Link>
      </div>
    </div>
  );
}
