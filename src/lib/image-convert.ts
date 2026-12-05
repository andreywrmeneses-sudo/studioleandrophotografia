/**
 * Converte qualquer imagem do navegador para WebP, reduzindo o tamanho.
 * Roda no aparelho de quem está enviando: o servidor não gasta nada.
 */
const MAX_SIDE = 2000;
const QUALITY = 0.82;

export async function toWebp(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(
      `Não consegui abrir "${file.name}". Use JPG, PNG ou WebP (fotos HEIC do iPhone precisam ser exportadas como JPG).`,
    );
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("O navegador não permitiu converter a imagem.");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", QUALITY),
  );
  if (!blob || blob.type !== "image/webp") {
    throw new Error("Este navegador não exporta WebP. Tente o Chrome, Edge ou Firefox.");
  }
  return blob;
}

export function formatBytes(n: number) {
  return n > 1_000_000 ? `${(n / 1_000_000).toFixed(1)} MB` : `${Math.round(n / 1000)} KB`;
}
