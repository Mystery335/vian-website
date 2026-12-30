// Every page's address, with the title and description that search engines and link previews show.
// The build writes an HTML file and a sitemap entry for each one (see vite.config.js).
export const pages = {
  '/': {
    title: 'Vian Chen: Networks, security and software',
    description:
      'Vian Chen, computer science (Cyber Operations) student at UT San Antonio. I wrote the controls for RoboRowdy and built the sandbox for AgentBox.',
  },
  '/work': {
    title: 'Experience · Vian Chen',
    description:
      'Vian Chen’s internships at Siemens Digital Industries Software, UT San Antonio and Katy ISD, plus certifications: CCNA, CompTIA Security+ and Mendix Rapid Developer.',
  },
  '/work/roborowdy': {
    title: 'RoboRowdy, a robot that clears 3D printers · Vian Chen',
    description:
      'I wrote the Java that drives RoboRowdy, the robot that won first place out of more than 220 teams in the Siemens Immersive Design Challenge 2026.',
  },
  '/work/agentbox': {
    title: 'AgentBox, checking rewritten legacy code · Vian Chen',
    description:
      'AgentBox modernizes old programs and proves they still give the same answers. I built its TypeScript backend and Docker sandbox at HackUTD 2026.',
  },
  '/my-life': {
    title: 'My Life · Vian Chen',
    description: 'What Vian Chen does outside class and work: photography, reading, hackathons and food.',
  },
}
