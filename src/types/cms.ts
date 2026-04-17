export type EventType = "upcoming" | "past";

export type Event = {
  id: string;
  title: string;
  description: string;
  images: string[];
  image?: string;
  category: string;
  date: string;
  location?: string;
  type: EventType;
  isActive: boolean;
};

export type Blog = {
  id: string;
  title: string;
  shortDescription: string;
  content: string;
  image: string;
  createdAt: string;
  isActive: boolean;
};

export type GalleryImage = {
  id: string;
  image: string;
  isActive: boolean;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  isActive: boolean;
  fullBio?: string;
  email?: string;
  linkedin?: string;
  twitter?: string;
  expertise?: string[];
  education?: string;
  location?: string;
};

export type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tag: string;
  link: string;
};

export type FocusArea = {
  id: string;
  title: string;
  description: string;
  icon: "book" | "health" | "megaphone";
};

export type ImpactStat = {
  id: string;
  label: string;
  value: string;
  icon: "heart" | "users" | "chart" | "sparkles";
};

export type HomepageContent = {
  heroHeading: string;
  sliderImages: HeroSlide[];
  heroEventIds: string[];
  aboutHeading: string;
  aboutContent: string;
  aboutImage: string;
  upcomingEventIds: string[];
  blogPreviewIds: string[];
  galleryPreviewIds: string[];
  focusAreas: FocusArea[];
  impactStats: ImpactStat[];
};

export type AboutContent = {
  title: string;
  intro: string;
  story: string;
  mission: string;
  vision: string;
  image: string;
};

export type WorkItem = {
  id: string;
  title: string;
  description: string;
  image: string;
  isActive: boolean;
};

export type WorkCategory = {
  id: string;
  title: string;
  description: string;
  isActive: boolean;
  items: WorkItem[];
};

export type MediaItem = {
  id: string;
  title: string;
  content: string;
  image: string;
  source: string;
  date: string;
  link: string;
  isActive: boolean;
};

export type ContactContent = {
  address: string;
  phone: string;
  email: string;
  officeHours: string;
  bankName: string;
  accountName: string;
  accountNumber: string;
  ifsc: string;
  branch: string;
  mapIframe: string;
};

export type ContactSubmission = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  reason: string;
  message: string;
  createdAt: string;
};

export type CmsStore = {
  events: Event[];
  blogs: Blog[];
  gallery: GalleryImage[];
  team: TeamMember[];
  homepage: HomepageContent;
  about: AboutContent;
  work: WorkCategory[];
  media: MediaItem[];
  contact: ContactContent;
  contactSubmissions: ContactSubmission[];
};
