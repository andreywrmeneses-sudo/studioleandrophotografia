"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import { publicPhotoUrl } from "./photo-model";

export * from "./photo-model";

let client: SupabaseClient | null = null;
let base = "";

/** O painel recebe URL e chave pública do servidor e cria o cliente uma vez, no navegador. */
export function initSupabase(url: string, key: string) {
  base = url;
  client ??= createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
  return client;
}

export function getSupabase(): SupabaseClient {
  if (!client) throw new Error("Supabase não configurado.");
  return client;
}

export function photoUrl(path: string) {
  return publicPhotoUrl(base, path);
}

/** Avisa o site para se refazer na hora (as fotos novas aparecem sem esperar). */
export async function notifySite() {
  try {
    const { data } = await getSupabase().auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/revalidate", { method: "POST", headers: { authorization: `Bearer ${token}` } });
  } catch {
    /* o site se atualiza sozinho em até 1 minuto */
  }
}
