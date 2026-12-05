import { createFileRoute } from "@tanstack/react-router";

/**
 * Login do painel só por senha (POST /api/admin-login).
 *
 * - ADMIN_PASSWORD           → a senha que o Leandro digita. Fica só no servidor (Vercel).
 * - ADMIN_SUPABASE_EMAIL     → usuário interno do Supabase (nunca digitado por ninguém)
 * - ADMIN_SUPABASE_PASSWORD  → senha interna desse usuário, longa e aleatória
 *
 * A senha digitada é comparada no servidor. Se estiver certa, o servidor entra no Supabase
 * com o usuário interno e entrega a sessão ao navegador, que então envia as fotos direto
 * ao Supabase. Nenhuma dessas variáveis vai para o código do site.
 *
 * É uma rota de API (e não uma server function) de propósito: com server function o
 * empacotador de produção dividia o servidor em arquivos que se importavam em ciclo
 * ("__exportAll is not a function"), derrubando o site inteiro.
 */
const MIN_LENGTH = 8;
const WRONG_DELAY_MS = 900;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export const Route = createFileRoute("/api/admin-login")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // só aceita pedidos feitos pelo próprio site (bloqueia envio vindo de outro site)
        const origin = request.headers.get("origin");
        if (origin && new URL(origin).host !== new URL(request.url).host) {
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

        const { createHash, timingSafeEqual } = await import("node:crypto");
        const { createClient } = await import("@supabase/supabase-js");

        const expected = process.env["ADMIN_PASSWORD"];
        const email = process.env["ADMIN_SUPABASE_EMAIL"];
        const internal = process.env["ADMIN_SUPABASE_PASSWORD"];
        const url = process.env["VITE_SUPABASE_URL"];
        const key = process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

        if (!expected || expected.length < MIN_LENGTH || !email || !internal || !url || !key) {
          console.error("[admin] variáveis de ambiente do painel ausentes ou senha curta demais");
          return json({ ok: false, error: "O painel ainda não foi configurado no servidor." }, 503);
        }

        // compara os hashes, em tempo constante, para não vazar nada pelo tempo de resposta
        const sha = (s: string) => createHash("sha256").update(s).digest();
        if (!timingSafeEqual(sha(password), sha(expected))) {
          await new Promise((r) => setTimeout(r, WRONG_DELAY_MS));
          return json({ ok: false, error: "Senha incorreta." }, 401);
        }

        const sb = createClient(url, key, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const { data, error } = await sb.auth.signInWithPassword({ email, password: internal });
        if (error || !data.session) {
          console.error("[admin] falha ao entrar no Supabase:", error?.message);
          return json(
            { ok: false, error: "Não foi possível abrir a sessão. Avise o suporte." },
            502,
          );
        }
        return json({
          ok: true,
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
        });
      },
    },
  },
});
