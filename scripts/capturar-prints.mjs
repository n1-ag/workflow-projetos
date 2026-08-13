#!/usr/bin/env node
/**
 * Capturador de prints do Benchmark (Fase 03) — Playwright + Chromium.
 *
 * Lê um arquivo de alvos (JSON), acessa cada URL em desktop e mobile, e salva
 * as imagens em portal/assets/benchmark/<slug>/. Gera um relatório JSON que o
 * agente `benchmark-analyst` lê para escrever discovery/03-benchmark.md.
 *
 * Uso:
 *   node scripts/capturar-prints.mjs --alvos discovery/.alvos-benchmark.json
 *
 * Opções:
 *   --alvos <arq>      JSON de alvos (padrão: discovery/.alvos-benchmark.json)
 *   --saida <dir>      destino das imagens (padrão: portal/assets/benchmark)
 *   --relatorio <arq>  JSON de saída (padrão: discovery/.prints-benchmark.json)
 *   --dobras <n>       fatias de viewport a capturar no desktop (padrão: 1 = só a 1ª dobra)
 *   --filtro <texto>   captura só alvos cujo slug/concorrente casem com o texto
 *   --png              salva PNG em vez de JPEG (arquivos bem maiores)
 *   --qualidade <n>    qualidade do JPEG (padrão: 78)
 *   --timeout <ms>     timeout de navegação (padrão: 45000)
 *
 * Formato do arquivo de alvos:
 *   {
 *     "viewports": { "desktop": [1440, 900], "mobile": [390, 844] },
 *     "alvos": [
 *       { "concorrente": "Insider Store", "slug": "insider",
 *         "pagina": "Categoria", "url": "https://blog.insiderstore.com.br/category/performance/" }
 *     ]
 *   }
 * (um array puro de alvos também é aceito; "viewports" é opcional)
 */

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

/* ------------------------------------------------------------------ args -- */

function parseArgs(argv) {
  const out = {
    alvos: "discovery/.alvos-benchmark.json",
    saida: "portal/assets/benchmark",
    relatorio: "discovery/.prints-benchmark.json",
    dobras: 1,
    filtro: null,
    png: false,
    qualidade: 78,
    timeout: 45000,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => argv[++i];
    if (a === "--alvos") out.alvos = val();
    else if (a === "--saida") out.saida = val();
    else if (a === "--relatorio") out.relatorio = val();
    else if (a === "--dobras") out.dobras = Math.max(0, parseInt(val(), 10) || 0);
    else if (a === "--filtro") out.filtro = (val() || "").toLowerCase();
    else if (a === "--png") out.png = true;
    else if (a === "--qualidade") out.qualidade = parseInt(val(), 10) || 78;
    else if (a === "--timeout") out.timeout = parseInt(val(), 10) || 45000;
    else if (a === "--help" || a === "-h") { console.log(readFileSync(new URL(import.meta.url)).toString().split("*/")[0]); process.exit(0); }
    else if (a.startsWith("--")) { console.error(`Opção desconhecida: ${a}`); process.exit(2); }
  }
  return out;
}

const opts = parseArgs(process.argv.slice(2));

/* ----------------------------------------------------------- playwright -- */

/** Playwright pode estar local (node_modules) ou global (nvm). Tenta os dois. */
async function carregarPlaywright() {
  const tentativas = ["playwright", "playwright-core"];
  for (const nome of tentativas) {
    try {
      const mod = await import(nome);
      const pw = mod.chromium ? mod : mod.default;
      if (pw?.chromium) return pw;
    } catch { /* tenta o próximo */ }
  }
  try {
    const raizGlobal = execSync("npm root -g", { encoding: "utf8" }).trim();
    for (const nome of tentativas) {
      const alvo = join(raizGlobal, nome, "index.js");
      if (!existsSync(alvo)) continue;
      const mod = await import(pathToFileURL(alvo).href);
      const pw = mod.chromium ? mod : mod.default;
      if (pw?.chromium) return pw;
    }
  } catch { /* cai no erro abaixo */ }
  console.error(
    "Playwright não encontrado.\n" +
    "Instale com:  npm i -D playwright && npx playwright install chromium\n" +
    "(ou globalmente: npm i -g playwright && npx playwright install chromium)"
  );
  process.exit(3);
}

/* --------------------------------------------------------------- helpers -- */

function slugify(txt) {
  return String(txt || "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "").slice(0, 48) || "sem-nome";
}

function lerAlvos(caminho) {
  const abs = resolve(caminho);
  if (!existsSync(abs)) {
    console.error(
      `Arquivo de alvos não encontrado: ${caminho}\n` +
      `Crie-o com o formato documentado no topo deste script.`
    );
    process.exit(4);
  }
  let dados;
  try { dados = JSON.parse(readFileSync(abs, "utf8")); }
  catch (e) { console.error(`JSON inválido em ${caminho}: ${e.message}`); process.exit(4); }

  const viewports = {
    desktop: dados.viewports?.desktop ?? [1440, 900],
    mobile: dados.viewports?.mobile ?? [390, 844],
  };
  const lista = Array.isArray(dados) ? dados : dados.alvos;
  if (!Array.isArray(lista) || !lista.length) {
    console.error(`Nenhum alvo em ${caminho} (esperado array em "alvos").`);
    process.exit(4);
  }
  const alvos = lista.map((a, i) => ({
    concorrente: a.concorrente || a.nome || `Concorrente ${i + 1}`,
    slug: slugify(a.slug || a.concorrente || a.nome),
    pagina: a.pagina || "Página",
    paginaSlug: slugify(a.paginaSlug || a.pagina || "pagina"),
    url: a.url,
  })).filter((a) => {
    if (!a.url) { console.warn(`! alvo sem URL ignorado: ${a.concorrente} / ${a.pagina}`); return false; }
    if (!opts.filtro) return true;
    return (a.slug + " " + a.concorrente).toLowerCase().includes(opts.filtro);
  });
  return { viewports, alvos };
}

const UA_DESKTOP =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const UA_MOBILE =
  "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";

const PADROES_BLOQUEIO =
  /(access denied|acesso negado|forbidden|verifying you are human|checking your browser|are you a robot|captcha|cf-browser-verification|akamai|request unauthorized)/i;

/** Aceita banners de cookie/LGPD para não sujar o print. Silencioso se não achar. */
async function fecharConsentimento(page) {
  const seletoresCss = [
    "#onetrust-accept-btn-handler",
    ".onetrust-close-btn-handler",
    "button[id*='accept' i]",
    "button[class*='accept' i]",
    "[class*='cookie' i] button",
    "[id*='lgpd' i] button",
  ];
  const rotulos = /^(aceitar|aceitar todos|aceitar cookies|concordo|entendi|ok, entendi|prosseguir|continuar|accept|accept all|got it|i agree)$/i;
  try {
    const botao = page.getByRole("button", { name: rotulos }).first();
    if (await botao.isVisible({ timeout: 1500 })) { await botao.click({ timeout: 1500 }); await page.waitForTimeout(400); return true; }
  } catch { /* segue */ }
  for (const sel of seletoresCss) {
    try {
      const el = page.locator(sel).first();
      if (await el.isVisible({ timeout: 400 })) { await el.click({ timeout: 1000 }); await page.waitForTimeout(400); return true; }
    } catch { /* segue */ }
  }
  return false;
}

/** Rola até o fim para disparar lazy-load e volta ao topo. */
async function acordarLazyLoad(page) {
  try {
    await page.evaluate(async () => {
      await new Promise((done) => {
        let y = 0;
        const passo = Math.max(400, window.innerHeight * 0.8);
        const timer = setInterval(() => {
          window.scrollBy(0, passo);
          y += passo;
          if (y >= document.body.scrollHeight || y > 40000) { clearInterval(timer); done(); }
        }, 120);
      });
    });
    await page.waitForTimeout(600);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
  } catch { /* página pode ter travado a rolagem; segue com o que der */ }
}

/** Congela animações/carrosséis para o print não sair borrado. */
const CSS_ESTATICO = `
  *, *::before, *::after { animation: none !important; transition: none !important;
    animation-play-state: paused !important; scroll-behavior: auto !important; }
  video { visibility: hidden !important; }
`;

const LIMITE_ALTURA = 20000; // px — acima disso o PNG/JPEG fica impraticável

/* ------------------------------------------------------------------ main -- */

const { viewports, alvos } = lerAlvos(opts.alvos);
const pw = await carregarPlaywright();

const ext = opts.png ? "png" : "jpg";
const tipoImg = opts.png ? "png" : "jpeg";
const dirSaida = resolve(opts.saida);
mkdirSync(dirSaida, { recursive: true });

let navegador;
try {
  navegador = await pw.chromium.launch({ headless: true, args: ["--disable-dev-shm-usage"] });
} catch (e) {
  console.warn(`Chromium empacotado indisponível (${e.message.split("\n")[0]}); tentando o Chrome do sistema…`);
  navegador = await pw.chromium.launch({ headless: true, channel: "chrome", args: ["--disable-dev-shm-usage"] });
}

const relatorio = {
  gerado_em: new Date().toISOString().slice(0, 10),
  ferramenta: "Playwright + Chromium (headless)",
  viewports,
  saida: opts.saida,
  capturas: [],
};

console.log(`\nCapturando ${alvos.length} alvo(s) × ${Object.keys(viewports).length} viewport(s)…\n`);

for (const alvo of alvos) {
  const registro = {
    concorrente: alvo.concorrente,
    slug: alvo.slug,
    pagina: alvo.pagina,
    url: alvo.url,
    status: "ok",          // ok | bloqueado | erro
    http: null,
    url_final: null,
    titulo: null,
    observacao: null,
    imagens: [],
  };
  const dirAlvo = join(dirSaida, alvo.slug);
  mkdirSync(dirAlvo, { recursive: true });

  for (const [nomeVp, [largura, altura]] of Object.entries(viewports)) {
    const ehMobile = nomeVp === "mobile";
    const ctx = await navegador.newContext({
      viewport: { width: largura, height: altura },
      userAgent: ehMobile ? UA_MOBILE : UA_DESKTOP,
      deviceScaleFactor: 1,
      isMobile: ehMobile,
      hasTouch: ehMobile,
      locale: "pt-BR",
      timezoneId: "America/Sao_Paulo",
      ignoreHTTPSErrors: true,
    });
    const page = await ctx.newPage();

    try {
      const resp = await page.goto(alvo.url, { waitUntil: "domcontentloaded", timeout: opts.timeout });
      registro.http = resp?.status() ?? null;
      registro.url_final = page.url();

      try { await page.waitForLoadState("networkidle", { timeout: 8000 }); } catch { /* rede tagarela; segue */ }
      await fecharConsentimento(page);
      await page.addStyleTag({ content: CSS_ESTATICO }).catch(() => {});
      await acordarLazyLoad(page);

      registro.titulo = (await page.title().catch(() => "")) || null;

      // Detecta muro de bloqueio (Cloudflare/Akamai/captcha) — vira achado de mercado.
      const corpo = (await page.evaluate(() => document.body?.innerText?.slice(0, 3000) || "").catch(() => "")) || "";
      const bloqueado = PADROES_BLOQUEIO.test(corpo) || PADROES_BLOQUEIO.test(registro.titulo || "");
      if (bloqueado) {
        registro.status = "bloqueado";
        registro.observacao = "A página bloqueou o acesso automatizado (WAF/captcha). Registrar como achado de mercado, não como falha da análise.";
      } else if (registro.http && registro.http >= 400) {
        registro.observacao = `A URL respondeu HTTP ${registro.http}. O print mostra a página de erro — declare isso no documento.`;
      }

      const alturaDoc = await page.evaluate(
        () => Math.max(document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0)
      ).catch(() => altura);
      const truncado = alturaDoc > LIMITE_ALTURA;

      const salvar = async (sufixo, extras) => {
        // o viewport entra no nome: sem isso, mobile sobrescreve o print de desktop
        const rel = join(alvo.slug, `${alvo.paginaSlug}-${nomeVp}-${sufixo}.${ext}`);
        const abs = join(dirSaida, rel);
        await page.screenshot({
          path: abs,
          type: tipoImg,
          ...(opts.png ? {} : { quality: opts.qualidade }),
          ...extras,
        });
        const bytes = statSync(abs).size;
        registro.imagens.push({
          viewport: nomeVp,
          tipo: sufixo.includes("dobra") ? "dobra" : "pagina-inteira",
          arquivo: join(opts.saida, rel).replace(/\\/g, "/"),
          largura,
          truncado: sufixo === "completo" ? truncado : false,
          kb: Math.round(bytes / 1024),
        });
        return rel;
      };

      // 1) página inteira (o `clip` é em coordenadas do DOCUMENTO, por isso sempre com fullPage)
      await salvar("completo", truncado
        ? { fullPage: true, clip: { x: 0, y: 0, width: largura, height: LIMITE_ALTURA } }
        : { fullPage: true });

      // 2) dobras (fatias de uma tela) — só no desktop, para não inflar o portal
      if (!ehMobile && opts.dobras > 0 && registro.status === "ok") {
        for (let d = 0; d < opts.dobras; d++) {
          const y = d * altura;
          if (y + 80 > alturaDoc) break;
          await salvar(`dobra${d + 1}`, {
            fullPage: true,
            clip: { x: 0, y, width: largura, height: Math.min(altura, alturaDoc - y) },
          });
        }
      }

      const marca = registro.status === "bloqueado" ? "⊘" : registro.http >= 400 ? "⚠" : "✓";
      console.log(`${marca} ${alvo.concorrente} · ${alvo.pagina} · ${nomeVp} — HTTP ${registro.http ?? "?"}`);
    } catch (e) {
      registro.status = registro.status === "ok" ? "erro" : registro.status;
      registro.observacao = `Falha ao capturar (${nomeVp}): ${e.message.split("\n")[0]}`;
      console.log(`✗ ${alvo.concorrente} · ${alvo.pagina} · ${nomeVp} — ${registro.observacao}`);
    } finally {
      await ctx.close().catch(() => {});
    }
  }

  relatorio.capturas.push(registro);
}

await navegador.close().catch(() => {});

mkdirSync(dirname(resolve(opts.relatorio)), { recursive: true });
writeFileSync(resolve(opts.relatorio), JSON.stringify(relatorio, null, 2) + "\n", "utf8");

const totImg = relatorio.capturas.reduce((n, c) => n + c.imagens.length, 0);
const totKb = relatorio.capturas.reduce((n, c) => n + c.imagens.reduce((m, i) => m + i.kb, 0), 0);
const bloqueados = relatorio.capturas.filter((c) => c.status !== "ok");

console.log(`\n${totImg} imagem(ns) · ${(totKb / 1024).toFixed(1)} MB · em ${opts.saida}/`);
console.log(`Relatório: ${opts.relatorio}`);
if (bloqueados.length) {
  console.log(`\nAtenção — ${bloqueados.length} alvo(s) exigem menção honesta no documento:`);
  for (const b of bloqueados) console.log(`  · ${b.concorrente} / ${b.pagina}: ${b.status} — ${b.observacao}`);
}
console.log("");
