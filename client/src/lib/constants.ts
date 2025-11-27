import { 
  LayoutDashboard, 
  Users, 
  Zap, 
  GraduationCap, 
  Calendar, 
  CreditCard, 
  FileText, 
  Handshake, 
  Mail,
  Rocket,
  Target,
  TrendingUp
} from "lucide-react";
import summitImg from "@assets/generated_images/kerala_startup_summit_2025.png";
import campusImg from "@assets/generated_images/campus_workshop_scene.png";
import investorImg from "@assets/generated_images/investor_pitch_event.png";

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Startup Support", href: "/startup-support" },
  { name: "Campus", href: "/campus" },
  { name: "Events", href: "/events" },
  { name: "Membership", href: "/membership" },
  { name: "Resources", href: "/resources" },
  { name: "Partners", href: "/partners" },
  { name: "Contact", href: "/contact" },
];

export const IMPACT_METRICS = [
  { label: "Startups Supported", value: 500, suffix: "+" },
  { label: "Founders Mentored", value: 1200, suffix: "+" },
  { label: "Investment Facilitated", value: 25, suffix: "Cr+" },
  { label: "Campus Chapters", value: 50, suffix: "+" },
];

export const SIGNATURE_PROGRAMS = [
  {
    title: "Startup Boot Camp",
    description: "Intensive 3-day residential program for early-stage founders to validate ideas and build prototypes.",
    icon: Rocket,
    color: "bg-blue-500",
  },
  {
    title: "Founder Conclaves",
    description: "Exclusive gatherings of Kerala's top entrepreneurs, policymakers, and investors.",
    icon: Users,
    color: "bg-purple-500",
  },
  {
    title: "KEF Accelerator",
    description: "6-month cohort-based program providing mentorship, office space, and seed funding access.",
    icon: Zap,
    color: "bg-teal-500",
  },
  {
    title: "Advisory Clinics",
    description: "One-on-one sessions with legal, financial, and technical experts for specific problem solving.",
    icon: Target,
    color: "bg-orange-500",
  },
  {
    title: "Campus Labs",
    description: "Student entrepreneurship cells in engineering and arts colleges across the state.",
    icon: GraduationCap,
    color: "bg-pink-500",
  },
  {
    title: "Founder Circles",
    description: "Peer-to-peer support groups for founders at similar stages of growth.",
    icon: Handshake,
    color: "bg-indigo-500",
  },
];

export const UPCOMING_EVENTS = [
  {
    id: 1,
    title: "Kerala Startup Summit 2025",
    date: "May 15, 2025",
    location: "Kochi Marriott, Edappally",
    category: "Flagship",
    image: summitImg
  },
  {
    id: 2,
    title: "Campus Preneur Workshop",
    date: "June 10, 2025",
    location: "CET Trivandrum",
    category: "Campus",
    image: campusImg
  },
  {
    id: 3,
    title: "Investor Pitch Night",
    date: "June 25, 2025",
    location: "Technopark, Trivandrum",
    category: "Network",
    image: investorImg
  }
];

export const PARTNERS = [
  "Kerala Startup Mission",
  "TiE Kerala",
  "GTech",
  "Maker Village",
  "KSUM",
  "Digital University Kerala",
  "CII",
  "NASSCOM"
];
