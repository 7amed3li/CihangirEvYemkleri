"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useAppContext } from "@/context/AppContext";

const CartDrawer = dynamic(() => import("./CartDrawer"), { ssr: false });

/**
 * The cart drawer is heavy and invisible until the visitor adds a dish
 * or returns with a saved basket. Load its code on first interaction
 * (or immediately when a saved basket exists) instead of shipping it
 * in every page's first paint.
 */
export default function LazyCartDrawer() {
  const { cartCount } = useAppContext();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const wake = () => setReady(true);
    window.addEventListener("pointerdown", wake, { once: true, passive: true });
    window.addEventListener("keydown", wake, { once: true });
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [ready]);

  if (!ready && cartCount === 0) return null;
  return <CartDrawer />;
}
