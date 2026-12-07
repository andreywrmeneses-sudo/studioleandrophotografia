"use client";

import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

/** O painel roda só no navegador (sessão do Supabase guardada no aparelho). */
const AdminPanel = dynamic(() => import("./AdminPanel").then((m) => m.AdminPanel), {
  ssr: false,
  loading: () => (
    <div className="grid min-h-[60vh] place-items-center">
      <Loader2 className="h-6 w-6 animate-spin text-signature" />
    </div>
  ),
});

export function AdminLoader({ url, anonKey }: { url: string; anonKey: string }) {
  return <AdminPanel url={url} anonKey={anonKey} />;
}
