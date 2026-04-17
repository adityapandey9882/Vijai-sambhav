import type { CmsStore } from "@/types/cms";

export const CMS_STORAGE_KEYS = {
  events: "cms-events",
  blogs: "cms-blogs",
  gallery: "cms-gallery",
  team: "cms-team",
  homepage: "cms-homepage",
  about: "cms-about",
  work: "cms-work",
  media: "cms-media",
  contact: "cms-contact",
  contactSubmissions: "cms-contact-submissions",
} as const;

export const defaultCmsData: CmsStore = {
  events: [
    {
      id: "event-education-drive",
      title: "Project Vidyalaya: Rural Education Drive",
      description:
        "Study kits, digital learning sessions, and parent orientation for government school students in Bengaluru.",
      images: ["/education1.jpg", "/education.jpg", "/hero1.jpg"],
      category: "Education",
      date: "2026-04-24",
      type: "upcoming",
      isActive: true,
    },
    {
      id: "event-health-camp",
      title: "Swasthya Rakshak Free Medical Camp",
      description:
        "Eye screening, dental support, and wellness consultations for underserved families in Whitefield.",
      images: ["/health1.jpg", "/health.jpg", "/about2.jpg"],
      category: "Healthcare",
      date: "2026-05-10",
      type: "upcoming",
      isActive: true,
    },
    {
      id: "event-green-future",
      title: "Green Future Plantation Week",
      description:
        "Volunteer-led plantation drive focused on native species and long-term community care.",
      images: ["/social.jpg", "/gallery4.jpg", "/gallery5.jpg"],
      category: "Environment",
      date: "2025-11-15",
      type: "past",
      isActive: true,
    },
    {
      id: "event-women-workshop",
      title: "Women Empowerment Workshop Series",
      description:
        "Skill-building, financial awareness, and peer support sessions for local women leaders.",
      images: ["/about1.jpg", "/about3.jpg", "/gallery2.jpg"],
      category: "Community",
      date: "2025-09-08",
      type: "past",
      isActive: true,
    },
  ],
  blogs: [
    {
      id: "blog-digital-literacy",
      title: "Why Digital Literacy Is a New Basic Right",
      shortDescription:
        "Digital exclusion now blocks access to education, healthcare, and opportunity for entire communities.",
      content:
        "Digital literacy is no longer optional. Families depend on online systems for school access, healthcare guidance, identity services, and employment. Our field teams continue to see how small digital skills unlock real independence for women, children, and local entrepreneurs.",
      image:
        "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2670&auto=format&fit=crop",
      createdAt: "2026-03-12",
      isActive: true,
    },
    {
      id: "blog-health-crisis",
      title: "The Silent Health Crisis in Urban Settlements",
      shortDescription:
        "Preventable illness is still widespread where access, trust, and early screening are missing.",
      content:
        "Community-first healthcare outreach is effective because it lowers the barriers to care. Screening camps, referrals, and trusted local coordinators can identify risk early and connect families to treatment that would otherwise stay out of reach.",
      image:
        "https://images.unsplash.com/photo-1542884748-2b87b36c6b90?q=80&w=2670&auto=format&fit=crop",
      createdAt: "2026-02-18",
      isActive: true,
    },
    {
      id: "blog-trees",
      title: "How a Small Volunteer Idea Planted 10,000 Trees",
      shortDescription:
        "A simple community challenge became a scalable environmental program with local ownership.",
      content:
        "The campaign worked because local groups co-owned the plan. Volunteers planted the saplings, but village committees handled maintenance, irrigation schedules, and progress tracking. That shift from event to stewardship changed the outcome.",
      image:
        "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2574&auto=format&fit=crop",
      createdAt: "2026-01-08",
      isActive: true,
    },
  ],
  gallery: [
    { id: "gallery-1", image: "/gallery1.jpg", isActive: true },
    { id: "gallery-2", image: "/gallery2.jpg", isActive: true },
    { id: "gallery-3", image: "/gallery3.jpg", isActive: true },
    { id: "gallery-4", image: "/gallery4.jpg", isActive: true },
    { id: "gallery-5", image: "/gallery5.jpg", isActive: true },
    { id: "gallery-6", image: "/gallery6.jpg", isActive: true },
  ],
  team: [
    {
      id: "team-sonal",
      name: "Sonal Kirty",
      role: "Legal Advisor",
      bio: "Intellectual property professional and community educator who supports governance, compliance, and outreach initiatives.",
      image: "/sonalkrity.png",
      isActive: true,
      fullBio:
        "Sonal Kirty guides the foundation on governance, policy, and responsible outreach practices.\n\nShe works closely with program leads to make sure community work stays compliant, ethical, and easy to scale.",
      email: "sonal@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Governance", "Compliance", "Legal Advisory"],
      education: "LLB, Intellectual Property Law",
      location: "Bengaluru, Karnataka",
    },
    {
      id: "team-harsh",
      name: "Harsh Bhagat",
      role: "Financial Advisor",
      bio: "Chartered accountant advising sustainable operations, compliance, and responsible financial planning for impact programs.",
      image: "/harshbhagat.png",
      isActive: true,
      fullBio:
        "Harsh Bhagat helps the team keep budgets transparent and field operations financially sustainable.\n\nHe brings structured planning to donor reporting, compliance, and long-term resource management.",
      email: "harsh@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Finance", "Budget Planning", "Compliance"],
      education: "Chartered Accountant",
      location: "Mumbai, Maharashtra",
    },
    {
      id: "team-vijay",
      name: "Vijay Shankar Gupta",
      role: "Wellness Expert",
      bio: "Alternative therapy practitioner and long-time social volunteer supporting field wellness and awareness programs.",
      image: "/VijayShankar.png",
      isActive: true,
      fullBio:
        "Vijay Shankar Gupta supports outreach initiatives focused on preventive care, wellness education, and early awareness.\n\nHis experience helps the foundation design field programs that are practical, approachable, and community-friendly.",
      email: "vijay@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Wellness", "Alternative Therapy", "Awareness Programs"],
      education: "Wellness Practitioner Certification",
      location: "New Delhi, India",
    },
    {
      id: "team-anand",
      name: "Anand Sharma",
      role: "Program Coordinator",
      bio: "Community program planner who keeps outreach campaigns organized, visible, and easy to deliver at scale.",
      image: "/chairman.png",
      isActive: true,
      fullBio:
        "Anand Sharma coordinates people, schedules, and program logistics so community campaigns run smoothly.\n\nHe focuses on planning details that make field outreach reliable and easy for volunteers to execute.",
      email: "anand@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Program Design", "Volunteer Coordination", "Execution"],
      education: "MBA, Operations Management",
      location: "Pune, Maharashtra",
    },
    {
      id: "team-raghav",
      name: "Raghav Menon",
      role: "Field Operations Lead",
      bio: "Operations specialist focused on volunteer coordination, on-ground logistics, and smooth event delivery.",
      image: "/adviser.png",
      isActive: true,
      fullBio:
        "Raghav Menon handles logistics and on-ground execution across camps, drives, and community visits.\n\nHe keeps volunteer teams aligned so programs can reach more people without losing quality or speed.",
      email: "raghav@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Operations", "Logistics", "Volunteer Leadership"],
      education: "PG Diploma in Public Administration",
      location: "Hyderabad, Telangana",
    },
    {
      id: "team-priya",
      name: "Priya Nair",
      role: "Education Outreach Manager",
      bio: "Works with schools and local partners to expand learning access, mentoring, and student support programs.",
      image: "/sonalkrity.png",
      isActive: true,
      fullBio:
        "Priya Nair builds school partnerships and learning support programs that widen access for children and families.\n\nHer work focuses on mentoring, study support, and practical outreach that helps students stay engaged.",
      email: "priya@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Education", "Mentoring", "Outreach"],
      education: "M.Ed. Education Leadership",
      location: "Kochi, Kerala",
    },
    {
      id: "team-rahul",
      name: "Rahul Verma",
      role: "Volunteer Engagement Lead",
      bio: "Builds volunteer pipelines, keeps teams engaged, and helps field programs reach the right communities.",
      image: "/harshBhagat.png",
      isActive: true,
      fullBio:
        "Rahul Verma focuses on volunteer engagement, onboarding, and team retention across the foundation's programs.\n\nHe helps connect motivated people with the right opportunities so events and campaigns have consistent local support.",
      email: "rahul@vijaisambhav.org",
      linkedin: "https://www.linkedin.com",
      twitter: "https://x.com",
      expertise: ["Volunteer Management", "Community Building", "Engagement"],
      education: "BA, Social Development",
      location: "Jaipur, Rajasthan",
    },
  ],
  homepage: {
    heroHeading: "Building dignity, opportunity, and care for every community we serve.",
    sliderImages: [
      {
        id: "slide-education",
        title: "Education for Every Child",
        subtitle: "Empowering the next generation with access to quality learning and mentorship.",
        image: "/hero1.jpg",
        tag: "Education & Literacy",
        link: "/about",
      },
      {
        id: "slide-healthcare",
        title: "Healthcare That Reaches People",
        subtitle: "Taking screenings, guidance, and early care where it is needed most.",
        image: "/health.jpg",
        tag: "Medical Outreach",
        link: "/events",
      },
      {
        id: "slide-community",
        title: "Communities That Lead Change",
        subtitle: "Partnering with local leaders so programs stay effective long after the event ends.",
        image: "/social.jpg",
        tag: "Community Action",
        link: "/our-work",
      },
    ],
    heroEventIds: ["event-education-drive", "event-health-camp", "event-green-future"],
    aboutHeading: "Empowering under-resourced communities through education, healthcare, and collective action.",
    aboutContent:
      "Vijai Sambhav Foundation works at the intersection of compassion and practical support. We build programs that improve access to learning, preventive healthcare, and local leadership opportunities.",
    aboutImage: "/about3.jpg",
    upcomingEventIds: ["event-education-drive", "event-health-camp"],
    blogPreviewIds: ["blog-digital-literacy", "blog-health-crisis", "blog-trees"],
    galleryPreviewIds: ["gallery-1", "gallery-2", "gallery-3", "gallery-4"],
    focusAreas: [
      {
        id: "focus-education",
        title: "Education Support",
        description: "School kits, digital literacy, mentoring, and scholarship pathways for children and families.",
        icon: "book",
      },
      {
        id: "focus-healthcare",
        title: "Healthcare Access",
        description: "Health camps, screenings, and awareness initiatives designed for early intervention.",
        icon: "health",
      },
      {
        id: "focus-awareness",
        title: "Social Awareness",
        description: "Programs that build participation, confidence, and stronger local problem-solving.",
        icon: "megaphone",
      },
    ],
    impactStats: [
      { id: "impact-lives", label: "Lives Impacted", value: "25k+", icon: "heart" },
      { id: "impact-events", label: "Events Led", value: "120+", icon: "sparkles" },
      { id: "impact-volunteers", label: "Active Volunteers", value: "500+", icon: "users" },
      { id: "impact-growth", label: "Programs Scaled", value: "45+", icon: "chart" },
    ],
  },
  about: {
    title: "Our story is rooted in practical support, long-term trust, and measurable community impact.",
    intro:
      "Vijai Sambhav Foundation is a nonprofit committed to expanding opportunity across education, healthcare, and social development.",
    story:
      "We work closely with families, local institutions, volunteers, and professionals to design programs that are responsive, respectful, and sustainable. Our aim is not short-lived visibility but durable outcomes.",
    mission:
      "To deliver grounded, high-impact programs that improve access to education, healthcare, and self-advocacy.",
    vision:
      "A future where underserved communities have the resources, confidence, and partnerships needed to thrive.",
    image: "/about1.jpg",
  },
  work: [
    {
      id: "work-education",
      title: "Education Support",
      description: "Programs that improve learning access, school readiness, and digital inclusion.",
      isActive: true,
      items: [
        {
          id: "work-education-kits",
          title: "School Kit Distribution",
          description: "Books, uniforms, and supplies for government school students.",
          image: "/education.jpg",
          isActive: true,
        },
        {
          id: "work-education-digital",
          title: "Digital Literacy Labs",
          description: "Hands-on workshops helping students and parents use essential digital tools.",
          image: "/hero1.jpg",
          isActive: true,
        },
      ],
    },
    {
      id: "work-healthcare",
      title: "Healthcare Initiatives",
      description: "Field-based care models focused on prevention, screening, and referral support.",
      isActive: true,
      items: [
        {
          id: "work-health-medical",
          title: "Community Health Camps",
          description: "Free medical screening and awareness sessions in underserved neighborhoods.",
          image: "/health.jpg",
          isActive: true,
        },
        {
          id: "work-health-maternal",
          title: "Maternal Wellness Outreach",
          description: "Education, referrals, and support for mothers and caregivers.",
          image: "/health1.jpg",
          isActive: true,
        },
      ],
    },
  ],
  media: [
    {
      id: "media-1",
      title: "Project Vidyalaya Reaches New Schools",
      content: "Coverage of the foundation's education expansion and the volunteers driving it.",
      image: "/education1.jpg",
      source: "The Times of India",
      date: "2026-03-15",
      link: "#",
      isActive: true,
    },
    {
      id: "media-2",
      title: "How Community Health Camps Are Changing Access",
      content: "A closer look at mobile medical support in underserved urban communities.",
      image: "/health1.jpg",
      source: "Delhi News Express",
      date: "2026-02-28",
      link: "#",
      isActive: true,
    },
  ],
  contact: {
    address: "Panathur, Kadubeesanahalli, Bangalore - 560103",
    phone: "+91 93433 81681",
    email: "vijaisambhavfoundation@gmail.com",
    officeHours: "Mon-Sat: 10:00 AM - 6:00 PM",
    bankName: "State Bank of India",
    accountName: "Vijai Sambhav Foundation",
    accountNumber: "12345678901",
    ifsc: "SBIN0001234",
    branch: "Marathahalli Branch",
    mapIframe:
      "https://www.google.com/maps?q=Panathur%2C%20Bangalore&z=14&output=embed",
  },
  contactSubmissions: [],
};

export const cmsDefaultsByKey = {
  [CMS_STORAGE_KEYS.events]: defaultCmsData.events,
  [CMS_STORAGE_KEYS.blogs]: defaultCmsData.blogs,
  [CMS_STORAGE_KEYS.gallery]: defaultCmsData.gallery,
  [CMS_STORAGE_KEYS.team]: defaultCmsData.team,
  [CMS_STORAGE_KEYS.homepage]: defaultCmsData.homepage,
  [CMS_STORAGE_KEYS.about]: defaultCmsData.about,
  [CMS_STORAGE_KEYS.work]: defaultCmsData.work,
  [CMS_STORAGE_KEYS.media]: defaultCmsData.media,
  [CMS_STORAGE_KEYS.contact]: defaultCmsData.contact,
  [CMS_STORAGE_KEYS.contactSubmissions]: defaultCmsData.contactSubmissions,
} as const;
