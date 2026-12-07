"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BookOpen,
  Building2,
  Check,
  Clock,
  Copy,
  Egg,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  PhoneCall,
  Plus,
  ShoppingBag,
  Truck,
  Wrench,
  X,
} from "lucide-react";
import { OrderDrawer, OrderLine } from "@/components/OrderDrawer";
import {
  buildWhatsAppUrl,
  CATALOG_ITEMS,
  CatalogCategory,
  CatalogItem,
  CUSTOMER_SECTORS,
  HARRITAGE,
} from "@/lib/harritage";

const FILTER_TABS: Array<{ id: "all" | CatalogCategory; label: string }> = [
  { id: "all", label: "All Offerings" },
  { id: "poultry", label: "Poultry & Quail" },
  { id: "equipment", label: "Cages & Equipment" },
  { id: "advisory", label: "Advisory & Software" },
];

export function HarritageStorefront() {
  const [filter, setFilter] = useState<"all" | CatalogCategory>("all");
  const [orderLines, setOrderLines] = useState<OrderLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const visibleCatalog =
    filter === "all"
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === filter);

  const totalCount = orderLines.reduce((sum, l) => sum + l.quantity, 0);

  function addToOrder(item: CatalogItem) {
    setOrderLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setDrawerOpen(true);
  }

  function updateQty(id: string, delta: number) {
    setOrderLines((prev) =>
      prev
        .map((l) =>
          l.item.id === id ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0)
    );
  }

  function removeLine(id: string) {
    setOrderLines((prev) => prev.filter((l) => l.item.id !== id));
  }

  function copyText(key: string, value: string) {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  }

  return (
    <div className="min-h-screen bg-ivory pb-20 text-pine sm:pb-0">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-pine/10 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a
            href="#"
            className="flex min-h-[44px] items-center gap-2.5 font-display text-xl font-bold text-pine sm:text-2xl"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pine text-amber">
              <Egg className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{HARRITAGE.name}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-semibold text-pine/80 md:flex"
          >
            <a href="#catalog" className="hover:text-pine">
              Catalog
            </a>
            <a href="#delivery" className="hover:text-pine">
              Waybill &amp; Site Visits
            </a>
            <a href="#advisory" className="hover:text-pine">
              Quail Advisory
            </a>
            <a href="#contact" className="hover:text-pine">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hidden min-h-[44px] items-center gap-2 rounded-full bg-amber px-4 text-sm font-bold text-pine transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Order List</span>
              {totalCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-pine px-1.5 text-xs text-ivory">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-pine/20 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="border-t border-pine/10 bg-ivory px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1 text-base font-semibold">
              <a
                href="#catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-2 hover:bg-pine-soft"
              >
                Catalog
              </a>
              <a
                href="#delivery"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-2 hover:bg-pine-soft"
              >
                Waybill &amp; Site Visits
              </a>
              <a
                href="#advisory"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-2 hover:bg-pine-soft"
              >
                Quail Advisory
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-2 hover:bg-pine-soft"
              >
                Contact &amp; Location
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-pine py-14 text-ivory sm:py-20">
          <Image
            src="/images/hero-farm.jpg"
            alt="Harritage Farms poultry and quail farm in Calabar"
            fill
            priority
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-pine/95 via-pine/88 to-pine/75"
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-ivory/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-amber">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Efut Abua, Calabar · Cross River
              </span>

              <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] text-ivory sm:text-5xl lg:text-[3.4rem]">
                Quail, Poultry, Battery Cages &amp; Farm Advisory in Calabar.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
                From 41-day point-of-lay quail birds, fresh quail eggs, day-old
                broilers, and turkeys to locally fabricated galvanized battery
                cages and quail farming guides—ordered directly in minutes.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#catalog"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber px-7 text-base font-bold text-pine transition-opacity hover:opacity-90"
                >
                  Browse Catalog &amp; Order
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${HARRITAGE.name}, I would like to ask about your birds, cages, or quail advisory.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-ivory/40 px-7 text-base font-semibold text-ivory transition-colors hover:bg-ivory/10"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>WhatsApp {HARRITAGE.phonePrimary}</span>
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-ivory/80 sm:text-sm">
                <span>• Waybill deliveries available</span>
                <span>• On-site cage sizing visits</span>
                <span>• Open 24h (Maps) · 7am–5pm dispatch</span>
              </div>
            </div>

            {/* 3 Pillar Summary Cards */}
            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-start gap-4 rounded-2xl border border-ivory/15 bg-ivory/10 p-4 backdrop-blur-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber text-pine">
                  <Egg className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ivory">
                    Poultry &amp; Quail Supply
                  </h2>
                  <p className="mt-0.5 text-sm text-ivory/80">
                    Quail birds (~41-day point-of-lay), fresh quail eggs,
                    day-old broilers, and turkeys.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-ivory/15 bg-ivory/10 p-4 backdrop-blur-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber text-pine">
                  <Wrench className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ivory">
                    Battery Cage Fabrication
                  </h2>
                  <p className="mt-0.5 text-sm text-ivory/80">
                    Galvanized cages complete with water tanks, nipple drinkers,
                    and feeders.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-ivory/15 bg-ivory/10 p-4 backdrop-blur-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber text-pine">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-ivory">
                    Business Plans &amp; Software
                  </h2>
                  <p className="mt-0.5 text-sm text-ivory/80">
                    Quail farming business plans, farm software, and practical
                    setup guides.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Customer Sectors Strip */}
        <section className="border-b border-pine/10 bg-amber-soft/70 py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pine/80">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                Supplying across Calabar &amp; beyond:
              </span>
              <div className="flex flex-wrap gap-2">
                {CUSTOMER_SECTORS.map((sector) => (
                  <span
                    key={sector}
                    className="rounded-full border border-pine/15 bg-ivory px-3 py-1 text-xs font-semibold text-pine"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Catalog */}
        <section id="catalog" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine/70">
                PRODUCT &amp; SERVICE CATALOG
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-pine sm:text-4xl">
                What we supply &amp; fabricate
              </h2>
              <p className="mt-2 max-w-xl text-sm text-pine/75 sm:text-base">
                Add items to your Order List to request today&apos;s rate and
                delivery options in one WhatsApp message, or enquire directly on
                any item.
              </p>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition-colors ${
                      active
                        ? "border-pine bg-pine text-ivory"
                        : "border-pine/20 bg-white text-pine hover:bg-pine-soft"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCatalog.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-pine/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-pine-soft">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-xs font-bold text-pine">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-pine/60">
                      {item.unitHint} · Ask for today&apos;s rate
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-pine">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-pine/80">
                      {item.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="rounded-lg bg-pine-soft px-2.5 py-1 text-xs font-semibold text-pine"
                        >
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-pine/10 p-4">
                  <button
                    type="button"
                    onClick={() => addToOrder(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-amber px-3 text-xs font-bold text-pine transition-opacity hover:opacity-90 sm:text-sm"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to List</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${HARRITAGE.name}, I would like today's quote for: ${item.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-pine/25 px-3 text-xs font-semibold text-pine transition-colors hover:bg-pine-soft sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Waybill & Site Visits */}
        <section id="delivery" className="bg-pine-soft/70 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-pine/10 bg-white p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-pine">
                  <Truck className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-pine sm:text-3xl">
                  Pickup &amp; Waybill Deliveries
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-pine/80 sm:text-base">
                  Collect directly from our Efut Abua location off Mbukpa
                  Street, or arrange waybill dispatch for quail birds, eggs,
                  day-old broilers, and equipment to buyers outside Calabar.
                </p>
                <ul className="mt-4 space-y-2 text-sm font-medium text-pine">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-pine" />
                    <span>Individual, store, hospital, school &amp; hotel orders</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-pine" />
                    <span>Careful packaging for eggs and live stock</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-pine/10 bg-white p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber text-pine">
                  <Wrench className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-pine sm:text-3xl">
                  Site Visits &amp; Cage Recommendations
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-pine/80 sm:text-base">
                  Not sure which cage tier or layout fits your poultry house?
                  Request a site visit so our team can inspect your space and
                  recommend the right galvanized battery cage setup.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${HARRITAGE.name}, I would like to book a site visit for poultry battery cage recommendations.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-pine px-6 text-sm font-bold text-ivory hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book a Site Visit</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Advisory & Software Spotlight */}
        <section id="advisory" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid items-center gap-8 rounded-3xl bg-pine p-6 text-ivory sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-full bg-amber px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-pine">
                Quail Farming Advisory
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-ivory sm:text-4xl">
                Starting or scaling a quail farm?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:text-base">
                Beyond supplying birds and cages, Harritage Farms equips new and
                existing farmers with quail business plans, farm management
                software, and practical guides—from brooding to 41-day
                point-of-lay production.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${HARRITAGE.name}, I want to enquire about your quail farming business plan, software, and guides.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-amber px-6 text-sm font-bold text-pine"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request Advisory Details</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-ivory/15">
                <Image
                  src="/images/advisory.jpg"
                  alt="Quail farming business plans and management software"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Location */}
        <section id="contact" className="border-t border-pine/10 bg-pine-soft/50 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine/70">
                VISIT OR CONTACT HARRITAGE FARMS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-pine sm:text-4xl">
                Efut Abua, Calabar
              </h2>
              <p className="mt-2 text-sm text-pine/80 sm:text-base">
                Call, message on WhatsApp, email, or visit our storefront off
                Mbukpa Street.
              </p>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Phones */}
              <div className="rounded-3xl border border-pine/10 bg-white p-6">
                <div className="flex items-center gap-2.5 text-sm font-bold text-pine">
                  <PhoneCall className="h-4 w-4 text-amber" aria-hidden="true" />
                  <span>Phone &amp; WhatsApp</span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={HARRITAGE.phonePrimaryHref}
                      className="text-lg font-bold text-pine hover:underline"
                    >
                      {HARRITAGE.phonePrimary}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText("p1", HARRITAGE.phonePrimary)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-pine/20 px-3 text-xs font-semibold"
                    >
                      {copiedKey === "p1" ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={HARRITAGE.phoneSecondaryHref}
                      className="text-lg font-bold text-pine hover:underline"
                    >
                      {HARRITAGE.phoneSecondary}
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText("p2", HARRITAGE.phoneSecondary)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-pine/20 px-3 text-xs font-semibold"
                    >
                      {copiedKey === "p2" ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Email & Hours */}
              <div className="rounded-3xl border border-pine/10 bg-white p-6">
                <div className="flex items-center gap-2.5 text-sm font-bold text-pine">
                  <Mail className="h-4 w-4 text-amber" aria-hidden="true" />
                  <span>Email &amp; Hours</span>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${HARRITAGE.email}`}
                    className="break-all font-bold text-pine hover:underline"
                  >
                    {HARRITAGE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText("email", HARRITAGE.email)}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full border border-pine/20 px-3 text-xs font-semibold"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex items-start gap-2 text-sm text-pine/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                  <div>
                    <p className="font-semibold text-pine">
                      {HARRITAGE.hoursMaps}
                    </p>
                    <p className="text-xs text-pine/70">
                      {HARRITAGE.hoursDispatch}
                    </p>
                  </div>
                </div>
              </div>

              {/* Address & Directions */}
              <div className="rounded-3xl border border-pine/10 bg-white p-6 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2.5 text-sm font-bold text-pine">
                  <MapPin className="h-4 w-4 text-amber" aria-hidden="true" />
                  <span>Location</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-pine/85">
                  {HARRITAGE.address}
                </p>
                <a
                  href={HARRITAGE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-amber px-5 text-sm font-bold text-pine"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-pine py-8 text-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-xs text-ivory/80 sm:flex-row sm:px-6 sm:text-left">
          <p>
            © {new Date().getFullYear()} {HARRITAGE.name} · 7 Onitsha St, off
            Mbukpa Street, Efut Abua, Calabar
          </p>
          <p>Demo storefront built in Next.js</p>
        </div>
      </footer>

      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-pine/15 bg-ivory/95 px-4 py-2.5 backdrop-blur-md sm:hidden">
        <a
          href={buildWhatsAppUrl(
            `Hello ${HARRITAGE.name}, I would like to place an order.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-amber text-sm font-bold text-pine"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-pine text-sm font-bold text-ivory"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Order List ({totalCount})</span>
        </button>
      </div>

      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lines={orderLines}
        onUpdateQty={updateQty}
        onRemove={removeLine}
        onClear={() => setOrderLines([])}
      />
    </div>
  );
}
