"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SkillScore } from "@/lib/scoring";

type RadarSkillCardProps = {
  title: string;
  subtitle?: string;
  skills: Array<SkillScore & { label: string }>;
};

function normalizeValue(value: unknown) {
  const numeric =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
        ? Number.parseFloat(value)
        : 0;
  if (!Number.isFinite(numeric)) {
    return 0;
  }
  return Number(Number(numeric).toFixed(2));
}

export function RadarSkillCard({ title, subtitle, skills }: RadarSkillCardProps) {
  const chartData = skills.map((skill) => ({
    skill: skill.label,
    current: normalizeValue(skill.value),
    target: normalizeValue(skill.target)
  }));
  const maxTarget = Math.max(1, ...chartData.map((item) => item.target));

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {subtitle ? <CardDescription>{subtitle}</CardDescription> : null}
      </CardHeader>
      <CardContent className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData} outerRadius="70%">
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="skill" stroke="#6b7280" />
            <PolarRadiusAxis angle={30} domain={[0, maxTarget]} stroke="#9ca3af" />
            <Radar name="Current" dataKey="current" stroke="#2563eb" fill="#2563eb" fillOpacity={0.3} />
            <Radar name="Target" dataKey="target" stroke="#f97316" fill="#f97316" fillOpacity={0.2} />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
