"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

interface FooterPrompt {
  message: string;
  actionLabel: string;
  href: string;
}

interface AuthLayoutProps {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  description?: string;
  footerPrompt?: FooterPrompt;
  hero?: ReactNode;
}

const DefaultHero = () => (
  <div className="flex h-full flex-col">
    <Link
      href="/"
      className="relative z-10 inline-flex items-center gap-3 text-white/90"
    >
      <Image
        src="/images/brand/mygearing-logo-main-transparent-background.png"
        alt="MyGearing"
        width={200}
        height={100}
        priority
      />
    </Link>

    <div className="mt-2 max-w-xl space-y-6">
      <span className="inline-flex w-fit items-center rounded-full border border-white/50 px-4 py-1 text-md font-bold uppercase tracking-[0.2em] text-white/70">
        AI Intelligence for property investments
      </span>
      <h2 className="text-4xl font-semibold leading-tight text-white">
        Manage investors, properties, and agencies in a single workspace.
      </h2>
      <p className="text-base text-white/70">
        MyGearing brings together the tooling your team needs to deliver
        gearing reports, collaborate with stakeholders, and close deals faster
        with confidence.
      </p>
      <p className="text-base text-white/70">
        Set up your organisation in minutes and invite your team once you’re
        ready. We’ll send a confirmation email to activate your access.
      </p>
    </div>

    <div className="mt-10 flex-1">
      <Image
        src="/images/illustration/illustration-02.svg"
        alt="MyGearing dashboard preview"
        width={420}
        height={320}
        className="h-auto w-full max-w-lg filter brightness-0 invert"
        priority
      />
    </div>
  </div>
);

export default function AuthLayout({
  children,
  eyebrow,
  title,
  description,
  footerPrompt,
  hero,
}: AuthLayoutProps) {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-[#1C2434] bg-[linear-gradient(105deg,_rgba(60,75,180,0.95)_0%,_rgba(60,75,180,0.95)_30%,_rgba(94,53,177,0.92)_70%,_rgba(28,36,52,1)_100%)] lg:flex-row">
      <div className="relative hidden flex-1 overflow-hidden lg:flex">
        <div className="relative z-10 flex flex-1 flex-col justify-between px-12 py-14 text-white lg:ml-10 xl:ml-16">
          {hero ?? <DefaultHero />}
          <p className="mt-14 text-sm text-white/70">
            © {year ?? 2025} MyGearing. All rights reserved.
          </p>
        </div>
      </div>

      <div className="relative flex w-full flex-1 flex-col items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-md space-y-12 text-center text-white lg:text-left">
          <div className="flex justify-center lg:hidden">
            <Link className="inline-flex" href="/">
              <Image
                src="/images/brand/mygearing-logo-main-transparent-background.png"
                alt="MyGearing"
                width={200}
                height={100}
                priority
              />
            </Link>
          </div>

          <div className="space-y-3">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl font-semibold leading-tight">{title}</h1>
            {description && (
              <p className="text-base text-white/80">{description}</p>
            )}
          </div>

          <div className="rounded-2xl border border-white/10 bg-white p-6 text-left shadow-default dark:border-strokedark dark:bg-boxdark-2 sm:p-8">
            {children}
          </div>

          {footerPrompt && (
            <p className="text-sm text-white/80 text-center lg:text-left">
              {footerPrompt.message}{" "}
              <Link className="font-semibold text-white" href={footerPrompt.href}>
                {footerPrompt.actionLabel}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}


