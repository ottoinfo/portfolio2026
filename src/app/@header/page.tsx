import { Typography } from "@mui/material";
import Section from "@/components/Section";

export default function Home() {
  return (
    <Section component="header" className="text-center">
      <Typography variant="h1" className="mb-4">
        Otto+Info
      </Typography>
      <Typography variant="body1" className="mb-8 text-lg">
        Senior Frontend Engineer | React, TypeScript, Next.js
      </Typography>
    </Section>
  );
}
