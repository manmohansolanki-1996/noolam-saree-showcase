"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCartStore } from "@/state/cartStore";
import { formatInr } from "@/lib/format";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const close = useCartStore((s) => s.close);
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const remove = useCartStore((s) => s.remove);
  const subtotal = useCartStore((s) => s.subtotal());

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-charcoal/50" onClick={close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-muted/15 px-6 py-5">
              <h2 className="font-display text-xl text-charcoal">Your Bag</h2>
              <button aria-label="Close bag" onClick={close} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-champagne/30">
                <X className="h-4 w-4" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <ShoppingBag className="h-10 w-10 text-muted" />
                <p className="font-display text-lg text-charcoal">Your bag is empty</p>
                <p className="text-sm text-muted">Explore Women, Men or Kids to find your next piece.</p>
                <button onClick={close} className="mt-2 rounded-full bg-charcoal px-5 py-2.5 text-sm font-semibold text-ivory">
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4">
                  <ul className="flex flex-col gap-5">
                    {lines.map((line) => (
                      <li key={line.id} className="flex gap-4">
                        <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-champagne/30">
                          {line.product.image && <Image src={line.product.image} alt={line.product.name} fill className="object-cover" />}
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-medium text-charcoal">{line.product.name}</p>
                              {line.size && <p className="text-xs text-muted">Size {line.size}</p>}
                            </div>
                            <button aria-label="Remove item" onClick={() => remove(line.id)} className="text-xs text-muted hover:text-maroon">
                              Remove
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-full border border-muted/30 px-1.5 py-1">
                              <button
                                aria-label="Decrease quantity"
                                onClick={() => setQuantity(line.id, line.quantity - 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-champagne/30"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-4 text-center text-sm">{line.quantity}</span>
                              <button
                                aria-label="Increase quantity"
                                onClick={() => setQuantity(line.id, line.quantity + 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-champagne/30"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-sm font-semibold text-charcoal">
                              {formatInr((line.product.salePrice ?? line.product.price) * line.quantity)}
                            </p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-muted/15 px-6 py-5">
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>Subtotal</span>
                    <span className="font-semibold text-charcoal">{formatInr(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted">Shipping and taxes calculated at checkout.</p>
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="mt-4 block w-full rounded-full bg-maroon py-3 text-center text-sm font-semibold text-ivory hover:bg-wine"
                  >
                    Proceed to checkout
                  </Link>
                  <button onClick={close} className="mt-2 w-full py-2 text-center text-xs font-medium uppercase tracking-wide text-muted hover:text-charcoal">
                    Continue shopping
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
