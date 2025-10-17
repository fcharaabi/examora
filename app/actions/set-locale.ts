"use server";

import { cookies } from "next/headers";
import { locales, type AppLocale } from "@/lib/i18n/config";

export async function setLocale(locale: AppLocale) {
  if (!locales.includes(locale)) {
    throw new Error(`Unsupported locale: ${locale}`);
  }

  const cookieStore = await cookies();
  cookieStore.set("examora-locale", locale, {
    httpOnly: false,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365
  });
}
