import {
  Apple,
  Building2,
  Car,
  Cpu,
  Fan,
  HardHat,
  House,
  Package,
  ToyBrick,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  electrical: Fan,
  electronics: Cpu,
  food: Apple,
  construction: Building2,
  toys: ToyBrick,
  automotive: Car,
  household: House,
  ppe: HardHat,
};

export function CategoryIcon({ id, className }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Package;
  return <Icon className={className} aria-hidden="true" />;
}
