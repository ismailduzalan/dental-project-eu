'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Menu,
  Home,
  Stethoscope,
  UserRound,
  Building2,
  Plane,
  Star,
  CircleHelp,
  Phone,
  ChevronRight,
  CalendarCheck,
} from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/whatsapp';

const navItems = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'Operations', href: '#services', icon: Stethoscope },
  { label: 'Our Clinic', href: '#our-clinic', icon: Building2 },
  { label: 'Medical Tourism', href: '#medical-tourism', icon: Plane },
  { label: 'About', href: '#about', icon: UserRound },
  { label: 'Reviews', href: '#reviews', icon: Star },
  { label: 'FAQ', href: '#faq', icon: CircleHelp },
  { label: 'Contact', href: '#contact', icon: Phone },
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNavClick = (href: string, closeMenu = false) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
    if (closeMenu) {
      setIsOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <Image
            src="/YAZISIZ_LOGO.png"
            alt="Magnahill Dental logo"
            width={40}
            height={40}
            priority
            sizes="40px"
            className="h-10 w-10 scale-125 rounded-full object-cover"
          />
          <span className="text-xl font-bold text-slate-900">Magnahill Dental</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={`${item.label}-${item.href}`}
              href={item.href}
              className="font-medium text-slate-600 transition-colors hover:text-blue-600"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <a href="#contact">Book Appointment</a>
          </Button>
        </div>

        {/* Mobile Navigation — client-only to avoid Radix useId hydration mismatch */}
        {isMounted ? (
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-xl border-slate-200 bg-white shadow-sm hover:border-blue-300 hover:bg-blue-50"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 text-slate-700" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[min(20rem,88vw)] flex-col gap-0 overflow-hidden border-0 p-0 sm:max-w-sm [&>button]:top-4 [&>button]:right-4 [&>button]:flex [&>button]:h-9 [&>button]:w-9 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:border [&>button]:border-white/30 [&>button]:bg-white/15 [&>button]:text-white [&>button]:opacity-100 [&>button]:shadow-sm hover:[&>button]:bg-white/25 [&>button]:focus:ring-white/40"
            >
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Magnahill Dental site navigation and contact options
              </SheetDescription>

              <div className="space-y-3 bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500 px-5 pb-6 pt-10 text-left">
                <div className="flex items-center gap-3 pr-10">
                  <Image
                    src="/YAZISIZ_LOGO.png"
                    alt="Magnahill Dental"
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full border-2 border-white/40 object-cover shadow-md"
                  />
                  <div>
                    <p className="text-lg font-bold text-white">Magnahill Dental</p>
                    <p className="text-sm text-blue-50/90">Premium dental care in Istanbul</p>
                  </div>
                </div>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto bg-slate-50 px-3 py-4">
                <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Menu
                </p>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={`${item.label}-${item.href}`}
                      href={item.href}
                      className="group flex items-center gap-3 rounded-xl border border-transparent bg-white px-3 py-3 shadow-sm transition-all duration-200 hover:border-blue-100 hover:bg-blue-50/80 active:scale-[0.98]"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href, true);
                      }}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-sm">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1 font-semibold text-slate-800">{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-500" />
                    </a>
                  );
                })}
              </nav>

              <div className="space-y-2 border-t border-slate-200 bg-white px-4 py-4">
                <Button
                  asChild
                  className="h-11 w-full rounded-xl bg-blue-600 text-base font-semibold shadow-md hover:bg-blue-700"
                >
                  <a
                    href="#contact"
                    className="flex items-center justify-center gap-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <CalendarCheck className="h-5 w-5" />
                    Book Appointment
                  </a>
                </Button>
                <Link
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp ile iletişime geç"
                  className="flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-[#25D366] px-4 text-base font-semibold text-white shadow-md transition hover:bg-[#20bd5a] active:scale-[0.98]"
                  onClick={() => setIsOpen(false)}
                >
                  <img
                    src="/whatsapp-logo.png"
                    alt=""
                    aria-hidden
                    className="h-8 w-8 shrink-0 object-contain"
                  />
                  WhatsApp
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        ) : (
          <Button
            variant="outline"
            size="icon"
            className="h-10 w-10 rounded-xl border-slate-200 bg-white shadow-sm md:hidden"
            aria-label="Open menu"
            type="button"
          >
            <Menu className="h-5 w-5 text-slate-700" />
          </Button>
        )}
      </div>
    </header>
  );
}
