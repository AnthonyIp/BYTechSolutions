import {
  Globe,
  ShoppingCart,
  RefreshCw,
  LayoutGrid,
  Code2,
  Network,
  Zap,
  Wrench,
  Gauge,
  ShieldCheck,
  Layers,
  Server,
  Activity,
  AppWindow,
  type LucideIcon,
} from "lucide-react";

/** Maps the maquette's icon keys to lucide icons (clean, consistent stroke set). */
const iconMap: Record<string, LucideIcon> = {
  site: Globe,
  cart: ShoppingCart,
  refonte: RefreshCw,
  wp: LayoutGrid,
  code: Code2,
  api: Network,
  auto: Zap,
  tool: Wrench,
  perf: Gauge,
  shield: ShieldCheck,
  stack3: Layers,
  server: Server,
  monitor: Activity,
  ui: AppWindow,
};

export function ServiceIcon({
  name,
  className,
  size = 22,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Icon = iconMap[name] ?? Globe;
  return <Icon className={className} size={size} strokeWidth={1.7} aria-hidden />;
}
