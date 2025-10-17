import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Brain,
  CheckCircle,
  Compass,
  Flame,
  Gauge,
  Infinity,
  LineChart,
  Medal,
  Mic,
  Play,
  Radar,
  Rocket,
  Sparkles,
  Target,
  Timer,
  TrendingUp
} from 'lucide-react';

export type Icon = LucideIcon;

export const Icons = {
  activity: Activity,
  brain: Brain,
  checkCircle: CheckCircle,
  compass: Compass,
  flame: Flame,
  gauge: Gauge,
  infinity: Infinity,
  lineChart: LineChart,
  medal: Medal,
  mic: Mic,
  play: Play,
  radar: Radar,
  rocket: Rocket,
  sparkles: Sparkles,
  target: Target,
  timer: Timer,
  trendingUp: TrendingUp
} satisfies Record<string, LucideIcon>;
