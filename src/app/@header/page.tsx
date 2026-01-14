import { Typography } from "@mui/material";
import dynamic from "next/dynamic";
import Section from "@/components/Section";
import constants from "@/constants";

const ThemeToggle = dynamic(() => import("@/components/ThemeToggle"));

export default function Home() {
  return (
    <Section component="header" className="text-center mt-10">
      <Typography variant="h1" className="mb-4">
        {constants.seoMetadata.title}
      </Typography>

      <Typography variant="body1" className="mb-8 text-lg">
        {constants.about.name} | {constants.about.jobTitle} |{" "}
        {constants.about.primarySkills}
      </Typography>

      <ThemeToggle />
    </Section>
  );
}
