import { Typography } from "@mui/material";
import IntegratedTimeline, { IntegratedTimelinePoint } from "@/components/IntegratedTimeline";
import LineBreak from "@/components/LineBreak";
import Section from "@/components/Section";
import Timeline, { TimelinePoint } from "@/components/Timeline";
import TimelineChart, { TimelineChartPoint, CompanyEmployment } from "@/components/TimelineChart";
import { timelineData, workData as companiesData, jobHistoryData } from "@/constants";

export default function Home() {
  return (
    <>
      <Section>
        <Typography variant="h2" className="mb-4 font-bold">
          About Me
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Experience:</strong>I am a software engineer with a passion
          for building web applications. <strong>Experience:</strong>I am a software engineer with a passion
          for building web applications. <strong>Experience:</strong>I am a software engineer with a passion
          for building web applications. <strong>Experience:</strong>I am a software engineer with a passion
          for building web applications. <strong>Experience:</strong>I am a software engineer with a passion
          for building web applications.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Education:</strong> I am a software engineer with a passion
          for building web applications.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Connecting:</strong> I am a guide for product and design teams
          to build better products.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          I am a software engineer with a passion for building web applications.
        </Typography>
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          How It Started
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          I was 6 months from graduation with a Bachelor of Fine Arts in Photography when I decided I needed to have a website. With no experience in web development, I decided to teach myself how to code. I started with Dreamweaver and thought flash seemed like a good idea. People then would question me, so you build websites, and I would say "sure, I can build a website".
          From there my journey began. I started doing freelance work. I spent the next couple years going to borders and barnes and knobles and reading every book I could get my hands on. Tried to
        </Typography>
      </Section>

      <LineBreak />
{/*
      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          History
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          My journey as a developer over the past 20 years. Click on any point to learn more.
        </Typography>
        <Timeline
          startYear={2006}
          endYear={2026}
          points={timelineData as TimelinePoint[]}
        />
      </Section>

      <LineBreak /> */}

      {/* <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Experience Timeline
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          Interactive chart view of my development journey. Filter by tags or categories to explore specific areas.
        </Typography>
        <TimelineChart
          startYear={2006}
          endYear={2026}
          points={timelineData as TimelineChartPoint[]}
          companies={companiesData as CompanyEmployment[]}
        />
      </Section>

      <LineBreak /> */}

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Integrated Timeline
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          Combined timeline view showing work experiences and key milestones.
        </Typography>
        <IntegratedTimeline
          startYear={2006}
          endYear={2026}
          points={timelineData as IntegratedTimelinePoint[]}
          companies={jobHistoryData as CompanyEmployment[]}
        />
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Interests
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          Pool/Billiards, Woodworking, and Family.
          Smart Home Automation: Home Assistant, Hubitat, and Rasberry Pi.
          Docker: Orbstack, Portainer, and tools.
          Networking: Unifi

        </Typography>
      </Section>
    </>
  );
}
