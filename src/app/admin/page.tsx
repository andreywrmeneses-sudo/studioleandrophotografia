import type { Metadata } from "next";

import { AdminLoader } from "@/components/admin/AdminLoader";
import { supabaseKey, supabaseUrl } from "@/lib/photo-model";

import "./admin.css";

export const metadata: Metadata = {
  title: "Painel | Studio Leandro Photografia",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  // a URL e a chave pública do Supabase vêm do servidor (as mesmas variáveis da Vercel)
  return (
    <div className="admin-root min-h-[100svh] bg-ink text-ivory">
      <AdminLoader url={supabaseUrl()} anonKey={supabaseKey()} />
    </div>
  );
}
