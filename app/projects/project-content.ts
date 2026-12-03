import type { IllustrationName } from '../illustration';

type Project = {
  id: string;
  title: string;
  descriptor: string;
  summary: string;
  role: string;
  contributions: string[];
  illustration?: IllustrationName;
  visual?: 'homelab' | 'dashboard';
  evidence?: string;
  tags: string[];
  note?: { label: string; text: string };
  link?: { href: string; label: string };
  repoPending?: boolean;
};

export const guilditeSummary =
  'I contributed to Guildite, a marketplace and community app where people can shop, run stores, and join guilds. I built and maintained backend features for payments, shop onboarding, permissions, and staff tools, and improved how the team verifies changes.';

export const projects: Project[] = [
  {
    id: 'guildite-marketplace',
    title: 'Guildite Marketplace',
    descriptor: 'Backend engineering for a marketplace and community app, from payment recovery to shop permissions.',
    summary: guilditeSummary,
    role: 'From August through November 2026, I worked across the original JavaScript app and the React and TypeScript v2 app. Most of my work was in the Cloudflare Worker, where I implemented API operations and connected them to Firebase and Paystack. I also wrote TypeScript adapters and made targeted changes to buyer, seller, and staff screens. The v2 staff screens were a team effort, and my contribution included the backend operations and app integration they used.',
    illustration: 'guildite',
    tags: ['javascript', 'typescript', 'react', 'cloudflare-workers', 'firebase', 'paystack'],
    contributions: [
      'I added recovery for interrupted Paystack checkouts. A buyer can leave checkout while the payment is still processing. The Worker checks with Paystack before it finalizes the order or releases an unpaid checkout.',
      'I added server-side verification for seller payouts to bank accounts and Ghana Mobile Money. Sellers see the name confirmed by Paystack before saving their payout details.',
      'I fixed full refunds that could miss a paid redelivery charge after dispatch reset the trip. The Worker calculates the full refund from verified charges recorded on the order. I shared that calculation with the buyer and shop screens. Items-only refunds still use the item subtotal.',
      'I built shop onboarding to recover from an interrupted setup. Firestore saves the shop, handle, team, private settings, and creation receipt in a single atomic write. If the follow-up write to Realtime Database fails, resubmitting uses the original receipt to finish setup without creating another shop.',
      'I kept seller contact values out of public shop records and gave home-based sellers control over whether their exact location appears. I also fixed cases where a delayed membership update could restore access after a shop or guild member was removed or demoted.',
      'I built Worker operations for account search, reports, disputes, and rider verification. Those operations check staff permissions, mask contact details in search results, and record moderation actions.',
      'I added support tickets and replies, with a customer-facing history that keeps internal notes and staff identities private. I also blocked account deletion while the user has unresolved refund obligations.',
      'I opened marketplace browsing to guests while keeping account actions behind sign-in. I also extended Web Push to support up to five devices per account. A failed send can retry for that device while preserving successful deliveries.',
      'I consolidated local and continuous integration checks into one registry. Developers can run checks affected by their changes or run the full core suite. The update restored 16 omitted Worker tests, removed 36 duplicate test-file executions, and kept type checking as a CI gate.',
    ],
    note: {
      label: 'How I verified the work',
      text: 'On November 21, a synthetic staging order produced a GHS 137.28 full refund that included the paid redelivery charge. I checked that stock was restored once and repeated refund requests were rejected. On November 15, the consolidated verification run recorded 740 core Node.js tests, 744 app tests, 244 shared-domain tests, eight contract checks, and 75 Firebase rules tests passing in the local test environment.',
    },
    link: { href: 'https://www.guildite.com/', label: 'Visit the Guildite marketplace' },
  },
  {
    id: 'proxmox-homelab',
    title: 'Proxmox Homelab',
    descriptor: 'A Dell OptiPlex running Ubuntu VMs, Jellyfin, and private access through Tailscale.',
    summary: 'I built a Proxmox homelab on a Dell OptiPlex to run services on my own hardware and practise rebuilding and troubleshooting the systems they depend on.',
    role: 'I installed and later reinstalled Proxmox VE, prepared virtual machines and containers, and set up access to the lab.',
    visual: 'homelab',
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
    descriptor: 'A Power BI dashboard tracking clicks and reports in phishing simulations.',
    summary: 'During my co-op at the Population Health Research Institute, I built a Power BI dashboard that brought phishing simulation results together so ICT leadership could compare clicks and reports across campaigns.',
    role: 'I built the data model, reporting measures, and dashboard independently. I also helped create and adapt phishing simulation templates with the team.',
    visual: 'dashboard',
    tags: ['co-op', 'power-bi', 'power-query', 'dax'],
    contributions: [
      'I imported Proofpoint ZenGuide campaign exports and cleaned them in a Power Query staging table. I built an event-level fact table with related user, campaign, and date tables so the same measures could be sliced by campaign and time period.',
      'I wrote DAX measures for click rate, report rate, click-to-open rate, and report-to-open rate. The open-based measures let readers compare how people who opened a simulation responded.',
      'I surfaced click and report rates as key performance indicators and used trend visuals to compare campaigns. I presented the dashboard to the ICT Operations Manager and senior staff.',
    ],
  },
  {
    id: 'red-bull-can-detection-robot',
    title: 'Red Bull Can Detection Robot',
    descriptor: 'A robot control GUI with live Red Bull can detection and preset arm movements.',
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
    descriptor: 'A Java genetic algorithm that searches for Vigenère cipher keys.',
    summary: 'For a Brock University AI course, I built a Java genetic algorithm that searches for Vigenère cipher keys and records how candidate scores change over time.',
    role: 'I implemented the algorithm and designed the experiment runs.',
    evidence: 'The repository includes PowerShell scripts to tune settings and reproduce seeded runs on both datasets.',
    tags: ['school', 'java', 'genetic-algorithms', 'powershell'],
    contributions: [
      'I implemented tournament selection, mutation, and elitism, and compared uniform and one-point crossover.',
      'I used seeded PowerShell runs to compare parameter settings across two datasets, then evaluated the chosen settings with separate seeds.',
      'I added chi-squared letter-frequency scoring alongside the original scoring method and logged best and average scores by generation.',
    ],
    note: {
      label: 'How I compared runs',
      text: 'I kept the population size and generation budget fixed across crossover comparisons. After tuning, I froze the chosen settings before evaluating them on separate seeds. The scores measure similarity to English letter frequencies. Recovering readable plaintext would require a separate check.',
    },
    link: {
      href: 'https://github.com/holydev1/vigenere-genetic-algorithm',
      label: 'View the Java code and experiment scripts on GitHub',
    },
  },
  {
    id: 'titan-shop',
    title: 'Titan Shop',
    descriptor: 'A product catalogue and wishlist built with Python, JavaScript, and SQLite.',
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
    descriptor: 'A custom Java string interface with a harness for normal and edge cases.',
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
