import { Typography } from "@mui/material";
import IntegratedTimeline from "@/components/IntegratedTimeline";
import LineBreak from "@/components/LineBreak";
import Section from "@/components/Section";
import VerticalTimeline from "@/components/VerticalTimeline";

export default function Home() {
  return (
    <>
      <Section>
        <Typography variant="h2" className="mb-4 font-bold">
          About Me
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Experience:</strong> I am a senior frontend engineer with 20+
          years of diverse experience building scalable web applications. In the
          past, I have had the opportunity to develop software across a variety
          of settings — from advertising agencies and large corporations to
          start-ups and small digital product studios. I have led engineering
          teams, architected modern React/Next.js applications, and delivered
          products that have served millions of users and secured venture
          capital funding.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Education:</strong> Bachelor of Fine Arts in Photography from
          the California State University, Fullerton.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Guidance:</strong> Acted as a technical guide between product
          and design, translating ideas into scalable front-end solutions and
          helping teams navigate constraints, tradeoffs, and implementation
          details to deliver a polished final product.
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          <strong>Future:</strong> I just want to write code. Meetings are part
          of the work life, but if I spend more time in meeting then coding then
          I am not doing my job.
        </Typography>
        <blockquote>
          “Meetings are part of the climb. Shipping code is how we reach the
          summit.”
        </blockquote>
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Work Experience
        </Typography>
        <IntegratedTimeline />
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Timeline
        </Typography>
        <VerticalTimeline />
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          How It Started
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          I was 6 months from graduation with a Bachelor of Fine Arts in
          Photography when I decided I needed to have a website for my
          portfolio. With no experience in web development, I decided to teach
          myself how to code. I started with Dreamweaver and thought flash
          seemed like a good idea. People then would question me, so you build
          websites, and I would say "sure, I can build a website". From there my
          journey began. I started doing freelance work. I spent the next couple
          years going to borders and barnes and knobles and reading every book I
          could get my hands on. Tried to
        </Typography>
      </Section>

      <LineBreak />

      <Section>
        <Typography variant="h5" className="mb-4 font-bold">
          Things that Interest Me
        </Typography>
        <Typography variant="body1" className="mb-8 text-lg">
          Pool/Billiards, Woodworking, and Family. Smart Home Automation: Home
          Assistant, Hubitat, and Rasberry Pi. Docker: Orbstack, Portainer,
          Traefik Networking: Unifi
        </Typography>
      </Section>
    </>
  );
}
