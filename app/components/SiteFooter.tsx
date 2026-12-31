"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRightLu,
  BrandFigmaTa,
  BrandGithubTa,
  CheckLu,
  CopyLu,
  MailLu,
  PackageLu,
} from "yuno-icons";
import { YunoLogo } from "./YunoLogo";
import { SparklesIcon } from "./AnimatedIconsMore";

interface SiteFooterProps {
  isDarkMode: boolean;
  totalIcons?: number;
}

export function SiteFooter({ isDarkMode, totalIcons = 0 }: SiteFooterProps) {
  const [year, setYear] = useState(2026);
  const [copied, setCopied] = useState(false);
  const [animatedHovered, setAnimatedHovered] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText("npm add yuno-icons");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <footer className="mx-auto mt-20 max-w-[86.25rem]">
      <div
        className={`overflow-hidden rounded-[20px] border p-7 sm:p-9 ${
          isDarkMode
            ? "border-white/10 bg-[#141414]"
            : "border-black/10 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
        }`}
      >
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand column */}
          <div className="max-w-[340px]">
            <div className="flex items-center gap-3">
              <YunoLogo size="md" />
              <span
                className={`font-serif text-[18px] font-normal tracking-[-0.01em] ${
                  isDarkMode ? "text-white" : "text-[#171717]"
                }`}
              >
                Yuno icons
              </span>
            </div>
            <p
              className={`mt-3 text-[13px] leading-relaxed ${
                isDarkMode ? "text-white/55" : "text-black/55"
              }`}
            >
              One consistent icon system with{" "}
              <span className="font-mono lining-nums tabular-nums">
                {totalIcons > 0 ? totalIcons.toLocaleString() : "15,098"}
              </span>{" "}
              icons and 7 signature styles — free for personal and commercial
              projects.
            </p>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
            <div>
              <h4
                className={`mb-3 text-[11px] font-semibold uppercase tracking-wider ${
                  isDarkMode ? "text-white/40" : "text-black/40"
                }`}
              >
                Product
              </h4>
              <ul className="space-y-2.5 text-[13px]">
                <li>
                  <Link
                    href="/"
                    className={`transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    Icon Hub
                  </Link>
                </li>
                <li>
                  <Link
                    href="/explore"
                    className={`transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    Explore Icons
                  </Link>
                </li>
                <li>
                  <Link
                    href="/animated"
                    onMouseEnter={() => setAnimatedHovered(true)}
                    onMouseLeave={() => setAnimatedHovered(false)}
                    onFocus={() => setAnimatedHovered(true)}
                    onBlur={() => setAnimatedHovered(false)}
                    className={`inline-flex items-center gap-1.5 transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    <SparklesIcon
                      size={13}
                      strokeWidth={1.9}
                      active={animatedHovered}
                      className="shrink-0"
                    />
                    <span>Animated Icons</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/docs"
                    className={`transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    Documentation
                  </Link>
                </li>
                <li>
                  <span
                    className={`inline-flex items-center gap-1.5 ${
                      isDarkMode ? "text-white/45" : "text-black/45"
                    }`}
                  >
                    <BrandFigmaTa size={13} />
                    Figma Plugin
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wide ${
                        isDarkMode
                          ? "bg-white/10 text-white/60"
                          : "bg-black/[0.06] text-black/55"
                      }`}
                    >
                      Soon
                    </span>
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4
                className={`mb-3 text-[11px] font-semibold uppercase tracking-wider ${
                  isDarkMode ? "text-white/40" : "text-black/40"
                }`}
              >
                Resources
              </h4>
              <ul className="space-y-2.5 text-[13px]">
                <li>
                  <a
                    href="https://www.npmjs.com/package/yuno-icons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    <PackageLu size={13} />
                    npm package
                    <ArrowUpRightLu size={12} className="opacity-50" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/jaysinghchauhanexe/yuno-icons"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    <BrandGithubTa size={14} />
                    GitHub
                    <ArrowUpRightLu size={12} className="opacity-50" />
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:work@jaysinghchauhan.com"
                    className={`inline-flex items-center gap-1.5 transition ${
                      isDarkMode
                        ? "text-white/70 hover:text-white"
                        : "text-black/70 hover:text-black"
                    }`}
                  >
                    <MailLu size={13} />
                    work@jaysinghchauhan.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4
                className={`mb-3 text-[11px] font-semibold uppercase tracking-wider ${
                  isDarkMode ? "text-white/40" : "text-black/40"
                }`}
              >
                Install
              </h4>
              <button
                type="button"
                onClick={handleCopy}
                title="Copy install command"
                aria-label="Copy npm add yuno-icons"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-[9px] border px-3 py-1.5 font-mono text-[12px] transition ${
                  isDarkMode
                    ? "border-white/10 bg-[#1a1a1a] text-white/85 hover:border-white/25 hover:text-white"
                    : "border-black/10 bg-[#f4f4f5] text-[#171717] hover:border-black/25"
                }`}
              >
                <span>
                  <span className="mr-1.5 opacity-45">$</span>npm add yuno-icons
                </span>
                {copied ? (
                  <CheckLu size={12} className="text-emerald-500" />
                ) : (
                  <CopyLu size={12} className="opacity-50" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`mt-8 flex flex-col items-start justify-between gap-3 border-t pt-5 text-[12px] sm:flex-row sm:items-center ${
            isDarkMode
              ? "border-white/10 text-white/45"
              : "border-black/10 text-black/45"
          }`}
        >
          <p className="lining-nums tabular-nums">
            © {year} Yuno icons · Released under the MIT License.
          </p>
          <p>
            Built by{" "}
            <a
              href="https://jaysinghchauhan.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`font-medium transition ${
                isDarkMode
                  ? "text-white/70 hover:text-white"
                  : "text-black/70 hover:text-black"
              }`}
            >
              Jay Singh Chauhan
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
