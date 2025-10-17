"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type RubricCell = {
  id: string;
  label: string;
  score: number;
  descriptor: string;
};

type RubricHeatmapProps = {
  title?: string;
  rubric: RubricCell[];
};

export function RubricHeatmap({ title, rubric }: RubricHeatmapProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title ?? 'Examiner view'}</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3">
        {rubric.map((cell) => (
          <div
            key={cell.id}
            className={cn(
              'rounded-2xl border border-border/70 bg-muted/40 p-4',
              cell.score >= 7 && 'border-green-300 bg-green-50/60',
              cell.score < 6 && 'border-red-300 bg-red-50/50'
            )}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">{cell.label}</p>
              <span className="text-sm font-semibold">{cell.score.toFixed(1)}</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{cell.descriptor}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
