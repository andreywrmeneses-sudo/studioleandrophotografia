import { createHash, timingSafeEqual } from "node:crypto";

import { createClient } from "@supabase/supabase-js";

import { supabaseKey, supabaseUrl } from "@/lib/photo-model";

/**
 * Login do painel só por senha (POST /api/admin-login) — o mesmo fluxo do site anterior.
 *
 * - ADMIN_PASSWORD           → a senha que o Leandro digita. Fica só no servidor (Vercel).
 * - ADMIN_SUPABASE_EMAIL     → usuário interno do Supabase (ninguém digita)
 * - ADMIN_SUPABASE_PASSWORD  → senha interna desse usuário
 *
 * A senha digitada é comparada no servidor. Se estiver certa, o servidor entra no Supabase
 * com o usuário interno e entrega a sessão ao navegador, que envia as fotos direto ao
 * Supabase. Nenhuma dessas variáveis vai para o código do site.
 */
export const dynamic = "force-dynamic";

const MIN_LENGTH = 8;
const WRONG_DELAY_MS = 900;

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(request: Request) {
  // só aceita pedidos feitos pelo próprio site
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return json({ ok: false, error: "Pedido recusado." }, 403);
  }
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ ok: false, error: "Pedido inválido." }, 400);
  }

  let password: unknown;
  try {
    ({ password } = (await request.json()) as { password?: unknown });
  } catch {
    return json({ ok: false, error: "Pedido inválido." }, 400);
  }
  if (typeof password !== "string" || password.length === 0 || password.length > 200) {
    return json({ ok: false, error: "Pedido inválido." }, 400);
  }

  const expected = process.env.ADMIN_PASSWORD;
  const email = process.env.ADMIN_SUPABASE_EMAIL;
  const internal = process.env.ADMIN_SUPABASE_PASSWORD;
  const url = supabaseUrl();
  const key = supabaseKey();

  if (!expected || expected.length < MIN_LENGTH || !email || !internal || !url || !key) {
    console.error("[admin] variáveis de ambiente do painel ausentes ou senha curta demais");
    return json({ ok: false, error: "O painel ainda não foi configurado no servidor." }, 503);
  }

  // compara os hashes em tempo constante: nada vaza pelo tempo de resposta
  const sha = (s: string) => createHash("sha256").update(s).digest();
  if (!timingSafeEqual(sha(password), sha(expected))) {
    await new Promise((r) => setTimeout(r, WRONG_DELAY_MS));
    return json({ ok: false, error: "Senha incorreta." }, 401);
  }

  const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await sb.auth.signInWithPassword({ email, password: internal });
  if (error || !data.session) {
    console.error("[admin] falha ao entrar no Supabase:", error?.message);
    return json({ ok: false, error: "Não foi possível abrir a sessão. Avise o suporte." }, 502);
  }
  return json({ ok: true, access_token: data.session.access_token, refresh_token: data.session.refresh_token });
}
