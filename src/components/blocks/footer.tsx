"use client";

import React from "react";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Facebook, Linkedin, Twitter, Mail, MapPin } from "lucide-react";
import { analytics } from "@/lib/analytics";
import { serviceLandings, servicePath } from "@/lib/services";
import { site } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("Footer");
  const navT = useTranslations("Navigation");
  const serviceT = useTranslations("ServiceLanding");

  const navLinks = [
    { label: navT("services"), href: "/services" },
    { label: navT("portfolio"), href: "/portfolio" },
    { label: navT("studio"), href: "/studio" },
    { label: navT("about"), href: "/about" },
    { label: navT("contact"), href: "/contact" },
  ];

  const socialLinks = [
    { icon: Twitter, href: site.social.twitter, label: "Twitter" },
    { icon: Linkedin, href: site.social.linkedin, label: "LinkedIn" },
    { icon: Facebook, href: site.social.facebook, label: "Facebook" },
  ];

  return (
    <footer className="bg-background border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link
              href="/"
              onClick={() => analytics.navClick("logo_home", "footer")}
              className="text-2xl font-bold tracking-tight text-foreground hover:text-primary transition-colors duration-300"
            >
              {t("brand")}
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              {t("tagline")}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  onClick={() => analytics.socialClick(social.label)}
                  className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services and Navigation Columns */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t("services")}
            </h4>
            <ul className="space-y-3">
              {serviceLandings.map((service) => (
                <li key={service.key}>
                  <Link
                    href={servicePath(service)}
                    onClick={() => analytics.navClick(serviceT(`${service.key}.name`), "footer_services")}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {serviceT(`${service.key}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => analytics.navClick(link.label, "footer")}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              {t("contact")}
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hi@devlizer.com"
                  onClick={() => analytics.emailClick("hi@devlizer.com")}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  <Mail className="size-4" />
                  hi@devlizer.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0" />
                {t("address")}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {t("copyright")}
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              onClick={() => analytics.navClick(t("privacy"), "footer_legal")}
              className="text-xs text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {t("privacy")}
            </Link>
            <Link
              href="/terms"
              onClick={() => analytics.navClick(t("terms"), "footer_legal")}
              className="text-xs text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {t("terms")}
            </Link>
            <Link
              href="/blog"
              onClick={() => analytics.navClick(t("blog"), "footer_legal")}
              className="text-xs text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {t("blog")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
