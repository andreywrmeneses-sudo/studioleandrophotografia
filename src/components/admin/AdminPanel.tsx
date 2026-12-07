"use client";
/* Painel trazido do site anterior (testado em produção): os efeitos que sincronizam
   o formulário com a foto/sessão são intencionais. */
/* eslint-disable react-hooks/set-state-in-effect */

import { useCallback, useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpToLine,
  Check,
  GripVertical,
  ImagePlus,
  Loader2,
  ListOrdered,
  LogOut,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import {
  BUCKET,
  SECTIONS,
  getSupabase,
  initSupabase,
  notifySite,
  photoUrl,
  type PhotoRow,
  type Section,
} from "@/lib/supabase-browser";
import { formatBytes, toWebp } from "@/lib/image-convert";

function niceTitle(filename: string) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

/* ------------------------------------------------------------------ */

function LoginForm() {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = (await fetch("/api/admin-login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      }).then((r) => r.json())) as
        { ok: true; access_token: string; refresh_token: string } | { ok: false; error: string };
      if (!res.ok) {
        setError(res.error);
      } else {
        const { error } = await getSupabase().auth.setSession({
          access_token: res.access_token,
          refresh_token: res.refresh_token,
        });
        if (error) setError("Não foi possível abrir a sessão. Tente de novo.");
      }
    } catch {
      setError("Não foi possível entrar. Verifique a conexão e tente de novo.");
    }
    setBusy(false);
  };

  const input =
    "block w-full rounded-none border-0 border-b border-ivory/20 bg-transparent px-0 py-3 text-base text-ivory outline-none transition-colors placeholder:text-stone/50 focus:border-signature";

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-md border border-ivory/10 bg-ink-2 p-8 sm:p-10"
    >
      <span className="eyebrow flex items-center gap-3">
        <span className="h-px w-8 bg-signature" aria-hidden />
        Área restrita
      </span>
      <h1 className="text-title mt-5 text-5xl text-ivory">
        Painel do <span className="font-script text-[1.2em] text-signature">Studio</span>
      </h1>

      <div className="mt-9">
        <label htmlFor="admin-pass" className="eyebrow block">
          Senha
        </label>
        <input
          id="admin-pass"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
      </div>

      {error && (
        <p role="alert" className="mt-5 text-sm text-destructive">
          {error}
        </p>
      )}

      <button type="submit" disabled={busy || !password} className="btn btn-primary mt-9 w-full">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Entrar
      </button>
    </form>
  );
}

/* ------------------------------------------------------------------ */

function PhotoCard({
  photo,
  index,
  total,
  busy,
  onChange,
  onMove,
  onReplace,
  onDelete,
}: {
  photo: PhotoRow;
  index: number;
  total: number;
  busy: boolean;
  onChange: (
    patch: Partial<Pick<PhotoRow, "title" | "caption" | "alt" | "featured" | "category" | "focus">>,
  ) => void;
  onMove: (dir: -1 | 1) => void;
  onReplace: (file: File) => void;
  onDelete: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState(photo.title);
  const [caption, setCaption] = useState(photo.caption ?? "");
  const [alt, setAlt] = useState(photo.alt);
  const [category, setCategory] = useState(photo.category ?? "");
  const [confirming, setConfirming] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: photo.id,
  });

  useEffect(() => {
    setTitle(photo.title);
    setCaption(photo.caption ?? "");
    setAlt(photo.alt);
    setCategory(photo.category ?? "");
  }, [photo.title, photo.caption, photo.alt, photo.category]);

  const field =
    "block w-full border-0 border-b border-ivory/15 bg-transparent px-0 py-2 text-sm text-ivory outline-none transition-colors placeholder:text-stone/50 focus:border-signature";
  const iconBtn =
    "grid h-9 w-9 place-items-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-signature hover:text-signature disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`flex flex-col border bg-ink-2 ${
        isDragging
          ? "relative z-20 border-signature shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)]"
          : "border-ivory/10"
      }`}
    >
      {/* Área de arrastar: mouse (clicar e arrastar) ou toque (segurar o dedo um instante) */}
      <div
        {...attributes}
        {...listeners}
        aria-label={`Arrastar para mudar a ordem: ${photo.title || "foto"}`}
        className={`relative aspect-[4/5] touch-manipulation overflow-hidden bg-ink-3 select-none [-webkit-touch-callout:none] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${photoUrl(photo.path)}`}
          alt={photo.alt || photo.title}
          loading="lazy"
          draggable={false}
          className="pointer-events-none h-full w-full object-cover"
          style={{ objectPosition: photo.focus ?? "50% 50%" }}
        />
        <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-ink/80 py-1 pr-2.5 pl-1.5 text-[10px] font-bold tracking-[0.2em] text-ivory backdrop-blur-md">
          <GripVertical className="h-3.5 w-3.5 text-signature" aria-hidden />
          {String(index + 1).padStart(2, "0")}
        </span>
        {photo.featured && (
          <span className="absolute top-3 right-3 bg-signature px-2.5 py-1 text-[10px] font-bold tracking-[0.2em] text-on-signature uppercase">
            Destaque
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <label className="eyebrow block !text-[10px]" htmlFor={`t-${photo.id}`}>
            Título
          </label>
          <input
            id={`t-${photo.id}`}
            className={field}
            value={title}
            maxLength={80}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => title !== photo.title && onChange({ title })}
          />
        </div>
        <div>
          <label className="eyebrow block !text-[10px]" htmlFor={`c-${photo.id}`}>
            Legenda (opcional)
          </label>
          <input
            id={`c-${photo.id}`}
            className={field}
            value={caption}
            maxLength={120}
            onChange={(e) => setCaption(e.target.value)}
            onBlur={() => caption !== (photo.caption ?? "") && onChange({ caption })}
          />
        </div>
        <div>
          <label className="eyebrow block !text-[10px]" htmlFor={`a-${photo.id}`}>
            Descrição da imagem (acessibilidade e Google)
          </label>
          <input
            id={`a-${photo.id}`}
            className={field}
            value={alt}
            maxLength={200}
            placeholder="Ex.: Corredor sorrindo ao cruzar a linha de chegada"
            onChange={(e) => setAlt(e.target.value)}
            onBlur={() => alt !== photo.alt && onChange({ alt })}
          />
        </div>

        <div>
          <label className="eyebrow block !text-[10px]" htmlFor={`k-${photo.id}`}>
            Categoria (aparece sobre a foto)
          </label>
          <input
            id={`k-${photo.id}`}
            className={field}
            value={category}
            maxLength={40}
            placeholder="Ex.: Casamento, Maratona…"
            onChange={(e) => setCategory(e.target.value)}
            onBlur={() =>
              category !== (photo.category ?? "") && onChange({ category: category || null })
            }
          />
        </div>
        <div>
          <label className="eyebrow block !text-[10px]" htmlFor={`f-${photo.id}`}>
            Enquadramento (o que fica visível ao cortar)
          </label>
          <select
            id={`f-${photo.id}`}
            className={`${field} cursor-pointer`}
            value={photo.focus ?? ""}
            onChange={(e) => onChange({ focus: e.target.value || null })}
          >
            <option value="">Centro (padrão)</option>
            <option value="50% 0%">Topo (rostos de pessoas em pé)</option>
            <option value="50% 20%">Parte alta</option>
            <option value="50% 80%">Parte baixa</option>
            <option value="50% 100%">Base</option>
          </select>
        </div>

        {confirming ? (
          <div
            role="alertdialog"
            aria-label="Confirmar exclusão"
            className="mt-auto border border-destructive/40 bg-destructive/10 p-4"
          >
            <p className="text-sm text-ivory">
              Apagar <strong>{photo.title || "esta foto"}</strong>? Isso não pode ser desfeito.
            </p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                autoFocus
                disabled={busy}
                onClick={() => {
                  setConfirming(false);
                  onDelete();
                }}
                className="bg-destructive px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-white uppercase disabled:opacity-40"
              >
                Sim, apagar
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="border border-ivory/25 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-ivory uppercase hover:border-signature"
              >
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              className={iconBtn}
              disabled={busy || index === 0}
              onClick={() => onMove(-1)}
              aria-label="Mover para cima na ordem"
              title="Mover para antes"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={iconBtn}
              disabled={busy || index === total - 1}
              onClick={() => onMove(1)}
              aria-label="Mover para baixo na ordem"
              title="Mover para depois"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`${iconBtn} ${photo.featured ? "!border-signature !text-signature" : ""}`}
              disabled={busy}
              onClick={() => onChange({ featured: !photo.featured })}
              aria-pressed={photo.featured}
              aria-label="Marcar como destaque"
              title="Destaque"
            >
              <Star className="h-4 w-4" fill={photo.featured ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              className={iconBtn}
              disabled={busy}
              onClick={() => fileRef.current?.click()}
              aria-label="Trocar a imagem"
              title="Trocar a imagem"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              className={`${iconBtn} ml-auto hover:!border-destructive hover:!text-destructive`}
              disabled={busy}
              onClick={() => setConfirming(true)}
              aria-label="Apagar foto"
              title="Apagar"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onReplace(f);
                e.target.value = "";
              }}
            />
          </div>
        )}
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Linha do modo "Ordenar": pensada para o toque. Várias fotos por tela, alça grande para
 * arrastar (só a alça captura o dedo, então a página rola normalmente) e botões grandes.
 */
function ReorderRow({
  photo,
  index,
  total,
  busy,
  onMoveTo,
}: {
  photo: PhotoRow;
  index: number;
  total: number;
  busy: boolean;
  onMoveTo: (target: number) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: photo.id });

  const btn =
    "grid h-12 flex-1 place-items-center border border-ivory/15 text-ivory transition-colors hover:border-signature hover:text-signature active:bg-signature active:text-on-signature disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`border bg-ink-2 p-3 ${
        isDragging
          ? "relative z-20 border-signature shadow-[0_24px_50px_-18px_rgba(0,0,0,.85)]"
          : "border-ivory/10"
      }`}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          aria-label={`Segurar e arrastar para mudar a ordem: ${photo.title || "foto"}`}
          className="grid h-14 w-12 shrink-0 cursor-grab touch-none place-items-center border border-ivory/20 text-signature active:cursor-grabbing active:bg-signature/15"
        >
          <GripVertical className="h-6 w-6" />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoUrl(photo.path)}
          alt=""
          draggable={false}
          className="pointer-events-none h-14 w-11 shrink-0 object-cover"
          style={{ objectPosition: photo.focus ?? "50% 50%" }}
        />
        <div className="min-w-0 flex-1">
          <span className="eyebrow block !text-[10px] !text-signature">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span className="mt-0.5 block truncate text-sm text-ivory">
            {photo.title || "Sem título"}
          </span>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          className={btn}
          disabled={busy || index === 0}
          onClick={() => onMoveTo(0)}
          aria-label="Mover para o início"
          title="Para o início"
        >
          <ArrowUpToLine className="h-5 w-5" />
        </button>
        <button
          type="button"
          className={btn}
          disabled={busy || index === 0}
          onClick={() => onMoveTo(index - 1)}
          aria-label="Subir uma posição"
          title="Subir"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <button
          type="button"
          className={btn}
          disabled={busy || index === total - 1}
          onClick={() => onMoveTo(index + 1)}
          aria-label="Descer uma posição"
          title="Descer"
        >
          <ArrowDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          className={btn}
          disabled={busy || index === total - 1}
          onClick={() => onMoveTo(total - 1)}
          aria-label="Mover para o fim"
          title="Para o fim"
        >
          <ArrowDownToLine className="h-5 w-5" />
        </button>
      </div>
    </li>
  );
}

function Dashboard() {
  const sb = getSupabase();
  const [section, setSection] = useState<Section>("esportes");
  const [photos, setPhotos] = useState<PhotoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [drag, setDrag] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Cartões grandes: só mouse e teclado (no celular o dedo disputa com a rolagem; lá se usa "Ordenar").
  const cardSensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  // Modo Ordenar: a alça captura o toque na hora (sem esperar), mouse e teclado também.
  const listSensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await sb
      .from("photos")
      .select("*")
      .eq("section", section)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) setNotice({ kind: "err", text: `Erro ao carregar: ${error.message}` });
    else setPhotos((data ?? []) as PhotoRow[]);
    setLoading(false);
  }, [sb, section]);

  useEffect(() => {
    load();
  }, [load]);

  const fail = (e: unknown) =>
    setNotice({ kind: "err", text: e instanceof Error ? e.message : "Algo deu errado." });

  const upload = async (files: File[]) => {
    const images = files.filter(
      (f) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name),
    );
    if (images.length === 0) return;
    setBusy(true);
    setNotice(null);
    let nextOrder = photos.reduce((m, p) => Math.max(m, p.sort_order), 0);
    let done = 0;
    const failed: string[] = [];

    for (const file of images) {
      setProgress(`Enviando ${done + 1} de ${images.length}: ${file.name}`);
      try {
        const webp = await toWebp(file);
        const path = `${section}/${crypto.randomUUID()}.webp`;
        const up = await sb.storage
          .from(BUCKET)
          .upload(path, webp, { contentType: "image/webp", cacheControl: "31536000" });
        if (up.error) throw new Error(up.error.message);
        nextOrder += 1;
        const title = niceTitle(file.name);
        const ins = await sb
          .from("photos")
          .insert({ section, title, alt: title, path, sort_order: nextOrder });
        if (ins.error) {
          await sb.storage.from(BUCKET).remove([path]);
          throw new Error(ins.error.message);
        }
        done += 1;
      } catch (e) {
        failed.push(e instanceof Error ? e.message : file.name);
      }
    }

    setProgress(null);
    setBusy(false);
    await load();
    if (done > 0) notifySite();
    if (failed.length)
      setNotice({
        kind: "err",
        text: `${done} enviada(s). Falhou: ${failed.join(" · ")}`,
      });
    else setNotice({ kind: "ok", text: `${done} foto(s) enviada(s) e já aparecendo no banco.` });
  };

  const patch = async (
    photo: PhotoRow,
    changes: Partial<
      Pick<PhotoRow, "title" | "caption" | "alt" | "featured" | "category" | "focus">
    >,
  ) => {
    setPhotos((list) => list.map((p) => (p.id === photo.id ? { ...p, ...changes } : p)));
    const { error } = await sb.from("photos").update(changes).eq("id", photo.id);
    if (error) {
      fail(error);
      load();
    } else notifySite();
  };

  /** Grava a nova ordem: a posição na lista vira o sort_order (1, 2, 3…). */
  const reorder = async (next: PhotoRow[]) => {
    const previous = photos;
    setPhotos(next.map((p, i) => ({ ...p, sort_order: i + 1 })));
    setBusy(true);
    const results = await Promise.all(
      next
        .map((p, i) => ({ p, order: i + 1 }))
        .filter(({ p, order }) => p.sort_order !== order)
        .map(({ p, order }) =>
          sb.from("photos").update({ sort_order: order }).eq("id", p.id).select("id"),
        ),
    );
    const failed = results.find((r) => r.error || (r.data?.length ?? 0) === 0);
    if (failed) {
      setPhotos(previous);
      setNotice({
        kind: "err",
        text:
          failed.error?.message ?? "Não foi possível salvar a nova ordem. Entre de novo e tente.",
      });
    }
    if (!failed) notifySite();
    await load();
    setBusy(false);
  };

  const move = (index: number, dir: -1 | 1) => {
    if (!photos[index + dir]) return;
    reorder(arrayMove(photos, index, index + dir));
  };

  const moveTo = (from: number, to: number) => {
    if (from === to || to < 0 || to >= photos.length) return;
    reorder(arrayMove(photos, from, to));
  };

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const from = photos.findIndex((p) => p.id === active.id);
    const to = photos.findIndex((p) => p.id === over.id);
    if (from < 0 || to < 0) return;
    reorder(arrayMove(photos, from, to));
  };

  const replace = async (photo: PhotoRow, file: File) => {
    setBusy(true);
    setNotice(null);
    setProgress(`Trocando imagem: ${file.name}`);
    try {
      const webp = await toWebp(file);
      const path = `${photo.section}/${crypto.randomUUID()}.webp`;
      const up = await sb.storage
        .from(BUCKET)
        .upload(path, webp, { contentType: "image/webp", cacheControl: "31536000" });
      if (up.error) throw new Error(up.error.message);
      const upd = await sb.from("photos").update({ path }).eq("id", photo.id);
      if (upd.error) {
        await sb.storage.from(BUCKET).remove([path]);
        throw new Error(upd.error.message);
      }
      const old = await sb.storage.from(BUCKET).remove([photo.path]);
      setNotice({
        kind: "ok",
        text:
          old.error || (old.data?.length ?? 0) === 0
            ? `Imagem trocada (${formatBytes(webp.size)}), mas o arquivo antigo não foi removido do armazenamento.`
            : `Imagem trocada (${formatBytes(webp.size)}).`,
      });
    } catch (e) {
      fail(e);
    }
    setProgress(null);
    notifySite();
    await load();
    setBusy(false);
  };

  const remove = async (photo: PhotoRow) => {
    setBusy(true);
    setNotice(null);
    const del = await sb.from("photos").delete().eq("id", photo.id).select("id");
    if (del.error) fail(del.error);
    else if ((del.data?.length ?? 0) === 0)
      setNotice({
        kind: "err",
        text: "Não foi possível apagar (sem permissão). Saia e entre de novo no painel.",
      });
    else {
      const file = await sb.storage.from(BUCKET).remove([photo.path]);
      const fileGone = !file.error && (file.data?.length ?? 0) > 0;
      setNotice({
        kind: fileGone ? "ok" : "err",
        text: fileGone
          ? "Foto apagada."
          : "Foto removida do site, mas o arquivo ficou no armazenamento.",
      });
      notifySite();
    }
    await load();
    setBusy(false);
  };

  const current = SECTIONS.find((s) => s.id === section)!;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-ivory/10 pb-8">
        <div>
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-signature" aria-hidden />
            Painel do studio
          </span>
          <h1 className="text-title mt-4 text-5xl text-ivory sm:text-6xl">
            Fotos do <span className="font-script text-[1.2em] text-signature">site</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
            Ver o site
          </a>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => getSupabase().auth.signOut()}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </header>

      <nav aria-label="Seções" className="mt-8 flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSection(s.id)}
            aria-pressed={s.id === section}
            className={`px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
              s.id === section
                ? "bg-signature text-on-signature"
                : "border border-ivory/15 text-ivory hover:border-signature hover:text-signature"
            }`}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* Envio */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          if (!busy) upload(Array.from(e.dataTransfer.files));
        }}
        className={`mt-8 flex flex-col items-center gap-4 border border-dashed px-6 py-12 text-center transition-colors ${
          drag ? "border-signature bg-signature/5" : "border-ivory/20"
        }`}
      >
        <ImagePlus className="h-8 w-8 text-signature" strokeWidth={1.4} />
        <p className="text-subtitle text-2xl text-ivory">
          Adicionar fotos em <span className="italic">{current.label}</span>
        </p>
        <p className="max-w-md text-sm text-signature">{current.hint}</p>
        <p className="max-w-md text-sm text-stone">
          Arraste as fotos para cá ou escolha no aparelho. Elas são convertidas para WebP e
          reduzidas automaticamente antes de enviar.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          Escolher fotos
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => {
            upload(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        {progress && (
          <p role="status" className="text-sm text-signature">
            {progress}
          </p>
        )}
      </div>

      {notice && (
        <p
          role={notice.kind === "err" ? "alert" : "status"}
          className={`mt-5 border-l-2 px-4 py-3 text-sm ${
            notice.kind === "err"
              ? "border-destructive bg-destructive/10 text-destructive"
              : "border-signature bg-signature/10 text-ivory"
          }`}
        >
          {notice.text}
        </p>
      )}

      {/* Lista */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">
            {loading ? "Carregando…" : `${photos.length} foto(s) em ${current.label}`}
          </p>
          {photos.length > 1 && (
            <button
              type="button"
              onClick={() => setOrdering((v) => !v)}
              aria-pressed={ordering}
              className={`btn btn-sm w-full sm:w-auto ${ordering ? "btn-primary" : "btn-outline"}`}
            >
              {ordering ? <Check className="h-4 w-4" /> : <ListOrdered className="h-4 w-4" />}
              {ordering ? "Concluir ordenação" : "Ordenar fotos"}
            </button>
          )}
        </div>
        {!loading && photos.length === 0 ? (
          <p className="mt-6 text-stone">Nenhuma foto nesta seção ainda. Envie a primeira acima.</p>
        ) : ordering ? (
          <div className="mt-6">
            <p className="border-l-2 border-signature bg-signature/10 px-4 py-3 text-sm text-ivory">
              Segure a alça <GripVertical className="inline h-4 w-4 text-signature" /> e arraste, ou
              use as setas. A ordem é salva na hora. Toque em <strong>Concluir ordenação</strong>{" "}
              quando terminar.
            </p>
            <DndContext
              sensors={listSensors}
              collisionDetection={closestCenter}
              onDragEnd={onDragEnd}
              accessibility={{
                screenReaderInstructions: {
                  draggable:
                    "Para mudar a ordem, aperte espaço, use as setas e aperte espaço de novo para soltar.",
                },
              }}
            >
              <SortableContext
                items={photos.map((p) => p.id)}
                strategy={verticalListSortingStrategy}
              >
                <ul className="mt-4 space-y-3">
                  {photos.map((p, i) => (
                    <ReorderRow
                      key={p.id}
                      photo={p}
                      index={i}
                      total={photos.length}
                      busy={busy}
                      onMoveTo={(to) => moveTo(i, to)}
                    />
                  ))}
                </ul>
              </SortableContext>
            </DndContext>
          </div>
        ) : (
          <DndContext
            sensors={cardSensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
            accessibility={{
              screenReaderInstructions: {
                draggable:
                  "Para mudar a ordem, aperte espaço, use as setas e aperte espaço de novo para soltar.",
              },
            }}
          >
            <SortableContext items={photos.map((p) => p.id)} strategy={rectSortingStrategy}>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {photos.map((p, i) => (
                  <PhotoCard
                    key={p.id}
                    photo={p}
                    index={i}
                    total={photos.length}
                    busy={busy}
                    onChange={(c) => patch(p, c)}
                    onMove={(d) => move(i, d)}
                    onReplace={(f) => replace(p, f)}
                    onDelete={() => remove(p)}
                  />
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function AdminPanel({ url, anonKey }: { url: string; anonKey: string }) {
  const supabaseConfigured = Boolean(url && anonKey);
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) {
      setReady(true);
      return;
    }
    const sb = initSupabase(url, anonKey);
    sb.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    const { data } = sb.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, [supabaseConfigured, url, anonKey]);

  if (!supabaseConfigured)
    return (
      <p className="mx-auto max-w-md px-6 py-24 text-center text-stone">
        O Supabase ainda não está configurado neste ambiente. Falta definir{" "}
        <code>VITE_SUPABASE_URL</code> e <code>VITE_SUPABASE_PUBLISHABLE_KEY</code>.
      </p>
    );

  if (!ready)
    return (
      <div className="grid min-h-[60vh] place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-signature" />
      </div>
    );

  return session ? (
    <Dashboard />
  ) : (
    <div className="grid min-h-[100svh] place-items-center px-5 py-16">
      <LoginForm />
    </div>
  );
}
