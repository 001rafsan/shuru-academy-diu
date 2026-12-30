"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { local } from "@/lib/i18n";
import { useLang } from "./Lang";
/** A link that stays in the language of the page. */
export function A({ href, ...p }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) { const { lang } = useLang(); return <Link href={local(lang, href)} {...p} />; }
