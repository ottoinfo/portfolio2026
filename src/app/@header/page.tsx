import { Typography } from "@mui/material";
import dynamic from "next/dynamic";
import IconLinks from "@/components/IconLinks";
import Section from "@/components/Section";
import constants from "@/constants";

const ThemeToggle = dynamic(() => import("@/components/ThemeToggle"));
const MainMenu = dynamic(() => import("@/components/MainMenu"));

export default function Home() {
  return (
    <Section component="header">
      <div>
        <Typography
          role="banner"
          aria-label={constants.about.name}
          variant="h1"
        >
          {constants.about.name}
        </Typography>

        <Typography
          role="banner"
          aria-label={constants.about.jobTitle}
          variant="h2"
          className="py-2"
        >
          {constants.about.jobTitle}
        </Typography>

        <Typography>{constants.about.primarySkills}</Typography>

        <Typography color="text.secondary">{constants.about.email}</Typography>

        <Typography color="text.secondary">{constants.about.phone}</Typography>

        {/* <Typography color="text.secondary">
          {constants.about.location}
        </Typography> */}
      </div>

      <MainMenu />

      <IconLinks />

      <ThemeToggle />
    </Section>
  );
}
