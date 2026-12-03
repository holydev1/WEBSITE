import type { IllustrationName } from '../illustration';

type Project = {
  id: string;
  title: string;
  summary: string;
  role: string;
  contributions: string[];
  illustration?: IllustrationName;
  tags: string[];
  note?: { label: string; text: string };
  link?: { href: string; label: string };
  repoPending?: boolean;
};

export const guilditeSummary =
  'I contribute to Guildite, a team-built web marketplace where users can manage guilds and buy and sell goods. My work has included payment reconciliation, access controls, debugging, and regression testing.';

export const projects: Project[] = [
  {
    id: 'guildite-marketplace',
    title: 'Guildite Marketplace',
    summary: guilditeSummary,
    role: 'I contribute to the marketplace and help investigate issues that cross the browser, the Worker, and Firebase.',
    illustration: 'guildite',
    tags: ['javascript', 'react', 'firebase', 'cloudflare-workers'],
    contributions: [
      'I worked on keeping browsing open to guests, requiring sign-in for cart, wishlist, and account actions, and preserving the return destination through sign-in.',
      'I brought live-payment testing context to the investigation of orders that stayed pending after a payment succeeded.',
      'I updated the repository’s AGENTS.md and set up five reusable Codex specialists for investigation, implementation, independent review, and runtime verification.',
    ],
    note: {
      label: 'How I checked guest access',
      text: 'The Git commit records the change. I used its UI contract checks to review protected content during sign-in, return URLs, and stale account state after sign-out. The checks passed when rerun on that revision for this write-up.',
    },
    link: { href: 'https://www.guildite.com/', label: 'Visit the Guildite marketplace' },
  },
  {
    id: 'proxmox-homelab',
    title: 'Proxmox Homelab',
    summary: 'I built a Proxmox homelab on a Dell OptiPlex to run services on my own hardware and practise rebuilding and troubleshooting the systems they depend on.',
    role: 'I installed and later reinstalled Proxmox VE, prepared virtual machines and containers, and set up access to the lab.',
    tags: ['homelab', 'proxmox', 'ubuntu', 'linux', 'tailscale'],
    contributions: [
      'I configured Ubuntu virtual machines and ran Jellyfin in a Linux container. I also prepared Windows 10 and Linux Mint virtual machines from uploaded installation images.',
      'I used Tailscale for private remote connectivity, xrdp for remote desktop sessions, and SFTP for file transfers.',
      'When a VM reported that it could not find bootable media, I checked the attached installation ISO and the virtual boot configuration.',
      'When the Proxmox host lost Ethernet connectivity, I checked the physical link indicators, inspected interface state with the Linux ip command, and reviewed the gateway settings and whether the router could see the host.',
    ],
    repoPending: true,
  },
  {
    id: 'security-awareness-dashboard',
    title: 'Security Awareness Dashboard',
    summary: 'During my co-op at the Population Health Research Institute, I built a Power BI dashboard that brought phishing simulation results together so ICT leadership could compare clicks and reports across campaigns.',
    role: 'I built the data model, reporting measures, and dashboard independently. I also helped create and adapt phishing simulation templates with the team.',
    tags: ['co-op', 'power-bi', 'power-query', 'dax'],
    contributions: [
      'I imported Proofpoint ZenGuide campaign exports and cleaned them in a Power Query staging table. I built an event-level fact table with related user, campaign, and date tables so the same measures could be sliced by campaign and time period.',
      'I wrote DAX measures for click rate, report rate, click-to-open rate, and report-to-open rate. The open-based measures let readers compare how people who opened a simulation responded.',
      'I surfaced click and report rates as key performance indicators and used trend visuals to compare campaigns. I presented the dashboard to the ICT Operations Manager and senior staff.',
    ],
    note: {
      label: 'Illustrative calculation',
      text: 'In a synthetic campaign with 100 recipients, 12 unique people clicking and 8 unique people reporting would give recipient-based rates of 12% and 8%.',
    },
  },
  {
    id: 'red-bull-can-detection-robot',
    title: 'Red Bull Can Detection Robot',
    summary: 'For our Brock University robotics final, we built a desktop control interface that could identify Red Bull cans in the robot’s live camera feed. The operator could drive the robot and trigger preset arm routines to grab, lift, rotate, and drop a can. Our team earned full marks on the lab.',
    role: 'I worked on the Python training script and ran the YOLO training and validation pipeline.',
    illustration: 'redbull-robot',
    tags: ['school', 'robotics', 'computer-vision', 'python', 'yolo'],
    contributions: [
      'I fine-tuned a pretrained YOLO11n object detector with Ultralytics using the provided labelled Red Bull images.',
      'For the second run, I configured rotation up to 20 degrees, scaling, and horizontal flips to vary can angle and size during training.',
      'I saved the second training run’s weights, validation metrics, and plots in the project repository so we could review how the detector performed.',
      'Our team integrated the detector into a Python Tkinter GUI that overlays bounding boxes and confidence scores on the live feed and displays a can count. The arm buttons send preset sequences of servo positions through rosbridge.',
    ],
    note: {
      label: 'Demo and validation',
      text: 'The detector successfully identified Red Bull cans during our live robot demo. In a separate evaluation on labelled images, the second training run reached 99.5% mean average precision at a 50% box-overlap threshold (mAP50) and 74.3% averaged across overlap thresholds from 50% to 95% (mAP50–95).',
    },
    link: {
      href: 'https://github.com/holydev1/COSC-3P71-Final-Lab',
      label: 'View the final lab on GitHub',
    },
  },
  {
    id: 'vigenere-genetic-algorithm',
    title: 'Vigenère Genetic Algorithm',
    summary: 'For a Brock University AI course, I built a Java genetic algorithm that searches for Vigenère cipher keys and records how candidate scores change over time.',
    role: 'I implemented the algorithm and designed the experiment runs.',
    tags: ['school', 'java', 'genetic-algorithms', 'powershell'],
    contributions: [
      'I implemented tournament selection, mutation, and elitism, and compared uniform and one-point crossover.',
      'I used seeded PowerShell runs to compare parameter settings across two datasets, then evaluated the chosen settings with separate seeds.',
      'I added chi-squared letter-frequency scoring alongside the original scoring method and logged best and average scores by generation.',
    ],
    link: {
      href: 'https://github.com/holydev1/vigenere-genetic-algorithm',
      label: 'View the Java code and experiment scripts on GitHub',
    },
  },
  {
    id: 'titan-shop',
    title: 'Titan Shop',
    summary: 'I built a database-backed product catalogue and wishlist for a Brock University web development course.',
    role: 'I built the browser interface, Python CGI handlers, and SQLite database.',
    tags: ['school', 'python', 'javascript', 'sqlite'],
    contributions: [
      'I built product pages and added keyword search and tag filtering to the catalogue.',
      'I stored guest wishlists in the browser and merged them into account wishlists at sign-in.',
      'I added admin-only pages for adding and removing products and managing user accounts.',
    ],
    link: {
      href: 'https://cosc.brocku.ca/~vx24nw/A4/',
      label: 'Visit Titan Shop',
    },
  },
  {
    id: 'java-stringt',
    title: 'Java StringT and Test Harness',
    summary: 'I built a custom string interface for a Java coursework project.',
    role: 'I wrote the implementation and the test harness.',
    tags: ['school', 'java', 'testing'],
    contributions: [
      'I implemented operations such as concatenation and length.',
      'I wrote a harness to check expected behaviour and edge cases.',
    ],
    repoPending: true,
  },
];
