"use client";

import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { motion } from "framer-motion";
import { footerNav, site } from "@/lib/site";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
            <div className="space-y-3">
              <Link
                href="/"
                className="inline-block text-xl font-semibold tracking-tight transition-opacity hover:opacity-80"
              >
                {site.name}
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                The Healthcare Operating System — unifying clinical, financial,
                and patient experience into one intelligent, autonomous platform.
              </p>
            </div>

            {footerNav.map((col) => (
              <div key={col.heading} className="space-y-3">
                <h3 className="text-sm font-semibold">{col.heading}</h3>
                <div className="flex flex-col gap-2">
                  {col.links.map((item) => (
                    <Link
                      key={item.name + item.href}
                      href={item.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex flex-col items-center justify-between gap-2 text-center text-sm text-muted-foreground sm:flex-row sm:text-left">
            <span>© {year} {site.name}. All rights reserved.</span>
            <span className="font-medium">HIPAA-ready · SOC 2 Type II</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
