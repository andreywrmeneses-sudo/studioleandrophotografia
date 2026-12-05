import { createServerFn } from "@tanstack/react-start";

/**
 * Login do painel só por senha.
 *
 * - ADMIN_PASSWORD           → a senha que o Leandro digita. Fica só no servidor (Vercel).
 * - ADMIN_SUPABASE_EMAIL     → usuário interno do Supabase (nunca digitado por ninguém)
 * - ADMIN_SUPABASE_PASSWORD  → senha interna desse usuário, longa e aleatória
 *
 * A senha digitada é comparada no servidor. Se estiver certa, o servidor entra no Supabase
 * com o usuário interno e entrega a sessão ao navegador, que então envia as fotos direto
 * ao Supabase. Nenhuma dessas variáveis vai para o código do site.
 */
const MIN_LENGTH = 8;
const WRONG_DELAY_MS = 900;

export type AdminLoginResult =
  { ok: true; access_token: string; refresh_token: string } | { ok: false; error: string };

export const adminLogin = createServerFn({ method: "POST" })
  .validator((data: { password: string }) => {
    if (typeof data?.password !== "string" || data.password.length > 200) {
      throw new Error("Dados inválidos.");
    }
    return { password: data.password };
  })
  .handler(async ({ data }): Promise<AdminLoginResult> => {
    const { createHash, timingSafeEqual } = await import("node:crypto");
    const { createClient } = await import("@supabase/supabase-js");

    const expected = process.env["ADMIN_PASSWORD"];
    const email = process.env["ADMIN_SUPABASE_EMAIL"];
    const internal = process.env["ADMIN_SUPABASE_PASSWORD"];
    const url = process.env["VITE_SUPABASE_URL"];
    const key = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

    if (!expected || expected.length < MIN_LENGTH || !email || !internal || !url || !key) {
      console.error("[admin] variáveis de ambiente do painel ausentes ou senha curta demais");
      return { ok: false, error: "O painel ainda não foi configurado no servidor." };
    }

    // compara os hashes, em tempo constante, para não vazar nada pelo tempo de resposta
    const sha = (s: string) => createHash("sha256").update(s).digest();
    const correct = timingSafeEqual(sha(data.password), sha(expected));

    if (!correct) {
      await new Promise((r) => setTimeout(r, WRONG_DELAY_MS));
      return { ok: false, error: "Senha incorreta." };
    }

    const sb = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: auth, error } = await sb.auth.signInWithPassword({ email, password: internal });
    if (error || !auth.session) {
      console.error("[admin] falha ao entrar no Supabase:", error?.message);
      return { ok: false, error: "Não foi possível abrir a sessão. Avise o suporte." };
    }
    return {
      ok: true,
      access_token: auth.session.access_token,
      refresh_token: auth.session.refresh_token,
    };
  });
