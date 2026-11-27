import {
  BookOpen,
  ClipboardCheck,
  FlaskConical,
  GitCompareArrows,
  LayoutDashboard,
  ListChecks,
  MapPin,
  MessageSquare,
  Search,
  type LucideIcon,
} from "lucide-react";

export type ModuleLink = {
  to:
    | "/dashboard"
    | "/search"
    | "/standards"
    | "/testing"
    | "/certification"
    | "/checklist"
    | "/labs"
    | "/compare"
    | "/feedback";
  label: string;
  short: string;
  description: string;
  icon: LucideIcon;
};

export const MODULES: ModuleLink[] = [
  { to: "/dashboard", label: "Dashboard", short: "Dashboard", description: "Your overview, history and saved standards.", icon: LayoutDashboard },
  { to: "/search", label: "Product Search", short: "Search", description: "Find a product and its applicable standard.", icon: Search },
  { to: "/standards", label: "Explore BIS Standards", short: "Standards", description: "Browse standards by IS number, title or category.", icon: BookOpen },
  { to: "/testing", label: "Testing Requirements", short: "Testing", description: "Understand tests in simple language.", icon: FlaskConical },
  { to: "/certification", label: "Certification Assistant", short: "Certification", description: "Step-by-step certification guidance.", icon: ClipboardCheck },
  { to: "/checklist", label: "Document Checklist", short: "Checklist", description: "Track the documents you have ready.", icon: ListChecks },
  { to: "/labs", label: "Find Testing Laboratories", short: "Labs", description: "Search laboratories by category or location.", icon: MapPin },
  { to: "/compare", label: "Product Comparison", short: "Compare", description: "Compare two products side by side.", icon: GitCompareArrows },
  { to: "/feedback", label: "Feedback", short: "Feedback", description: "Tell us how to improve BISConnect.", icon: MessageSquare },
];
