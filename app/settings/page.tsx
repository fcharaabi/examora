import type { Metadata } from "next";
import { AccessibilityPreferences } from "@/components/settings/accessibility-preferences";

export const metadata: Metadata = {
  title: "Settings • examOra",
  description: "Personalise accessibility options to keep the interface comfortable."
};

export default function SettingsPage() {
  return (
    <div className="bg-gradient-to-b from-background to-muted/30">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold">Settings</h1>
          <p className="text-muted-foreground">
            Tune accessibility preferences. Changes save locally and sync across pages instantly.
          </p>
        </div>
        <div className="mt-10 space-y-6">
          <AccessibilityPreferences />
        </div>
      </section>
    </div>
  );
}
