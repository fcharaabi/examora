import Link from 'next/link';
import { Metadata } from 'next';
import { getServerSession } from 'next-auth';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { authOptions } from '@/lib/auth/options';

export const metadata: Metadata = {
  title: 'examOra • Authentic exam prep across languages and business skills',
  description:
    'AI-guided prep for TCF Canada, DELF B2, IELTS, GMAT Focus, and more. Authentic simulations, transparent feedback, adaptive plans.'
};

export const dynamic = 'force-dynamic';

export default async function MarketingHome() {
  const session = await getServerSession(authOptions);
  const t = await getTranslations('marketing');
  const tc = await getTranslations('common');

  return (
    <div className="bg-gradient-to-b from-background to-muted/30">
      <section className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-10 px-4 py-20 text-center sm:px-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t('hero.title')}</h1>
          <p className="text-balance text-muted-foreground">{t('hero.description')}</p>
        </div>
        <div className="flex w-full flex-col gap-4">
          <Button size="lg" asChild className="w-full">
            <Link href="/onboarding">{tc('ctaGetStarted')}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild className="w-full">
            <Link href="/exams">{t('hero.ctaSecondary')}</Link>
          </Button>
          <Link href="/create-account" className="text-xs text-muted-foreground hover:text-primary">
            {t('hero.createAccountPrompt')}
          </Link>
        </div>

        {session ? (
          <div className="w-full space-y-4 text-left">
            <h2 className="text-base font-semibold text-foreground">{t('session.title')}</h2>
            <div className="space-y-3">
              <Card className="border-border/60">
                <CardContent className="space-y-1.5 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('session.warmup.label')}</p>
                  <p className="text-sm text-foreground">{t('session.warmup.description')}</p>
                </CardContent>
              </Card>
              <Card className="border-border/60">
                <CardContent className="space-y-1.5 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('session.miniTask.label')}</p>
                  <p className="text-sm text-foreground">{t('session.miniTask.description')}</p>
                </CardContent>
              </Card>
              <Card className="border-primary/40">
                <CardContent className="space-y-1.5 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{t('session.feedback.label')}</p>
                  <p className="text-sm text-foreground">{t('session.feedback.description')}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
