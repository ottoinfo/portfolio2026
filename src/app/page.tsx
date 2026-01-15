import { Typography } from "@mui/material";
// import IntegratedTimeline from "@/variants/IntegratedTimeline";
import Section from "@/components/Section";
import VerticalTimeline from "@/components/VerticalTimeline";

export default function Home() {
  return (
    <>
      <Section id="about" className="gap-4" onScreen>
        {/* <Typography variant="h3">About Me</Typography>

        <Typography variant="h4">Experience</Typography> */}
        <Typography>
          I am a senior frontend engineer with 20+ years of diverse experience
          building scalable web applications. In the past, I have had the
          opportunity to develop software across a variety of settings — from{" "}
          <strong>advertising agencies</strong> and{" "}
          <strong>large corporations</strong> to <strong>start-ups</strong> and{" "}
          <strong>small digital product studios</strong>. I have led engineering
          teams, architected modern React/Next.js applications, and delivered
          products that have served millions of users and secured venture
          capital funding.
        </Typography>

        {/* <Typography variant="h4">Guidance</Typography> */}
        <Typography>
          Acted as a technical guide between product and design, translating
          ideas into scalable front-end solutions and helping teams navigate
          constraints, tradeoffs, and implementation details to deliver a
          polished final product.
        </Typography>

        {/* <Typography variant="h4">Education</Typography>
        <Typography>
          Bachelor of Fine Arts in Photography from the California State
          University, Fullerton.
        </Typography> */}

        {/* <Typography variant="h4">Future</Typography> */}
        <Typography>
          So what do I want to do at my next job? I just want to write code.
          Meetings are part of the work life, but if I spend more time in
          meeting then coding then I am not doing my job.
        </Typography>
        <blockquote>
          “Meetings are part of the climb. Shipping code is how we reach the
          summit.”
        </blockquote>
      </Section>

      {/* <Section>
        <Typography variant="h5" >
          Work Experience
        </Typography>
        <IntegratedTimeline />
      </Section> */}

      <Section id="timeline" className="pt-10 lg:pt-20" onScreen>
        <Typography variant="h3" className="pb-4">
          Timeline
        </Typography>
        <VerticalTimeline />
      </Section>

      <Section id="personal" className="pt-10 lg:pt-20" onScreen>
        <Typography variant="h3">How It Started</Typography>
        <Typography className="mb-8 text-lg">
          I was 6 months from graduation with a Bachelor of Fine Arts in
          Photography when I decided I needed to have a website for my
          portfolio. With no experience in web development, I decided to teach
          myself how to code. I started with Dreamweaver and thought flash
          seemed like a good idea. People then would question me, so you build
          websites, and I would say &quot;Sure, I can build a website&quot;.
          From there my journey began. I started doing freelance work. I spent
          the next couple years going to borders and Barnes and Noble and
          reading every book I could get my hands on. Tried to
        </Typography>
      </Section>

      <Section id="interest" className="pt-10 lg:pt-20">
        <Typography variant="h3">Things that Interest Me</Typography>
        <Typography className="mb-8 text-lg">
          Pool/Billiards, Woodworking, and Family. Smart Home Automation: Home
          Assistant, Hubitat, and Raspberry Pi. Docker: Orbstack, Portainer,
          Traefik Networking: Unifi
        </Typography>
      </Section>
    </>
  );
}
