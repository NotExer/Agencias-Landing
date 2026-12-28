import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const homepage = await readFile(path.join(root, "dist/index.html"), "utf8");
const stripTags = (value) => value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const expectedHeadline = "Uniformes, calzado de seguridad y EPP para empresas";
const homepageMain = homepage.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1] ?? "";
if (!homepageMain.includes('href="/dotaciones-medellin/"')) {
  throw new Error("The homepage needs a contextual Medellín link inside its main content.");
}
const headings = [...homepage.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map((match) => stripTags(match[1]));
if (headings.length !== 1 || headings[0] !== expectedHeadline) {
  console.error(`Homepage must have exactly one search-focused H1: ${expectedHeadline}`);
  process.exit(1);
}

const firstSlideStart = homepage.indexOf('data-slide="0"');
const secondSlideStart = homepage.indexOf('data-slide="1"', firstSlideStart);
const firstSlide = homepage.slice(firstSlideStart, secondSlideStart);
if (firstSlideStart === -1 || secondSlideStart === -1 || !firstSlide.includes("https://wa.me/573042351036")) {
  console.error("The visible first slide is missing a direct WhatsApp quote link.");
  process.exit(1);
}

if (!stripTags(firstSlide).includes("Cotizar por WhatsApp")) {
  console.error("The visible first slide is missing the primary conversion CTA.");
  process.exit(1);
}

const jsonLdBlocks = [...homepage.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
const localBusiness = jsonLdBlocks.find((item) =>
  Array.isArray(item["@type"])
    ? item["@type"].includes("LocalBusiness")
    : item["@type"] === "LocalBusiness",
);
if (!localBusiness) {
  console.error("Homepage is missing LocalBusiness structured data.");
  process.exit(1);
}
if (localBusiness.telephone !== "+573042351036") {
  console.error("LocalBusiness structured data has an invalid telephone number.");
  process.exit(1);
}
if (localBusiness.address?.addressLocality !== "Envigado" || localBusiness.address?.addressRegion !== "Antioquia") {
  console.error("LocalBusiness structured data is missing the local address.");
  process.exit(1);
}
if (!homepage.includes("<title>Dotaciones Empresariales, Calzado y EPP | Agencias Nacionales</title>")) {
  console.error("Homepage title is not aligned with the primary commercial intent.");
  process.exit(1);
}

const medellinLandingPath = path.join(root, "dist/dotaciones-medellin/index.html");
let medellinLanding;
try {
  medellinLanding = await readFile(medellinLandingPath, "utf8");
} catch {
  console.error("The dotaciones Medellín landing page was not built.");
  process.exit(1);
}
const medellinHeadings = [...medellinLanding.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)]
  .map((match) => stripTags(match[1]));
if (medellinHeadings.length !== 1 || medellinHeadings[0] !== "Dotaciones empresariales en Medellín") {
  console.error("The dotaciones Medellín page must have one intent-matched H1.");
  process.exit(1);
}
if (!medellinLanding.includes("<title>Dotaciones en Medellín: Uniformes, Calzado y EPP | Desde 1969</title>")) {
  console.error("The dotaciones Medellín page has the wrong title.");
  process.exit(1);
}
if (!medellinLanding.includes('rel="canonical" href="https://agenciasnacionales.com/dotaciones-medellin/"')) {
  console.error("The dotaciones Medellín page has the wrong canonical URL.");
  process.exit(1);
}
if (!medellinLanding.includes("https://wa.me/573042351036")) {
  console.error("The dotaciones Medellín page is missing a WhatsApp quote CTA.");
  process.exit(1);
}
if (!medellinLanding.includes('href="/contacto/"') || !medellinLanding.includes("Enviar estos datos")) {
  console.error("The dotaciones Medellín quote checklist needs a clear next action.");
  process.exit(1);
}
const medellinJsonLd = [...medellinLanding.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
if (!medellinJsonLd.some((item) => item["@type"] === "Service" && item.areaServed?.name === "Medellín")) {
  console.error("The dotaciones Medellín page is missing local Service structured data.");
  process.exit(1);
}

const colombiaLandingPath = path.join(root, "dist/dotaciones-empresariales-colombia/index.html");
let colombiaLanding;
try {
  colombiaLanding = await readFile(colombiaLandingPath, "utf8");
} catch {
  console.error("The dotaciones Colombia landing page was not built.");
  process.exit(1);
}
const colombiaHeadings = [...colombiaLanding.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)]
  .map((match) => stripTags(match[1]));
if (colombiaHeadings.length !== 1 || colombiaHeadings[0] !== "Dotaciones empresariales para compañías en Colombia") {
  console.error("The dotaciones Colombia page must have one intent-matched H1.");
  process.exit(1);
}
if (!colombiaLanding.includes("<title>Dotaciones Empresariales en Colombia | Uniformes, Calzado y EPP</title>")) {
  console.error("The dotaciones Colombia page has the wrong title.");
  process.exit(1);
}
if (!colombiaLanding.includes('rel="canonical" href="https://agenciasnacionales.com/dotaciones-empresariales-colombia/"')) {
  console.error("The dotaciones Colombia page has the wrong canonical URL.");
  process.exit(1);
}
const colombiaJsonLd = [...colombiaLanding.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
if (!colombiaJsonLd.some((item) => item["@type"] === "Service" && item.areaServed?.name === "Colombia")) {
  console.error("The dotaciones Colombia page is missing national Service structured data.");
  process.exit(1);
}

async function checkEppLanding({ route, title, heading, area }) {
  let html;
  try {
    html = await readFile(path.join(root, `dist/${route}/index.html`), "utf8");
  } catch {
    console.error(`The ${route} landing page was not built.`);
    process.exit(1);
  }
  const headings = [...html.matchAll(/<h1\b[^>]*>(.*?)<\/h1>/gs)].map((match) => stripTags(match[1]));
  if (headings.length !== 1 || headings[0] !== heading) {
    console.error(`The ${route} page must have one intent-matched H1.`);
    process.exit(1);
  }
  if (!html.includes(`<title>${title}</title>`)) {
    console.error(`The ${route} page has the wrong title.`);
    process.exit(1);
  }
  if (!html.includes(`rel="canonical" href="https://agenciasnacionales.com/${route}/"`)) {
    console.error(`The ${route} page has the wrong canonical URL.`);
    process.exit(1);
  }
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map((match) => JSON.parse(match[1]));
  if (!jsonLd.some((item) => item["@type"] === "Service" && [item.areaServed].flat().some((place) => place?.name === area))) {
    console.error(`The ${route} page is missing Service structured data for ${area}.`);
    process.exit(1);
  }
  if (!html.includes("https://wa.me/573042351036")) {
    console.error(`The ${route} page is missing a WhatsApp quote CTA.`);
    process.exit(1);
  }
}

await checkEppLanding({
  route: "epp-colombia",
  title: "EPP Colombia | Elementos de Protección Personal para Empresas",
  heading: "Elementos de protección personal para empresas en Colombia",
  area: "Colombia",
});
await checkEppLanding({
  route: "epp-medellin",
  title: "EPP en Medellín para Empresas | Agencias Nacionales",
  heading: "Elementos de protección personal en Medellín",
  area: "Medellín",
});

await checkEppLanding({
  route: "pantalones-de-dotacion",
  title: "Pantalones de Dotación en Medellín | Dril y Jean para Empresas",
  heading: "Pantalones y jeans de dotación para empresas en Medellín",
  area: "Medellín",
});

await checkEppLanding({
  route: "batas-de-laboratorio",
  title: "Batas de Laboratorio para Empresas | Manga Larga y Corta",
  heading: "Batas de laboratorio para empresas en Medellín y Colombia",
  area: "Medellín",
});

await checkEppLanding({
  route: "camisas-de-dotacion",
  title: "Camisas de Dotación en Medellín | Dril, Oxford e Índigo",
  heading: "Camisas de dotación para empresas en Medellín",
  area: "Medellín",
});

for (const route of [
  "dotaciones-medellin",
  "dotaciones-empresariales-colombia",
  "epp-colombia",
  "epp-medellin",
]) {
  if (!homepage.includes(`href="/${route}/"`)) {
    console.error(`Homepage is missing an internal link to /${route}/.`);
    process.exit(1);
  }
}

const contactPage = await readFile(path.join(root, "dist/contacto/index.html"), "utf8");
for (const fieldName of ["name", "company", "email", "phone", "message"]) {
  if (!contactPage.includes(`name="${fieldName}"`)) {
    console.error(`The quote form is missing the ${fieldName} field name.`);
    process.exit(1);
  }
}
if (!contactPage.includes('id="quote-form"') || !contactPage.includes('data-quote-form')) {
  console.error("The contact page is missing the functional quote form hook.");
  process.exit(1);
}
for (const fieldId of ["quote-name", "quote-company", "quote-email", "quote-phone", "quote-message"]) {
  if (!contactPage.includes(`for="${fieldId}"`) || !contactPage.includes(`id="${fieldId}"`)) {
    console.error(`The quote form is missing an accessible label for ${fieldId}.`);
    process.exit(1);
  }
}
const contactSource = await readFile(path.join(root, "src/pages/contacto.astro"), "utf8");
if (!contactSource.includes("contact_form_whatsapp")) {
  console.error("The quote form is missing the GA4 generate_lead event.");
  process.exit(1);
}
if (!contactSource.includes('"contact_form_submit"')) {
  console.error("The quote form is missing its dedicated GA4 contact_form_submit event.");
  process.exit(1);
}

const layoutSource = await readFile(path.join(root, "src/scripts/analytics.ts"), "utf8");
for (const eventName of ["whatsapp_click", "phone_click", "email_click"]) {
  if (!layoutSource.includes(`"${eventName}"`)) {
    console.error(`Global conversion tracking is missing the ${eventName} event.`);
    process.exit(1);
  }
}

const navbarSource = await readFile(path.join(root, "src/components/Navbar.astro"), "utf8");
if (!navbarSource.includes('"add_to_quote"')) {
  console.error("Quote-cart tracking is missing the add_to_quote event.");
  process.exit(1);
}

const cartSource = await readFile(path.join(root, "src/pages/carrito.astro"), "utf8");
if (!cartSource.includes('"begin_quote"')) {
  console.error("Quote-cart tracking is missing the begin_quote event.");
  process.exit(1);
}

const sitemap = await readFile(path.join(root, "dist/sitemap-0.xml"), "utf8");
if (sitemap.includes("https://agenciasnacionales.com/carrito/")) {
  console.error("The noindex cart page must not be included in the sitemap.");
  process.exit(1);
}

const sampleProduct = await readFile(
  path.join(root, "dist/producto/zapato-tipo-crocs-ref-219/index.html"),
  "utf8",
);
const sampleProductJsonLd = [...sampleProduct.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
if (sampleProductJsonLd.some((item) => item["@type"] === "Product")) {
  console.error("Product structured data without an Offer, Review, or AggregateRating must not be published.");
  process.exit(1);
}
if (!sampleProductJsonLd.some((item) => item["@type"] === "BreadcrumbList")) {
  console.error("Product pages must retain BreadcrumbList structured data.");
  process.exit(1);
}

const articlePage = await readFile(
  path.join(root, "dist/articulos-del-blog/como-elegir-calzado-de-trabajo-comodo-jornadas-largas/index.html"),
  "utf8",
);
const articleJsonLd = [...articlePage.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
if (!articleJsonLd.some((item) => item["@type"] === "BlogPosting")) {
  console.error("Article pages are missing BlogPosting structured data.");
  process.exit(1);
}
for (const href of ["/dotaciones-empresariales-colombia/", "/categoria/calzado-de-trabajo/", "/epp-colombia/"]) {
  if (!articlePage.includes(`href="${href}"`)) {
    console.error(`Article pages are missing the commercial internal link ${href}.`);
    process.exit(1);
  }
}

const lawArticle = await readFile(
  path.join(root, "dist/articulos-del-blog/ley-dotacion-colombia-quien-tiene-derecho-fechas-entrega/index.html"),
  "utf8",
);
if (!lawArticle.includes("<title>Ley de dotación 2026: quién tiene derecho, fechas y bonos</title>")) {
  console.error("The ley de dotación article has the wrong title.");
  process.exit(1);
}
const lawJsonLd = [...lawArticle.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map((match) => JSON.parse(match[1]));
const lawFaq = lawJsonLd.find((item) => item["@type"] === "FAQPage");
if (!lawFaq || lawFaq.mainEntity.length < 3) {
  console.error("The ley de dotación article is missing FAQPage structured data.");
  process.exit(1);
}
const lawBody = stripTags(lawArticle.match(/<article\b[^>]*>(.*?)<\/article>/s)?.[1] ?? "");
for (const question of lawFaq.mainEntity) {
  if (!lawBody.includes(question.name)) {
    console.error(`FAQ structured data must match a visible question: ${question.name}`);
    process.exit(1);
  }
}
const answerBoxIndex = lawArticle.indexOf("data-answer-box");
const firstBodyHeading = lawArticle.indexOf("¿Qué es la dotación laboral?");
if (answerBoxIndex === -1 || firstBodyHeading === -1 || answerBoxIndex > firstBodyHeading) {
  console.error("The ley de dotación article needs the short answer above the body.");
  process.exit(1);
}
if (!lawArticle.includes("data-seasonal-cta") || !lawArticle.includes("Cotiza la dotación de diciembre")) {
  console.error("The ley de dotación article is missing the December quote CTA.");
  process.exit(1);
}

const lawPath = "/articulos-del-blog/ley-dotacion-colombia-quien-tiene-derecho-fechas-entrega/";
const decemberPath = "/articulos-del-blog/planear-compra-dotacion-diciembre/";
if (!lawArticle.includes('id="bono-de-dotacion"')) {
  console.error("The ley de dotación article is missing the #bono-de-dotacion section anchor.");
  process.exit(1);
}
const earlyCtaIndex = lawArticle.indexOf("data-early-cta");
if (earlyCtaIndex === -1 || earlyCtaIndex > firstBodyHeading || !lawArticle.slice(earlyCtaIndex, earlyCtaIndex + 2000).includes("https://wa.me/573042351036")) {
  console.error("The ley de dotación article needs a WhatsApp quote CTA above the body.");
  process.exit(1);
}

const builtHtml = (route) => readFile(path.join(root, "dist", route, "index.html"), "utf8");
const hasBuiltPage = async (href) => builtHtml(href.split("#")[0]).then(() => true, () => false);
const relatedBlock = (html) => html.match(/<nav\b[^>]*data-related-links[^>]*>(.*?)<\/nav>/s)?.[1] ?? "";
const hrefsWith = (html, marker) =>
  [...html.matchAll(new RegExp(`<a\\b[^>]*href="([^"]+)"[^>]*${marker}`, "g"))].map((match) => match[1]);

const articleSlugs = await readdir(path.join(root, "dist/articulos-del-blog"));
for (const slug of articleSlugs) {
  const block = relatedBlock(await builtHtml(`articulos-del-blog/${slug}`));
  const relatedArticles = hrefsWith(block, "data-related-article");
  const relatedProducts = hrefsWith(block, "data-related-product");
  if (relatedArticles.length < 2 || relatedArticles.length > 4 || relatedProducts.length < 2 || relatedProducts.length > 3) {
    console.error(`Article ${slug} needs 2–4 related articles and 2–3 product links (has ${relatedArticles.length} and ${relatedProducts.length}).`);
    process.exit(1);
  }
  if (relatedArticles.includes(`/articulos-del-blog/${slug}/`)) {
    console.error(`Article ${slug} links to itself in its related block.`);
    process.exit(1);
  }
  for (const href of [...relatedArticles, ...relatedProducts]) {
    if (!(await hasBuiltPage(href))) {
      console.error(`Article ${slug} has a related link to a page that was not built: ${href}`);
      process.exit(1);
    }
  }
}

const homepageFeatured = homepage.match(/<section id="blog"[^>]*>(.*?)<\/section>/s)?.[1] ?? "";
for (const href of [lawPath, decemberPath]) {
  if (!homepageFeatured.includes(`href="${href}"`)) {
    console.error(`Homepage "Artículos destacados" is missing ${href}.`);
    process.exit(1);
  }
}
for (const route of [
  "dotaciones-medellin",
  "dotaciones-empresariales-colombia",
  "calzado-de-dotacion",
  "camisas-de-dotacion",
  "epp-medellin",
  "epp-colombia",
]) {
  const html = await builtHtml(route);
  const legalLinks = html.match(/<p\b[^>]*data-ley-links[^>]*>(.*?)<\/p>/s)?.[1] ?? "";
  for (const href of [`${lawPath}#bono-de-dotacion`, decemberPath]) {
    if (!legalLinks.includes(`href="${href}"`)) {
      console.error(`/${route}/ is missing the pre-quote link to ${href}.`);
      process.exit(1);
    }
  }
}
for (const slug of [
  "acta-entrega-dotacion-epp-empresa",
  "planear-compra-dotacion-diciembre",
  "cada-cuanto-renovar-uniformes-calzado-epp-empresa",
  "checklist-dotacion-nuevos-ingresos-empresa",
]) {
  const related = hrefsWith(relatedBlock(await builtHtml(`articulos-del-blog/${slug}`)), "data-related-article");
  if (!related.includes(lawPath)) {
    console.error(`Article ${slug} must link to the ley de dotación article.`);
    process.exit(1);
  }
}

const ogPages = ["", "dotaciones-medellin", "camisas-de-dotacion", "epp-medellin", "categoria/epp", "producto/zapato-tipo-crocs-ref-219", "articulos-del-blog/acta-entrega-dotacion-epp-empresa", "404.html"];
for (const route of ogPages) {
  const html = route.endsWith(".html")
    ? await readFile(path.join(root, "dist", route), "utf8")
    : await builtHtml(route);
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? "";
  if (!/\.(jpe?g|png)$/i.test(ogImage)) {
    console.error(`/${route} needs a JPG or PNG og:image for link previews (has "${ogImage}").`);
    process.exit(1);
  }
}
if (!jsonLdBlocks.some((item) => item.logo?.endsWith(".png") && item.image?.endsWith(".jpg"))) {
  console.error("Organization structured data needs a PNG logo and a JPG image.");
  process.exit(1);
}

const lawLastmod = sitemap.match(new RegExp(`<loc>https://agenciasnacionales.com${lawPath}</loc><lastmod>([^<]+)</lastmod>`))?.[1];
if (!lawLastmod) {
  console.error("The sitemap needs lastmod for articles.");
  process.exit(1);
}

const indexNowKeys = (await readdir(path.join(root, "public"))).filter((name) => /^[a-f0-9]{32}\.txt$/.test(name));
if (indexNowKeys.length !== 1 || (await readFile(path.join(root, "public", indexNowKeys[0]), "utf8")).trim() !== indexNowKeys[0].slice(0, -4)) {
  console.error("public/ needs exactly one IndexNow key file whose content matches its name.");
  process.exit(1);
}

console.log("Homepage and landing-page SEO/CRO checks passed.");
