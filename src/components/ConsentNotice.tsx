"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "pt-consent-ack";
const CHANGE_EVENT = "pt-consent-ack";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

let acknowledgedInMemory = false;

function readAcknowledged(): boolean {
  if (acknowledgedInMemory) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

/** Notice only — the pixel loads whatever the visitor does here. */
export default function ConsentNotice() {
  // Server snapshot is "acknowledged" so the bar never flashes in the prerendered HTML.
  const acknowledged = useSyncExternalStore(subscribe, readAcknowledged, () => true);
  if (acknowledged) return null;

  function accept() {
    acknowledgedInMemory = true;
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: stays hidden until the next full page load.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-black/95 py-2.5 pl-4 pr-24 backdrop-blur"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 text-[12px] leading-[1.4] text-slate">
        <p className="min-w-0">
          Usamos cookies para melhorar a sua experiência e medir anúncios.{" "}
          <Link href="/politica-de-privacidade" className="text-white underline underline-offset-2">
            Política de Privacidade
          </Link>
        </p>
        <button type="button" onClick={accept} className="btn btn-solid shrink-0 px-3 py-1.5 text-[12px]">
          Aceitar
        </button>
      </div>
    </div>
  );
}
