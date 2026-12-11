import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const configPath = path.join(process.cwd(), "vercel.json");
let config;
try {
  config = JSON.parse(await readFile(configPath, "utf8"));
} catch {
  console.error("vercel.json with permanent redirects is missing or invalid.");
  process.exit(1);
}

const redirects = new Map((config.redirects ?? []).map((item) => [item.source.replace(/\/$/, ""), item]));
if (config.trailingSlash !== true) {
  console.error("vercel.json must enforce canonical trailing slashes.");
  process.exit(1);
}
const required = new Map([
  ["/preguntas-frecuentes", "/faq/"],
  ["/producto/bota-inyectada-p-p-ref-hibrida-100-libre-de-met", "/producto/bota-inyectada-p-p-ref-hibrida-100-libre-de-metal/"],
  ["/articulos-del-blog", "/articulos/"],
  ["/pol%C3%ADtica-de-privacidad", "/politica_privacidad/"],
  ["/dotacion-empresarial-medellin", "/dotaciones-medellin/"],
  ["/categorias/calzado-de-trabajo", "/categoria/calzado-de-trabajo/"],
  ["/categorias/epp", "/categoria/epp/"],
  ["/categorias/uniformes-de-trabajo", "/categoria/uniformes-de-trabajo/"],
  ["/categorias/hospitalaria", "/categoria/hospitalaria/"],
  ["/categorias/gorros-y-redecillas", "/categoria/gorros-y-redecillas/"],
  ["/categorias/todas-los-productos", "/producto/"],
  ["/zapato-tipo-crocs-ref-219", "/producto/zapato-tipo-crocs-ref-219/"],
  ["/bota-soldador-inyectada", "/producto/bota-soldador-inyectada/"],
  ["/pantal%C3%B3n-epm", "/producto/pantalon-epm/"],
  ["/pava-epm-con-solapa-especiales", "/producto/pava-epm/"],
  ["/camisa-m-c-dril-caqui", "/producto/camisa-dril-caqui-manga-corta/"],
  ["/uniforme-epm-contratista", "/uniformes-epm/"],
  ["/pantal%C3%B3n-en-tela-supervertigo", "/articulos-del-blog/tipos-de-tela-uniformes-de-trabajo/"],
  ["/brazaletes-brigadistas", "/articulos-del-blog/dotacion-para-brigada-de-emergencias/"],
  ["/index.php", "/"],
  ["/hospitalaria.php", "/categoria/hospitalaria/"],
  ["/camisa-dril-epm-01", "/producto/camisa-epm/"],
  ["/categorias/linea-calzado-en-eva-evacol", "/categoria/calzado-de-trabajo/"],
  ["/pol%C3%ADticas/pol%C3%ADtica-de-calidad", "/politica_calidad/"],
  ["/categorias/promocionales", "/categoria/promocionales/"],
  ["/calzado.php", "/categoria/calzado-de-trabajo/"],
]);

// Vercel normalizes extensionless URLs before matching redirect sources strictly.
for (const redirect of config.redirects) {
  if (!path.extname(redirect.source) && !redirect.source.endsWith("/")) {
    throw new Error(`Redirect will miss the normalized URL: ${redirect.source}/`);
  }
  const destinationPath = new URL(redirect.destination, "https://agenciasnacionales.com").pathname;
  await readFile(path.join(process.cwd(), "dist", destinationPath, "index.html"));
}

for (const [source, destination] of required) {
  const redirect = redirects.get(source);
  if (!redirect || redirect.destination !== destination || redirect.permanent !== true) {
    console.error(`Missing permanent redirect: ${source} -> ${destination}`);
    process.exit(1);
  }
}

console.log(`Permanent redirect checks passed: ${required.size}`);
