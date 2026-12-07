"use client";

import { useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { buildWhatsAppUrl, CatalogItem, HARRITAGE } from "@/lib/harritage";

export interface OrderLine {
  item: CatalogItem;
  quantity: number;
}

export function OrderDrawer({
  open,
  onClose,
  lines,
  onUpdateQty,
  onRemove,
  onClear,
}: {
  open: boolean;
  onClose: () => void;
  lines: OrderLine[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<
    "Pickup at Efut Abua" | "Calabar Delivery" | "Waybill Outside Calabar"
  >("Pickup at Efut Abua");
  const [destination, setDestination] = useState("");

  if (!open) return null;

  const summaryLines = [
    `Hello ${HARRITAGE.name}, I would like to request today's quote / place an order:`,
    "",
    ...lines.map((l) => `• ${l.item.title} — Qty: ${l.quantity} (${l.item.unitHint})`),
    "",
    `Fulfillment: ${deliveryMode}`,
    destination ? `Location / Destination: ${destination}` : "",
    customerName ? `Name: ${customerName}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const waHref = buildWhatsAppUrl(summaryLines);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your order list"
      className="fixed inset-0 z-50 flex justify-end bg-pine/60 backdrop-blur-sm"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-ivory text-pine shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-pine/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-pine" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-pine">
              Order &amp; Quote List
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order list"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-pine/15 text-pine hover:bg-pine-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {lines.length === 0 ? (
            <div className="rounded-2xl border border-pine/10 bg-pine-soft/50 p-6 text-center">
              <p className="font-medium text-pine">Your order list is empty.</p>
              <p className="mt-1 text-sm text-pine/70">
                Tap &ldquo;Add to Order List&rdquo; on any bird, egg crate,
                battery cage, or advisory package.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {lines.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-pine/10 bg-white p-3.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-pine">
                        {item.title}
                      </p>
                      <p className="text-xs text-pine/65">{item.unitHint}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Decrease ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-pine/20 hover:bg-pine-soft"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Increase ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-pine/20 hover:bg-pine-soft"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-pine/60 hover:bg-amber-soft hover:text-pine"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery / Waybill */}
              <div className="space-y-3 border-t border-pine/10 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-pine/70">
                  Delivery / Pickup Option
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      "Pickup at Efut Abua",
                      "Calabar Delivery",
                      "Waybill Outside Calabar",
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setDeliveryMode(mode)}
                      className={`flex min-h-[44px] items-center rounded-xl border px-3.5 text-left text-sm font-semibold transition-colors ${
                        deliveryMode === mode
                          ? "border-pine bg-amber text-pine"
                          : "border-pine/15 bg-white text-pine hover:bg-pine-soft/50"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="drawer-name"
                    className="mb-1 block text-xs font-semibold text-pine/75"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="drawer-name"
                    type="text"
                    placeholder="e.g. Mrs. Bassey"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="min-h-[44px] w-full rounded-xl border border-pine/20 bg-white px-3.5 text-sm"
                  />
                </div>

                {deliveryMode !== "Pickup at Efut Abua" && (
                  <div>
                    <label
                      htmlFor="drawer-dest"
                      className="mb-1 block text-xs font-semibold text-pine/75"
                    >
                      Delivery Area / Waybill Park
                    </label>
                    <input
                      id="drawer-dest"
                      type="text"
                      placeholder="e.g. Marian Road, Calabar or Uyo Park"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border border-pine/20 bg-white px-3.5 text-sm"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="space-y-2.5 border-t border-pine/10 bg-white p-5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-amber px-6 text-base font-bold text-pine transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Send Order on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1.5 text-xs font-semibold text-pine/65 hover:text-pine"
            >
              Clear list
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
