import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { listExams, buildExamPath } from "@/lib/exam-registry";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Browse exams • examOra",
  description: "Explore active exam experiences, practice sets, and scoring guides."
};

export const revalidate = 1800;

export default async function ExamsPage() {
  const exams = listExams();
  const categories = Array.from(new Set(exams.map((exam) => exam.category)));
  const t = await getTranslations("examsPage");
  const te = await getTranslations("exams");

  return (
    <div className="bg-gradient-to-b from-background to-muted/30">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="space-y-4 text-center sm:text-left">
          <h1 className="text-3xl font-semibold">{t("title")}</h1>
          <p className="text-muted-foreground">{t("description")}</p>
        </div>

        <div className="mt-10 space-y-12">
          {categories.map((category) => (
            <div key={category} className="space-y-6">
              <div className="flex items-center gap-3">
                <Separator className="flex-1" />
                <span className="text-xs uppercase tracking-wide text-muted-foreground">
                  {t(`categories.${category}`, { fallback: category })}
                </span>
                <Separator className="flex-1" />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {exams
                  .filter((exam) => exam.category === category)
                  .map((exam) => (
                    <Card key={exam.id} className="border-border/60">
                      <CardContent className="flex h-full flex-col gap-4 p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h2 className="text-xl font-semibold">{exam.name}</h2>
                            <p className="text-sm text-muted-foreground">
                              {te(`${exam.slug}.shortDescription`, { fallback: exam.shortDescription })}
                            </p>
                          </div>
                          <Badge style={{ backgroundColor: exam.theme.accent, color: "white" }}>
                            {t(`badges.${exam.slug}`, { fallback: exam.tagline.split(" ")[0] })}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                          {exam.skills.map((skill) => (
                            <span key={skill.id} className="rounded-full bg-muted px-2 py-1">
                              {te(`${exam.slug}.skills.${skill.id}`, { fallback: skill.label })}
                            </span>
                          ))}
                        </div>
                        <div className="mt-auto flex flex-wrap gap-3 text-sm">
                          <Link href={`/${buildExamPath(exam)}`} className="text-primary hover:underline">
                            {t("links.viewLanding")}
                          </Link>
                          <Link href={`/${buildExamPath(exam)}/practice`} className="text-primary hover:underline">
                            {t("links.practice")}
                          </Link>
                          <Link href={`/${buildExamPath(exam)}/scoring`} className="text-primary hover:underline">
                            {t("links.scoring")}
                          </Link>
                          <Link href={`/${buildExamPath(exam)}/guide`} className="text-primary hover:underline">
                            {t("links.guide")}
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
