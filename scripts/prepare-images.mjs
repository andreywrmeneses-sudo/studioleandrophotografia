/**
 * Prepara as fotos do site: redimensiona, converte para WebP e gera
 * `src/data/photos.generated.json` com largura, altura e um borrão (blur)
 * minúsculo para o carregamento progressivo.
 *
 * Uso:  node scripts/prepare-images.mjs
 * As fontes ficam em ../_fontes-site-novo (Instagram) e no site antigo.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const IG = path.resolve(ROOT, "../_fontes-site-novo/instagram");
const OLD = path.resolve(ROOT, "../studioleandrophotografia/src/assets");
const OUT = path.join(ROOT, "public/photos");
const DATA = path.join(ROOT, "src/data/photos.generated.json");

/** [slug, arquivo de origem, largura máxima] */
const MANIFEST = [
  // ── Instagram @studioleandrophotografia / @lleandrofotos (1440px) ──
  ["ensaio-praia-danca", `${IG}/DepRIDchKY2_0.webp`],
  ["cha-revelacao-fumaca", `${IG}/DepSRTEGqnw_0.webp`],
  ["cha-revelacao-abraco", `${IG}/DepSRTEGqnw_1.webp`],
  ["cha-revelacao-beijo", `${IG}/DerIpdByKbh_0.webp`],
  ["gestante-praia", `${IG}/DepQ2HTsxwS_0.webp`],
  ["gestante-casal", `${IG}/DepQ8ypBzAd_0.webp`],
  ["gestante-detalhe", `${IG}/DepRDw-s7ul_0.webp`],
  ["gestante-sorriso", `${IG}/DerFWq-x_Bf_0.webp`],
  ["gestante-olhar", `${IG}/DerIhHTSlWL_0.webp`],
  ["casamento-aliancas", `${IG}/Dbf6CDNDjgA_0.webp`],
  ["casamento-festa", `${IG}/Dbf6CDNDjgA_1.webp`],
  ["casamento-familia", `${IG}/Dbf8HpBOR76_0.webp`],
  ["casamento-noiva", `${IG}/Dbl02MshJNH_0.webp`],
  ["casamento-casal", `${IG}/Dbl1P9xQ0IX_0.webp`],
  ["casamento-aplausos", `${IG}/DbltwfwsO9J_0.webp`],
  ["casamento-abraco", `${IG}/DbltWIOvRtj_0.webp`],
  // ── banco de fotos do site atual (trabalhos reais do Leandro) ──
  ["casamento-entrada", `${OLD}/casamento-1-4k.webp`],
  ["noiva-chegada", `${OLD}/casamento-4.webp`],
  ["maratona-podio", `${OLD}/maratona-1.webp`],
  ["maratona-juntos", `${OLD}/maratona-2.webp`],
  ["maratona-medalhas", `${OLD}/maratona-3.webp`],
  ["maratona-bracos", `${OLD}/maratona-4.webp`],
  ["maratona-chegada", `${OLD}/maratona-5.webp`],
  ["corrida-esforco", `${OLD}/run-1.webp`],
  ["corrida-alegria", `${OLD}/run-2.webp`],
  ["corrida-superacao", `${OLD}/run-3.webp`],
  ["corrida-ritmo", `${OLD}/run-4.webp`],
  ["corrida-celebracao", `${OLD}/run-5.webp`],
  ["show-noite", `${OLD}/show-1.jpg`, 1800],
  ["show-casal", `${OLD}/show-2.jpg`, 1800],
  ["show-amigos", `${OLD}/show-3.jpg`, 1800],
  ["show-turma", `${OLD}/show-4.jpg`, 2200],
  ["bombeiro", `${OLD}/hero-bombeiro.webp`],
  ["leandro", `${OLD}/leandro.webp`],
];

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(DATA), { recursive: true });

const data = {};
for (const [slug, src, max = 1600] of MANIFEST) {
  const out = path.join(OUT, `${slug}.webp`);
  const img = sharp(src).rotate();
  const meta = await img.metadata();
  const width = Math.min(meta.width, max);
  const info = await img
    .clone()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5, alphaQuality: 90 })
    .toFile(out);
  const blur = await sharp(src).resize(16).webp({ quality: 40 }).toBuffer();
  data[slug] = {
    src: `/photos/${slug}.webp`,
    width: info.width,
    height: info.height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(slug.padEnd(22), `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}

/* logo: a marca vira máscara (pinta com qualquer cor via CSS) */
fs.mkdirSync(path.join(ROOT, "public/brand"), { recursive: true });
await sharp(`${OLD}/logo.webp`).trim().webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(ROOT, "public/brand/logo.webp"));
const logoMeta = await sharp(path.join(ROOT, "public/brand/logo.webp")).metadata();
data.__logo = { src: "/brand/logo.webp", width: logoMeta.width, height: logoMeta.height, blur: "" };

fs.writeFileSync(DATA, JSON.stringify(data, null, 2));
console.log(`\n${Object.keys(data).length} imagens → public/photos e ${path.relative(ROOT, DATA)}`);
