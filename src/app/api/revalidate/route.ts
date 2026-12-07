import { createClient } from "@supabase/supabase-js";
import { revalidatePath, revalidateTag } from "next/cache";

import { supabaseKey, supabaseUrl } from "@/lib/photo-model";

/**
 * Chamado pelo painel depois de enviar, trocar, ordenar ou apagar uma foto:
 * a página inicial é refeita na hora (sem esperar o ciclo de 1 minuto).
 * Só aceita quem está logado no painel (sessão válida do Supabase).
 */
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const token = (request.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const url = supabaseUrl();
  const key = supabaseKey();
  if (!token || !url || !key) return Response.json({ ok: false }, { status: 401 });

  const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await sb.auth.getUser(token);
  if (error || !data.user) return Response.json({ ok: false }, { status: 401 });

  revalidateTag("photos", { expire: 0 }); // expira já: a próxima visita busca do banco
  revalidatePath("/");
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}
