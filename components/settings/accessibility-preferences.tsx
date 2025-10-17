"use client";

import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePreferencesStore } from "@/store/preferences";

export function AccessibilityPreferences() {
  const { dyslexiaFont, highContrast, toggleDyslexia, toggleHighContrast } = usePreferencesStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Accessibility</CardTitle>
        <CardDescription>Adjust display options to make study sessions more comfortable.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium">Dyslexia-friendly font</p>
            <p className="text-sm text-muted-foreground">Switch typography to OpenDyslexic-inspired letterforms.</p>
          </div>
          <Switch id="settings-dyslexia" checked={dyslexiaFont} onCheckedChange={toggleDyslexia} />
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium">High-contrast mode</p>
            <p className="text-sm text-muted-foreground">Increase contrast for text, backgrounds, and key UI states.</p>
          </div>
          <Switch id="settings-contrast" checked={highContrast} onCheckedChange={toggleHighContrast} />
        </div>
      </CardContent>
    </Card>
  );
}
