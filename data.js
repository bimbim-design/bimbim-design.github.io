/* =========================================================
   PORTFOLIO DATA — edit this file to update the website.
   - Profile & contact: edit SITE below.
   - Case studies: each object in CASES = one case study.
     Add a new one by copying a block, change "slug" (unique),
     and put its images in assets/img/.
   - Order on the page = order in this array.
   - Any field you leave empty or delete is simply hidden.
   ========================================================= */

window.SITE = {
  name: "Bimanto Nur Rachman",
  shortName: "Bimanto",
  role: "Senior Product Designer",
  navStatus: "Product Design Portfolio", // small line under your name in the navbar
  photo: "assets/photo.png",
  headline: ["Designing products", "that move the numbers."],
  intro:
    "Senior Product Designer with 8+ years in product design, from cross-functional feature delivery to building and scaling design systems that keep products consistent.",
  about:
    "I'm a Senior Product Designer at XL Axiata, where I manage the company-wide design systems, deliver features for myXL Prepaid, and led the design team for the XL SATU & First Media task force. I studied Visual Communication Design at ITENAS and started out in animation concept art and marketing design, which still shapes how I think about visuals and storytelling. Outside telco I've designed a car-selling platform for a Canadian auto group and customer apps for a network-marketing company, and stepped into product management for a CRM dashboard. I care about clear problems, simple flows and measurable outcomes.",
  // Contact links. Empty ones are hidden automatically.
  contact: {
    email: "bimanto.rachman@gmail.com",
    linkedin: "https://www.linkedin.com/in/bimanto-nur-rachman-7794531b4/",
    instagram: "https://www.instagram.com/bimbim.91/",
    whatsapp: "https://wa.me/6287876493650",
    cv: "assets/Bimanto_Nur_Rachman_CV.pdf"
  },
  stats: [
    { value: "8+", label: "Years in product design" },
    { value: "11", label: "Case studies" },
    { value: "+65%", label: "Active users after a revamp" },
    { value: "250+", label: "Design-system components built" }
  ],
  marquee: [
    "XL Axiata", "myXL", "XL SATU", "First Media", "Autozen", "OpenRoad Auto Group", "K-Link",
    "Xlife", "Sidompul", "Fusena", "Madre Kitchen", "JD.ID", "Design Systems", "UX Research", "Figma"
  ],
  // Work history (newest first)
  experience: [
    { role: "Senior Product Designer", company: "PT XL Axiata Tbk", type: "Full-time", period: "Dec 2018 – Present",
      desc: "Manage the company-wide design systems, deliver high-impact features for myXL Prepaid, and led the design team for the XL SATU & First Media task force." },
    { role: "Marketing Designer", company: "JD.ID", type: "Full-time", period: "Aug 2018 – Nov 2018",
      desc: "Created key visuals and landing pages for JD.ID internal and partnership campaigns." },
    { role: "Marketing Designer", company: "PT Codigo Media Metadata", type: "Full-time", period: "May 2016 – Aug 2018",
      desc: "Delivered social media assets for digital marketing and built landing pages and microsites for internal and partner campaigns." },
    { role: "Visual Guideline & Concept Art", company: "MD Animation", type: "Part-time", period: "Feb 2016 – May 2016",
      desc: "Created visual guidelines and concept art for an animation project." },
    { role: "Concept Designer", company: "PT MNC Pictures · MNC Animation Studio", type: "Full-time", period: "Aug 2014 – Jan 2016",
      desc: "Concept design for animation productions." }
  ],
  education: [
    { title: "Bachelor's degree, Visual Communication Design", org: "Institut Teknologi Nasional (ITENAS)", period: "2009 – 2014" }
  ],
  certifications: [
    { title: "UX Design 101 Workshop", org: "Purwadhika Digital Technology School", period: "Sep 2018" },
    { title: "Web Groovin: How to make your website convert more visitors into customers", org: "Web Groovin", period: "Mar 2017" }
  ],
  skills: [
    "UI Design", "Information Architecture", "Atomic Design System", "Desk Research", "Product Requirement Document",
    "Project Management", "Google Analytics", "Agile & Kanban", "Graphic Design", "Illustration", "Iconography", "Digital Marketing"
  ],
  knowledge: [
    "Agile methodologies like Scrum and Kanban",
    "Agile rituals: daily stand-ups, sprint planning, retrospectives",
    "Measuring design performance with Google Analytics and Firebase"
  ],
  tools: ["Figma", "Adobe Creative Cloud", "Notion", "Google Analytics", "Firebase", "Trello", "Jira", "Claude"],
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Advanced" }
  ],
  expertise: [
    { title: "Product & UI/UX Design", desc: "End-to-end flows and interfaces for mobile apps, web and dashboards." },
    { title: "Design Systems", desc: "Atomic, documented Figma libraries that keep many teams consistent." },
    { title: "UX Research", desc: "Interviews, surveys, desk research, usability and A/B testing." },
    { title: "Workshop Facilitation", desc: "Strategy workshops that turn stakeholder input into roadmaps." },
    { title: "Product Management", desc: "PRDs, budget and timeline forecasting, stakeholder alignment." },
    { title: "Data-informed Design", desc: "Event tracking and KPIs — TNPS, MAU, adoption, conversion." }
  ],
  process: [
    { title: "Discover", desc: "Understand the business goal, users and data. Desk research first, interviews when needed." },
    { title: "Define", desc: "Frame the problem as clear objectives and 'how might we' questions." },
    { title: "Design", desc: "Explore options, build flows and UI on top of the design system." },
    { title: "Validate", desc: "Test with users and stakeholders, then pick the direction with evidence." },
    { title: "Ship & Measure", desc: "Hand off to engineering, track the KPIs and iterate." }
  ],
  impact: [
    { value: "+65%", label: "Active users — myXL FUN revamp" },
    { value: "10→70%", label: "Members using online platforms — K-Link" },
    { value: "+30%", label: "Revenue growth from new customers — K-Link" },
    { value: "5.0★", label: "Google rating — Autozen" }
  ]
};

window.CASES = [
  {
    slug: "myxl-fun-revamp",
    title: "Revamp myXL FUN Landing Page",
    tagline: "Turned a plain entertainment page into a promo-driven hub, lifting active users by 65% in one month.",
    company: "XL Axiata · myXL",
    year: "2023",
    role: "Product Designer",
    team: "2 fellow designers, product & commercial team",
    platform: "Mobile app",
    tags: ["Product Design", "UX Research"],
    highlight: "+65% active users",
    cover: "assets/img/fun-cover.jpg",
    overview: "FUN is the entertainment section of myXL, selling game tokens, special app quotas and OTT/streaming subscriptions.",
    problem: [
      "The page looked too plain for an entertainment product.",
      "User engagement on the page was flat.",
      "Promotions had no visibility, so bonus and deal opportunities were missed."
    ],
    objectives: [
      "Create a dedicated space for OTT and streaming products.",
      "Give partners a place to run promotions and bonuses.",
      "Help reach 50% of the VAS (value-added service) revenue target.",
      "Match the visual taste of the target market to drive engagement."
    ],
    contribution: [
      "Ran in-depth interviews and analyzed survey results.",
      "Explored two dark-themed design directions.",
      "Tested both with users and aligned stakeholders on the final option.",
      "Defined the information-architecture changes (search, A–Z sorting, flash sale)."
    ],
    process: ["Interviews & survey", "Two design directions", "User testing", "Stakeholders pick Option B", "Launch, Oct 2023"],
    solution: [
      "Vibrant, entertainment-style visuals on a dark background, so banners stand out.",
      "Search bar in the Games tab for faster content discovery.",
      "A–Z sorting of the game list, so users can browse without searching.",
      "Flash-sale module for the commercial team to push VAS products.",
      "Partner logos on section titles (toggle via CMS) and key visuals in the video section to boost partner sales.",
      "More payment options, including e-wallets and bank transfer."
    ],
    impact: [
      { value: "+65%", label: "Active users, Oct → Nov 2023" },
      { value: "↑", label: "VAS revenue, Oct → Nov 2023" }
    ],
    quote: { text: "Appreciate to Ganda, Harris and Bimbim — because they are trying at their best to accommodate the business needs.", by: "Business stakeholder" },
    takeaway: "Users told us dark themes feel familiar from streaming apps and make key visuals pop, and small IA fixes like search and sorting made a big difference.",
    gallery: [
      { src: "assets/img/fun-cover.jpg", caption: "The new FUN page and why it needed a revamp" },
      { src: "assets/img/fun-3.jpg", caption: "Objectives, interviews and survey" },
      { src: "assets/img/fun-1.jpg", caption: "Old design vs. two new directions, plus testing" },
      { src: "assets/img/fun-2.jpg", caption: "Results and key design changes" }
    ]
  },
  {
    slug: "k-link-customer-apps",
    title: "K-Link Customer Apps & Digital Ecosystem",
    tagline: "Designed customer web and mobile apps from a service blueprint. Online adoption grew from about 10% to 70%.",
    company: "K-Link Indonesia",
    year: "",
    role: "Product Designer",
    team: "Service design consultants, product managers",
    platform: "Web & mobile app",
    tags: ["Product Design", "Service Design"],
    highlight: "10% → 70% online adoption",
    cover: "assets/img/kl-cover.jpg",
    overview: "K-Link is Indonesia's first Sharia-based digital network-marketing company, with 2.4M+ members selling health, beauty and household products online and through stockists.",
    problem: [
      "The online platforms (K-Mart for customers, K-Net for members) needed a better buying experience.",
      "Distributors needed help growing their network.",
      "Customers weren't coming back after their first purchase.",
      "Delivery took too long."
    ],
    objectives: [
      "Make online buying easier and more instant.",
      "Help distributors recruit new members.",
      "Retain customers after purchase.",
      "Cut delivery time."
    ],
    contribution: [
      "Worked with service design consultants on the customer journey map.",
      "Turned the service blueprint into customer-facing app designs.",
      "Prepared the design system for consistency.",
      "Delivered detailed designs for web and mobile."
    ],
    process: ["Stakeholder interviews", "Insights & pain points", "Customer journey map", "Blueprint & 3-phase roadmap", "Design system & UI"],
    solution: [
      "Personalized product recommendations and a smoother checkout.",
      "One-day delivery through nearby stockists or members.",
      "Loyalty points and exclusive perks to keep customers engaged.",
      "Easy access to consultants, health programs, insurance and bill payments.",
      "A 3-phase roadmap: better customer app, then member tools, then a wider health ecosystem."
    ],
    impact: [
      { value: "10% → 70%", label: "Members/resellers using online platforms" },
      { value: "+30%", label: "Overall revenue, driven by new customers" }
    ],
    takeaway: "Starting from a service blueprint meant every screen tied back to a real business process, not just a nicer UI.",
    gallery: [
      { src: "assets/img/kl-1.jpg", caption: "Customer web & mobile app, plus project impact" },
      { src: "assets/img/kl-2.jpg", caption: "Three-phase roadmap" },
      { src: "assets/img/kl-3.jpg", caption: "Stakeholder insights on the buying experience" }
    ]
  },
  {
    slug: "autozen",
    title: "Autozen: Sell Your Car Stress-free",
    tagline: "Designed the customer, inspector and dealer apps for a Canadian car-selling platform that later raised $4.2M.",
    company: "Autozen · OpenRoad Auto Group (Canada)",
    year: "2020–2021",
    role: "UI/UX Designer",
    team: "Product owner, front-end developers",
    platform: "Mobile apps & responsive web",
    tags: ["Product Design"],
    highlight: "5.0★ Google rating",
    cover: "assets/img/az-cover.jpg",
    link: { label: "Visit autozen.com", url: "https://autozen.com/" },
    overview: "Autozen is a car-selling platform from OpenRoad Auto Group. Owners sell their car to Autozen quickly at a fair price, and dealers buy those cars through an auction.",
    problem: [
      "Selling a used car is slow and stressful: multiple listings, calls from strangers, unclear pricing.",
      "Busy sellers want to know the price range and how long a sale will take.",
      "Inspections come with many edge cases, like a wrong address or the owner not being home."
    ],
    objectives: [
      "Customers sell their car fast at a fair price.",
      "Inspectors check each car and set a price range.",
      "Dealers buy cars through an auction.",
      "Admins manage content and performance in a CMS."
    ],
    contribution: [
      "Desk research and competitor analysis.",
      "User flows built on client personas.",
      "Visual exploration and design-system preparation.",
      "Prototyping and collecting feedback from the product owner.",
      "Collaborating with front-end developers on the dealer web."
    ],
    process: ["Competitor analysis", "Personas", "Product flow & roadmap", "User flows", "UI, prototype & handoff"],
    solution: [
      "\"Get Estimate\" on the homepage: an instant price range that pulls new users in.",
      "\"What's next?\" copy that guides users to sign up after seeing their estimate.",
      "Inspection booking with a map, a time picker and live inspector tracking.",
      "Offers with a countdown, plus payment status in the app.",
      "Inspector app for job lists, accepting jobs and navigation.",
      "Dealer auction web with filters, live auctions and a watchlist."
    ],
    impact: [
      { value: "5.0★", label: "Google review rating" },
      { value: "$4.2M", label: "Funding raised by Autozen (Jan 2021)" },
      { value: "3", label: "Products designed: customer, inspector, dealer" }
    ],
    takeaway: "Putting the price estimate first answered the seller's biggest question right away and made sign-up feel worth it.",
    gallery: [
      { src: "assets/img/az-1.jpg", caption: "Get Estimate: customer web" },
      { src: "assets/img/az-4.jpg", caption: "Customer app flow: onboarding to payment" },
      { src: "assets/img/az-2.jpg", caption: "Inspector app" },
      { src: "assets/img/az-3.jpg", caption: "Dealer auction web" },
      { src: "assets/img/az-5.jpg", caption: "Press coverage and customer reviews" }
    ]
  },
  {
    slug: "madre-kitchen",
    title: "Madre Kitchen: Self-serve Ordering for a Home Bakery",
    tagline: "Designed and shipped a zero-cost catalog and ordering site for my wife's home bakery: customers build their own order, pay with QRIS and send it to WhatsApp in one tap.",
    company: "Madre Kitchen · Side project",
    year: "2026",
    role: "Product Designer & Builder (end-to-end)",
    team: "Me, with the owner (my wife) as stakeholder",
    platform: "Responsive web + admin tool",
    tags: ["Product Design", "Side Project"],
    highlight: "Rp0 running cost",
    cover: "assets/img/mk-cover.jpg",
    link: { label: "Visit madre-kitchen.vercel.app", url: "https://madre-kitchen.vercel.app/" },
    overview: "Madre Kitchen is my wife's home bakery in Jatikramat, Bekasi. It sells brownies, cakes and savory dishes by weekly pre-order (PO every Wednesday), mostly through Instagram and WhatsApp.",
    problem: [
      "Orders arrived as free-form chats, so the menu and prices had to be re-sent again and again.",
      "Every order had to be recapped by hand: items, totals, pickup or courier, address.",
      "Payment confirmation and invoices were manual, which piled up on busy PO days.",
      "No budget for paid tools, subscriptions or a payment gateway."
    ],
    objectives: [
      "One link that shows this week's menu, prices and PO schedule.",
      "Let customers build their own order and send it in a ready-to-process format.",
      "Make paying easy with QRIS, without a payment gateway.",
      "Keep running cost at zero and the menu easy to update without code."
    ],
    contribution: [
      "Mapped the PO flow with the owner, from first chat to Wednesday delivery.",
      "Set a bold, sticker-style visual direction based on Madre's own logo and Instagram look.",
      "Designed the customer flow: menu, cart, checkout to WhatsApp, QRIS payment.",
      "Built and shipped the site as plain HTML, CSS and JS on GitHub + Vercel.",
      "Designed an admin invoice tool and analytics-ready event tracking for the order funnel."
    ],
    process: ["Map the PO flow", "Brand-led visual direction", "Menu & cart UX", "WhatsApp + QRIS checkout", "Admin invoice tool", "Ship on GitHub + Vercel"],
    solution: [
      "Weekly PO menu with category filters (Cup Series, Box & Loyang, Savory) and size variants with their own price.",
      "A cart that remembers items and asks only what matters: name, pickup or courier, address and notes.",
      "One tap sends a pre-formatted WhatsApp message with items, total, order code, delivery method and payment status.",
      "Pickup orders can pay right away: the site turns the shop's static QRIS into a QR with the exact amount locked in.",
      "Courier orders pay later: the admin confirms shipping cost, then sends an invoice with QRIS.",
      "Admin invoice tool: paste the WhatsApp order, it reads the items, adds shipping, discount or down payment, and exports PNG or PDF.",
      "All menu content lives in one data file, so prices and items can be edited from GitHub's web editor."
    ],
    impact: [
      { value: "Rp0", label: "Monthly running cost (GitHub + Vercel free tier)" },
      { value: "1 tap", label: "From cart to a ready-to-process WhatsApp order" },
      { value: "3 steps", label: "Pick menu → send via WhatsApp → wait for Wednesday" },
      { value: "13", label: "Menu items managed from one data file" }
    ],
    takeaway: "For a small business, the best flow is the one customers already use. WhatsApp stayed the channel; the site just removes the back-and-forth around it.",
    gallery: [
      { src: "assets/img/mk-cover.jpg", caption: "Madre Kitchen website on desktop" },
      { src: "assets/img/mk-phone.jpg", caption: "Mobile-first: most customers order from their phone" },
      { src: "assets/img/mk-flow.jpg", caption: "Order flow: cart, checkout details and QRIS with the amount locked in (QR blurred)" },
      { src: "assets/img/mk-desktop.jpg", caption: "Hero and weekly PO menu with category filters" },
      { src: "assets/img/mk-invoice.jpg", caption: "Admin invoice tool: paste a WhatsApp order, get an invoice (payment details blurred)" },
      { src: "assets/img/mk-sections.jpg", caption: "Why Madre, how to order, and Instagram sections" }
    ]
  },
  {
    slug: "design-system-zero-to-one",
    title: "Design System: Zero to One",
    tagline: "Built and led the XL Axiata and myXL design systems from scratch, with 250+ components across app and web.",
    company: "XL Axiata",
    year: "2021 – present",
    role: "Design System Lead",
    team: "XL Axiata design team",
    platform: "Desktop & mobile",
    tags: ["Design System"],
    highlight: "250+ components",
    cover: "assets/img/ds-cover.jpg",
    overview: "XL Axiata has many digital touchpoints. I built its design libraries from zero and now oversee them.",
    problem: [
      "The team was moving from Sketch to Figma with no shared library.",
      "Inconsistent components slowed designers down across many projects.",
      "Mass updates (icons, layouts, variants) took a lot of manual work."
    ],
    objectives: [
      "One source of truth for every XL touchpoint.",
      "Faster, more consistent design delivery.",
      "Easy maintenance as the system grows."
    ],
    contribution: [
      "Built the XL Axiata design system (2021), my first design-library project.",
      "Led the myXL design-system migration from Sketch to Figma (2022).",
      "Set atomic design as the team's framework.",
      "Maintain, document and add components, and help designers fix visual issues."
    ],
    process: ["2021: XL Axiata library", "2022: myXL migration", "Atomic framework", "Master components", "Ongoing docs & maintenance"],
    solution: [
      "Two tiers: myXL Design System (myXL only) and XL Axiata Design System (all other touchpoints).",
      "Atomic design (atoms → pages) to spot issues quickly.",
      "Any component with 5+ variants is built from a master component, so one edit updates them all.",
      "Auto-layout on every level, plus spacing components and templates.",
      "Figma plugins to manage variants efficiently."
    ],
    impact: [
      { value: "200+", label: "Components in myXL Design System" },
      { value: "54+", label: "Components in XL Axiata Design System" },
      { value: "4+", label: "Projects using it (Comet, RMS, Super Charge, Zeus)" }
    ],
    quote: { text: "The design is attractive, consistent and the design system is quite well-documented.", by: "Business stakeholder" },
    takeaway: "Investing in master components early saved hours on every mass change later.",
    gallery: [
      { src: "assets/img/ds-cover.jpg", caption: "Design system across all XL touchpoints" },
      { src: "assets/img/ds-1.jpg", caption: "History of the library, 2021–2022" },
      { src: "assets/img/ds-2.jpg", caption: "Two systems, many projects" },
      { src: "assets/img/ds-3.jpg", caption: "myXL & XL Axiata libraries in Figma" }
    ]
  },
  {
    slug: "xlife-hybrid-assessment",
    title: "Hybrid Assessment for the New Xlife",
    tagline: "Designed a work-status and health check-in so HR could support four types of employees during COVID-19.",
    company: "XL Axiata · Xlife (internal HR app)",
    year: "COVID-19 period",
    role: "Product Designer",
    team: "Human Capital, HR, research team",
    platform: "Mobile app",
    tags: ["Product Design", "UX Research"],
    highlight: "5 tailored journeys",
    cover: "assets/img/xl-cover.jpg",
    overview: "Xlife is XL Axiata's employee app for admin, salary info and leave. During the pandemic it needed a way to track where and how employees were working.",
    problem: [
      "Remote and hybrid work removed the usual touchpoints between HR and employees.",
      "HR couldn't see employees' work location or health condition.",
      "Leaders lacked visibility into their team's status."
    ],
    objectives: [
      "Track where employees work when they're not in the office.",
      "Encourage employees to keep their status up to date.",
      "Make it easy to report COVID-19 sickness to Human Capital.",
      "Let leaders see their team's current condition."
    ],
    contribution: [
      "Framed the problem as 'how might we' questions.",
      "Ran online interviews and affinity mapping with the research team.",
      "Defined four employee segments.",
      "Designed the journeys and final flows."
    ],
    process: ["Problem framing", "Online interviews", "Affinity mapping", "4 employee segments", "Journeys & final flows"],
    solution: [
      "Built inside the existing Xlife app, since HR data showed every employee already had it installed.",
      "Separate journeys for WFH, WFO, mobile (sales and business trips), regional office and on-leave employees."
    ],
    impact: [
      { value: "4", label: "Employee segments defined" },
      { value: "5", label: "Tailored check-in journeys" },
      { value: "0", label: "New apps to install" }
    ],
    takeaway: "Meeting users where they already are (an app they already had) removed the biggest adoption barrier.",
    gallery: [
      { src: "assets/img/xl-cover.jpg", caption: "Final flows for each employee type" },
      { src: "assets/img/xl-1.jpg", caption: "User journeys per segment" }
    ]
  },
  {
    slug: "myxl-prepaid",
    title: "myXL Prepaid: Self-care App at Scale",
    tagline: "Product designer for XL's main self-care app, measured by TNPS, MAU, adoption and conversion.",
    company: "XL Axiata · myXL",
    year: "",
    role: "Product Designer",
    team: "Business analysts, product & engineering",
    platform: "Mobile app",
    tags: ["Product Design"],
    highlight: "4 KPIs owned",
    cover: "assets/img/mp-cover.jpg",
    overview: "myXL lets XL Prepaid, Prioritas, XL Home and XL SATU users check credit, buy quota packages, share balance, earn rewards, set spend limits and monitor family plans.",
    problem: [
      "Offers and prices change constantly.",
      "Every design change has to work for many different customer profiles.",
      "Changes must keep the whole app consistent."
    ],
    objectives: [
      "Raise TNPS (satisfaction after a transaction).",
      "Grow MAU (monthly active users).",
      "Improve adoption of new features.",
      "Increase conversion on key features."
    ],
    contribution: [
      "Delivered and maintained design artifacts.",
      "Managed stakeholders across business and product.",
      "Monitored design performance through event tracking.",
      "Ran usability tests and A/B tests.",
      "Co-wrote product requirements with business analysts."
    ],
    solution: [
      "Introduced discussion guidelines that standardize requirement documents.",
      "The guidelines surface use cases early in stakeholder discussions."
    ],
    impact: [
      { value: "4", label: "KPIs tracked: TNPS, MAU, adoption, conversion" },
      { value: "4", label: "Customer segments served" }
    ],
    takeaway: "Good requirements are a design tool: catching use cases early prevents rework later.",
    gallery: [
      { src: "assets/img/mp-cover.jpg", caption: "myXL: one app for all XL services" }
    ]
  },
  {
    slug: "sidompul-strategic-workshop",
    title: "Sidompul Strategic Workshop: 2023 Roadmap",
    tagline: "Facilitated a strategy workshop and used the Hook Canvas to make Sidompul a daily habit for retail outlets.",
    company: "XL Axiata · Sidompul",
    year: "2022",
    role: "Workshop Facilitator & Product Designer",
    team: "Digital Touchpoint team, research team",
    platform: "Mobile app",
    tags: ["Workshop", "Strategy"],
    highlight: "2023 roadmap",
    cover: "assets/img/sd-cover.jpg",
    overview: "Sidompul is the app retail outlets (ROs) use to sell XL Axiata products to customers.",
    problem: [
      "Getting products to customers through Sidompul wasn't smooth.",
      "ROs weren't using the app enough.",
      "ROs didn't fully understand how to use it."
    ],
    objectives: [
      "Smooth out the product journey.",
      "Make the app friendly enough that ROs enjoy using it.",
      "Give ROs tools and designs that make Sidompul easy to learn."
    ],
    contribution: [
      "Co-facilitated the strategy workshop.",
      "Owned the 'ROs don't use the app enough' problem.",
      "Built a Hook Canvas to design for habit.",
      "Turned it into testable hypotheses with test cards."
    ],
    process: ["Stakeholder & RO interviews", "Workshop", "Hook Canvas", "Test-card hypotheses", "2023 roadmap"],
    impact: [
      { value: "2023", label: "Roadmap set for Sidompul" },
      { value: "3", label: "Core problems tackled" }
    ],
    takeaway: "Designing for habit, not just usability, changed what we prioritized. Detailed results are confidential.",
    gallery: [
      { src: "assets/img/sd-cover.jpg", caption: "Workshop with stakeholders" },
      { src: "assets/img/sd-1.jpg", caption: "Hook Canvas and test cards" }
    ]
  },
  {
    slug: "desk-research-workflow",
    title: "Faster Decisions with Desk Research",
    tagline: "Introduced a desk-research framework so a small research team could answer urgent business questions faster.",
    company: "XL Axiata",
    year: "2021",
    role: "Product Designer, initiative lead",
    team: "Design team, user research team",
    platform: "Process",
    tags: ["UX Research", "Process"],
    highlight: "Adopted team-wide",
    cover: "assets/img/dr-cover.jpg",
    overview: "An initiative to speed up how the design and user research teams answer business questions.",
    problem: [
      "Business owners needed fast answers on falling conversion, high bounce rates, dropping MAU and low adoption.",
      "The research team was small, and interviews or surveys took too long."
    ],
    objectives: [
      "Gather the right data faster under tight timelines.",
      "Give design and research teams one shared framework.",
      "Keep decisions backed by data."
    ],
    contribution: [
      "Proposed desk (secondary) research as the first step.",
      "Explained research stages: problem-solution fit and product-market fit.",
      "Mapped internal and external data sources.",
      "Presented to the design lead, head of design and research team."
    ],
    process: ["Spot the bottleneck", "Set goals for both teams", "Propose desk research", "Present & align", "Adopt as daily workflow"],
    impact: [
      { value: "2", label: "Teams aligned on one framework" },
      { value: "✓", label: "Approved by design lead & head of design" }
    ],
    takeaway: "A lot of the answers already exist in data around you. Collecting it first saves primary research for questions that truly need it.",
    gallery: [
      { src: "assets/img/dr-cover.jpg", caption: "Research workflow and methods" },
      { src: "assets/img/dr-1.jpg", caption: "Desk research framework" }
    ]
  },
  {
    slug: "fusena-crm-dashboard",
    title: "Fusena CRM Dashboard",
    tagline: "My first project as Product Manager: shaped a CRM for client campaigns and sales follow-ups, from PRD to budget.",
    company: "Fusena",
    year: "",
    role: "Product Manager",
    team: "Development team, stakeholders, clients",
    platform: "Web dashboard + CMS",
    tags: ["Product Management"],
    highlight: "PM debut",
    cover: "assets/img/fu-cover.jpg",
    overview: "A control center for tracking client campaigns and keeping sales follow-ups on track.",
    problem: [
      "The team needed one place to track client campaign follow-ups.",
      "Scope grew: supervisors also needed to oversee sales workflows."
    ],
    objectives: [
      "Track campaigns and follow-ups in one dashboard.",
      "Support supervisors managing their sales teams.",
      "Make campaigns and roles easy to manage."
    ],
    contribution: [
      "Forecast budget and timeline during development.",
      "Wrote the Product Requirement Document (PRD).",
      "Created flowcharts for each user type.",
      "Aligned the dev team, stakeholders and clients."
    ],
    solution: [
      "Features tailored to each level of the user hierarchy.",
      "Payload CMS for managing campaigns and role assignment.",
      "Dashboard design for campaign tracking."
    ],
    impact: [
      { value: "PRD", label: "Single source of truth for the dev team" },
      { value: "Multi-role", label: "Hierarchy from sales to supervisors" }
    ],
    takeaway: "Moving into PM showed me how budget and scope shape design decisions.",
    gallery: [
      { src: "assets/img/fu-cover.jpg", caption: "Flowcharts, dashboard and CMS" },
      { src: "assets/img/fu-2.jpg", caption: "Timeline forecast and flowcharts" },
      { src: "assets/img/fu-1.jpg", caption: "Login screen" }
    ]
  },
  {
    slug: "store-xl-microsite",
    title: "store.xl.co.id: SIM & eSIM Microsite",
    tagline: "Designed a fast-track microsite where new customers buy a prepaid SIM or eSIM, consistent with the myXL experience.",
    company: "XL Axiata",
    year: "",
    role: "Product Designer",
    team: "Product & engineering",
    platform: "Web microsite",
    tags: ["Product Design"],
    highlight: "Shipped on a tight timeline",
    cover: "assets/img/sx-cover.jpg",
    overview: "store.xl.co.id lets new customers buy an XL prepaid SIM card or an eSIM online.",
    problem: [
      "A tight schedule to launch a channel for acquiring new customers."
    ],
    objectives: [
      "Make buying a SIM or eSIM simple for new customers.",
      "Keep the journey consistent with the myXL app."
    ],
    contribution: [
      "Designed the end-to-end new-customer journey."
    ],
    solution: [
      "A seamless purchase flow that mirrors the familiar myXL experience."
    ],
    takeaway: "Promos that attract new customers also attract fraud, so security has to be part of the journey from day one.",
    gallery: [
      { src: "assets/img/sx-cover.jpg", caption: "New-customer purchase journey" }
    ]
  }
];
