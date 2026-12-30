// All page content lives here, sourced from Resumes/FullResume.tex.

import portrait from './assets/images/Vian Chen.jpg'
import resume from './assets/resume.pdf'

export const links = {
  email: 'vianchen369@gmail.com',
  github: 'https://github.com/Mystery335',
  linkedin: 'https://www.linkedin.com/in/vian-chen/',
  resume,
}

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#/work' },
  { label: 'My Life', href: '#/my-life' },
  { label: 'Contact', href: '#contact' },
]

export const photo = { src: portrait, alt: 'Vian Chen at the Siemens Realize LIVE conference' }

export const hero = {
  name: 'Vian Chen',
  intro:
    'I study computer science and cyber operations at UT San Antonio, and I intern at Siemens. I wrote the code for a robot that won first place out of more than 220 teams. I graduate in May 2029.',
}

// The rooms of the building on the home page. `x` and `y` are the back corner of each 6 by 6 room.
export const rooms = [
  {
    id: 'experience',
    name: 'Experience',
    x: 0,
    y: 0,
    text: 'Siemens, the campus network team and a summer of door hardware.',
    href: '#/work',
    action: 'See my jobs',
  },
  {
    id: 'agentbox',
    name: 'AgentBox',
    x: 6,
    y: 0,
    text: 'It checks that a rewritten program still gives the same answers.',
    href: '#/work/agentbox',
    action: 'Open AgentBox',
  },
  {
    id: 'roborowdy',
    name: 'RoboRowdy',
    x: 0,
    y: 6,
    text: 'The robot that won first place out of more than 220 teams.',
    href: '#/work/roborowdy',
    action: 'Open RoboRowdy',
  },
  {
    id: 'my-life',
    name: 'My Life',
    x: 6,
    y: 6,
    text: 'The stuff that isn’t on my résumé.',
    href: '#/my-life',
    action: 'Open My Life',
  },
]

export const jobs = [
  {
    id: 'siemens',
    org: 'Siemens Digital Industries Software',
    role: 'Business Development & Marketing Intern',
    dates: 'August 2026 to now',
    text: 'I’m building one place for the sales team to look up software downloads. I also test the microcredentials students earn in the Siemens Design Challenge.',
  },
  {
    id: 'utsa',
    org: 'UT San Antonio',
    role: 'Network Engineering Intern',
    dates: 'October 2025 to October 2026',
    text: 'I staged, deployed and audited more than 200 backup power systems across campus. I also installed and fixed over 30 Cisco phones and troubleshot emergency lines.',
  },
  {
    id: 'katy',
    org: 'Katy ISD',
    role: 'Technology Support Intern',
    dates: 'May to August 2025',
    text: 'I rewired and replaced door card readers at more than 20 campuses. Back at my desk, I wrote Python scripts to sort through Excel files. Try the reader.',
  },
]

export const robot = {
  id: 'roborowdy',
  name: 'RoboRowdy',
  dates: 'October 2025 to July 2026',
  text: 'A 3D printer can run for hours on its own, but someone still has to take the part off. Our team of seven built a robot to do it, and I wrote the code that drives it.',
  role: 'I wrote the Java that controls the drivetrain, the lifts and the mechanism that takes the part off the printer.',
  steps: [
    {
      label: 'Detect',
      title: 'Find the printer',
      text: 'I used PhotonVision to spot an AprilTag, a printed marker that gives the robot a reference point.',
    },
    {
      label: 'Align',
      title: 'Line up',
      text: 'The robot uses the marker to steer into position in front of the print bed.',
    },
    {
      label: 'Lift',
      title: 'Reach the print bed',
      text: 'The lifts bring the pickup mechanism up to the height of the bed.',
    },
    {
      label: 'Remove',
      title: 'Take the part off',
      text: 'The robot clears the finished part so the printer can start its next job.',
    },
  ],
  timing:
    'This is a simplified drawing, one motion at a time. On the real robot, the lifts and the pickup mechanism can move together.',
  resultTitle: 'We won',
  result:
    'We were the first U.S. team to reach the final round of the Siemens Immersive Design Challenge, and we took first place out of more than 220 teams from over 50 countries.',
}

export const agentbox = {
  id: 'agentbox',
  name: 'AgentBox',
  dates: 'November 2026',
  link: 'https://github.com/Mystery335/AgentBox',
  text: 'AgentBox rewrites old programs, then checks that the new version gives the same results as the original. Here’s a small payroll program to try it on.',
  role: 'Two teammates and I built this at HackUTD for programs written in languages like COBOL and Fortran. I built the TypeScript backend and the Docker sandbox.',
  sections: [
    [
      'Running code we don’t trust',
      'Uploaded programs run in a locked-down Docker container. It has no network access, a read-only filesystem and limits on memory, CPU and processes. It starts with no environment variables, so our API key is never inside.',
    ],
    [
      'Checking the upload',
      'Before building a Docker image, I check the archive for unsafe paths, symlinks and files that would expand beyond the extraction limit. Each image is tagged with a hash of its contents.',
    ],
    [
      'Catching a stalled run',
      'The backend records every step in SpacetimeDB for a live dashboard. Runs send regular heartbeats, and a scheduled watchdog looks for ones that have gone quiet.',
    ],
  ],
}

export const projects = [
  {
    id: 'blueprint',
    name: 'Blueprint',
    text: 'Four of us had 24 hours at RowdyHacks. We built a planner that turns a rough project idea into milestones and a task board.',
    link: 'https://github.com/William-Chen07/Blueprint',
  },
  {
    id: 'traffic',
    name: 'Attack traffic in Splunk',
    text: 'I traced the attacks in the CICIDS2017 dataset to 11 hosts. One web server took over 99% of the malicious traffic.',
  },
  {
    id: 'home-lab',
    name: 'Home lab',
    text: 'pfSense splits my virtual lab into three networks. The Windows domain can’t reach the machines I break on purpose.',
  },
  {
    id: 'acm',
    name: 'ACM UTSA website',
    text: 'I built most of our chapter’s new site in Next.js. It replaced an outdated one full of broken links.',
  },
]

// Everything outside of jobs and projects. Shown at the end of Experience.
export const extras = [
  {
    id: 'camera',
    title: 'Running the stream',
    text: 'I produce the livestreams for ACM UTSA. That’s more than 10 workshops, hackathons and conferences, including RowdyHacks and Rowdy CyberCon.',
  },
  {
    id: 'books',
    title: 'Library shelves',
    text: 'I volunteered at Maud Marks Public Library, shelving returns, helping people find books and supporting the summer reading program.',
  },
  {
    id: 'certs',
    title: 'Certified',
    text: 'I hold the CCNA, CompTIA Security+ and Mendix Rapid Developer certifications.',
  },
]
export const school =
  'I’m in the Honors College at UT San Antonio, on the Cyber Operations track, with a 4.00 GPA. I graduate in May 2029.'

export const life = { intro: 'A few things from outside class and work.' }

// MY LIFE: how to fill it in
// 1. Put a photo in src/assets/life/ named after a slot below, such as hobby-1.jpg (jpg, png or webp; not HEIC).
// 2. Write a title and a sentence or two between the quotes.
// Empty slots only show while you run `pnpm dev`. The real site shows a slot once it has a photo and a title.
// `idea` is a prompt for you and is never published. Copy a line to add another slot.
export const slots = [
  {
    photo: 'hobby-1',
    title: 'Taking pictures of flowers',
    story: 'Got sniped by a friend while photographing the flowers',
    alt: 'Vian making a peace sign and holding up a phone beside a wall of colorful flowers',
    idea: 'A hobby you’d talk about for an hour',
  },
  {
    photo: 'hobby-2',
    title: 'Reading',
    story: 'Books are a great way to learn and grow',
    alt: 'Vian in a black hoodie, looking down at an open book',
    idea: 'Another hobby, mid-action',
  },
  {
    photo: 'place',
    title: 'Realize LIVE',
    story: 'Detroit, Michigan with the team',
    alt: 'Eight people wearing conference badges in front of a large Realize LIVE sign',
    idea: 'A place you keep going back to',
  },
  {
    photo: 'food',
    title: 'Cafe Asian',
    story: 'Chinese food is the way to go',
    alt: 'A takeout box of white rice, leafy greens and glazed fried pieces in a red sauce',
    idea: 'Something you cook or always order',
  },
  {
    photo: 'people',
    title: 'Hackathons',
    story: 'Dinner before the hackathon day',
    alt: 'A big group of friends smiling around a long restaurant table',
    idea: 'Friends, family or a pet',
  },
  { photo: 'lately', title: '', story: '', idea: 'What you’re playing, reading or listening to' },
]
