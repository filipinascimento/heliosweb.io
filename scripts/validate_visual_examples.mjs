#!/usr/bin/env node
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { PNG } = require('pngjs');

const DOCS_SITE = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const SITE_DIR = path.join(DOCS_SITE, 'site');
const OUTPUT_DIR = path.join(DOCS_SITE, 'output', 'playwright');
const TARGETS = [
  { id: 'river', path: '/docs/examples/advanced/river-network/', bodyName: 'trace_tributaries' },
  { id: 'umap-fixed', path: '/docs/examples/helios-web/umap/', bodyName: 'umap_fixed_embedding' },
  { id: 'umap-live', path: '/docs/examples/helios-web/live-umap/', bodyName: 'umap_live_graph' },
  { id: 'edge-width', path: '/docs/examples/helios-web/attributes-mappers/', bodyName: 'edge_width' },
  { id: 'umap-pause', path: '/docs/examples/helios-web/live-umap/', bodyName: 'umap_live_pause' },
  { id: 'umap-edges', path: '/docs/examples/helios-web/umap/', bodyName: 'umap_show_edges' },
  { id: 'umap-labels', path: '/docs/examples/helios-web/live-umap/', bodyName: 'umap_live_labels' },
  { id: 'umap-groups', path: '/docs/examples/helios-web/live-umap/', bodyName: 'umap_live_groups' },
  { id: 'categories', path: '/docs/examples/helios-web/category-colors/', bodyName: 'category_colors' },
  { id: 'legend', path: '/docs/examples/helios-web/category-colors/', bodyName: 'category_legend' },
  { id: 'named-categories', path: '/docs/examples/helios-web/category-colors/', bodyName: 'named_categories' },
  { id: 'find', path: '/docs/examples/helios-web/find-nodes/', bodyName: 'find_nodes' },
  { id: 'select-matches', path: '/docs/examples/helios-web/find-nodes/', bodyName: 'select_matches' },
  { id: 'focus-match', path: '/docs/examples/helios-web/find-nodes/', bodyName: 'focus_match' },
  { id: 'click', path: '/docs/examples/helios-web/interaction-labels/', bodyName: 'node_click' },
  { id: 'character-showcase', path: '/docs/showcases/character-network/', bodyName: 'character_label_showcase' },
  { id: 'karate-club-showcase', path: '/docs/showcases/karate-club/', bodyName: 'karate_club_filter' },
  { id: 'iris-neighborhoods-showcase', path: '/docs/showcases/iris-neighborhoods/', bodyName: 'iris_neighborhood_showcase' },
  { id: 'format-binary', path: '/docs/guides/data-formats/bxnet-zxnet/', bodyName: 'bxnet_zxnet_format_roundtrip', consoleLines: ['BXNet stops: 2', 'ZXNet stops: 2', 'ZXNet first label: Start'] },
  { id: 'format-xnet', path: '/docs/guides/data-formats/xnet/', bodyName: 'xnet_format_roundtrip', consoleLines: ['Restored trails: 1', 'First label: Start'] },
  { id: 'format-gml', path: '/docs/guides/data-formats/gml/', bodyName: 'gml_format_roundtrip', consoleLines: ['Restored trails: 1', 'First label: Start'] },
  { id: 'format-gt', path: '/docs/guides/data-formats/gt/', bodyName: 'gt_format_roundtrip', consoleLines: ['Restored stops: 2', 'Restored trails: 1', 'First label: Start'] },
  { id: 'format-node-link', path: '/docs/guides/data-formats/node-link-json/', bodyName: 'node_link_format_roundtrip', consoleLines: ['Imported stops: 2', 'First external ID: a', 'Links in exported JSON: 1'] },
  { id: 'basic-rendering', path: '/docs/examples/helios-web/basic/', bodyName: 'helios_web_basic_rendering' },
  { id: 'loading-building', path: '/docs/examples/helios-web/attributes-mappers/', bodyName: 'helios_web_loading_building' },
  { id: 'mappers-legends', path: '/docs/examples/helios-web/attributes-mappers/', bodyName: 'helios_web_mappers_legends' },
  { id: 'selection-hover-labels', path: '/docs/examples/helios-web/interaction-labels/', bodyName: 'helios_web_selection_labels' },
  { id: 'layouts', path: '/docs/examples/helios-web/layouts-filters/', bodyName: 'helios_web_layouts' },
  { id: 'filters', path: '/docs/examples/helios-web/layouts-filters/', bodyName: 'helios_web_filters' },
  { id: 'advanced-filter', path: '/docs/examples/helios-web/advanced-apis/', bodyName: 'helios_web_advanced_filter' },
  { id: 'persistence-save-restore', path: '/docs/examples/helios-web/persistence-export/', bodyName: 'helios_web_persistence' },
  { id: 'exporter-figure-output', path: '/docs/examples/helios-web/persistence-export/', bodyName: 'helios_web_exporter' },
  { id: 'directed-edges', path: '/docs/examples/helios-web/directed-edges/', bodyName: 'directed_edges' },
  { id: 'directed-shapes', path: '/docs/examples/helios-web/directed-edges/', bodyName: 'directed_shapes' },
  { id: 'directional-selection', path: '/docs/examples/helios-web/directed-edges/', bodyName: 'directed_selection' },
  { id: 'parallel-offsets', path: '/docs/examples/helios-web/parallel-edges-and-loops/', bodyName: 'parallel_routes' },
  { id: 'clockwise-loops', path: '/docs/examples/helios-web/parallel-edges-and-loops/', bodyName: 'route_loops' },
  { id: 'mapped-labels', path: '/docs/examples/helios-web/mapped-labels/', bodyName: 'mapped_label_contrast' },
  { id: 'editable-svg', path: '/docs/examples/helios-web/persistence-export/', bodyName: 'helios_web_export_svg' },
  { id: 'mobile-touch', path: '/docs/examples/helios-web/mobile-custom/', bodyName: 'helios_web_mobile_touch' },
  { id: 'custom-behavior', path: '/docs/examples/helios-web/mobile-custom/', bodyName: 'helios_web_custom_behavior' },
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.wasm': 'application/wasm',
};

function resolveRequestPath(url) {
  const parsed = new URL(url, 'http://127.0.0.1');
  let pathname = decodeURIComponent(parsed.pathname);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const candidate = path.normalize(path.join(SITE_DIR, pathname));
  if (!candidate.startsWith(SITE_DIR)) return null;
  if (existsSync(candidate)) return candidate;
  const asDirectoryIndex = path.join(candidate, 'index.html');
  return existsSync(asDirectoryIndex) ? asDirectoryIndex : null;
}

export function createStaticServer() {
  return createServer((request, response) => {
    const filePath = resolveRequestPath(request.url ?? '/');
    if (!filePath) {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      response.end('not found');
      return;
    }
    const contentType = MIME_TYPES[path.extname(filePath)] ?? 'application/octet-stream';
    response.writeHead(200, { 'content-type': contentType });
    createReadStream(filePath).pipe(response);
  });
}

export function listen(server) {
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve(`http://127.0.0.1:${address.port}`);
    });
  });
}

export function closeServer(server) {
  return new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
}

export function hasDrawing(bytes) {
  const png = PNG.sync.read(bytes);
  const corner = [
    png.data[0],
    png.data[1],
    png.data[2],
  ];
  let visiblePixels = 0;
  let variedPixels = 0;
  for (let offset = 0; offset < png.data.length; offset += 4) {
    const alpha = png.data[offset + 3];
    if (alpha > 8) visiblePixels += 1;
    const delta = Math.abs(png.data[offset] - corner[0])
      + Math.abs(png.data[offset + 1] - corner[1])
      + Math.abs(png.data[offset + 2] - corner[2]);
    if (alpha > 8 && delta > 30) variedPixels += 1;
  }
  return visiblePixels >= 1000 && variedPixels >= 80;
}

async function main() {
  if (!existsSync(path.join(SITE_DIR, 'index.html'))) {
    throw new Error('Build the website first with `python3 scripts/build_docs.py`.');
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const server = createStaticServer();
  const baseUrl = await listen(server);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const failures = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => {
    if (message.type() !== 'error') return;
    const text = message.text();
    if (text.startsWith('Failed to load resource:')) return;
    failures.push(text);
  });

  try {
    for (const target of TARGETS) {
      const url = `${baseUrl}${target.path}`;
      console.log(`checking ${target.id}`);
      const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
      if (!response?.ok()) {
        throw new Error(`Failed to load ${target.path}: HTTP ${response?.status() ?? 'unknown'}`);
      }
      await page.locator('.mkdocs-sidecode-page-data').waitFor({ state: 'attached', timeout: 30000 });
      const exampleIdsByBodyName = await page.$eval('.mkdocs-sidecode-page-data', (node) => {
        const rawText = node.tagName === 'TEMPLATE'
          ? node.content.textContent
          : node.textContent;
        const text = rawText?.trim();
        if (!text) throw new Error('Sidecode page data is empty.');
        const payload = JSON.parse(text);
        return Object.fromEntries((payload.examples || []).map((example) => [example.bodyName, example.id]));
      });
      const exampleId = exampleIdsByBodyName[target.bodyName];
      if (!exampleId) {
        throw new Error(`Could not find sidecode example bodyName "${target.bodyName}" on ${target.path}.`);
      }
      if (target.consoleLines) {
        const consolePane = page.locator(`[data-sidecode-example="${exampleId}"] [data-role="console"]`);
        await consolePane.scrollIntoViewIfNeeded();
        for (const line of target.consoleLines) {
          await consolePane.getByText(line, { exact: true }).waitFor({ timeout: 15000 });
        }
        console.log(`validated ${target.id}`);
        continue;
      }
      const stageSelector = `[data-sidecode-example="${exampleId}"] [data-role="render"]`;
      const stage = page.locator(stageSelector).first();
      await stage.waitFor({ state: 'visible', timeout: 45000 });
      await page.evaluate((selector) => {
        document.querySelector(selector)?.scrollIntoView({ block: 'center' });
      }, stageSelector);
      const canvas = stage.locator('canvas').first();
      await canvas.waitFor({ state: 'visible', timeout: 45000 });
      await page.waitForTimeout(900);
      const screenshot = path.join(OUTPUT_DIR, `${target.id}.png`);
      const bounds = await canvas.boundingBox();
      if (!bounds) {
        throw new Error(`Could not resolve canvas bounds for ${target.id}.`);
      }
      await page.screenshot({ path: screenshot, clip: bounds });
      if (!hasDrawing(await readFile(screenshot))) throw new Error(target.id + ' screenshot appears blank');
      if (target.id === 'river') {
        // The first confluence joins Pine and Alder. A real click on Mill
        // should replace that selection with Fork, Birch, and Mill.
        const selected = () => [...window.__helios.behavior.selection.state.selectedNodes].sort().join();
        if (await page.evaluate(selected) !== '0,1,2') throw new Error('Expected the incoming streams at Fork');
        const mill = stage.locator('.helios-label-layer text[data-node-id="4"]');
        const point = await mill.evaluate(label => ({
          x: Number(label.dataset.anchorX), y: Number(label.dataset.anchorY),
        }));
        await canvas.click({ position: point });
        await page.waitForFunction(() => [...window.__helios.behavior.selection.state.selectedNodes].sort().join() === '2,3,4');
      }
      if (target.id === 'character-showcase') {
        const selectedLabel = stage.locator('.helios-label-layer text').filter({ hasText: 'Valjean' });
        await selectedLabel.waitFor({ state: 'visible' });
      }
      if (target.id === 'karate-club-showcase') {
        const toggle = stage.getByRole('checkbox', { name: 'Cross-group ties only' });
        await toggle.check();
        await page.waitForFunction(() => {
          const filter = window.__helios.getGraphFilter();
          return filter.enabled && filter.nodeCount === 34 && filter.edgeCount === 11;
        });
        await toggle.uncheck();
        await page.waitForFunction(() => window.__helios.getGraphFilter().edgeCount === 78);
      }
      if (target.id === 'iris-neighborhoods-showcase') {
        const toggle = stage.getByRole('checkbox', { name: 'Show neighborhood edges' });
        await toggle.check();
        await page.waitForFunction(() => window.__helios.edgeOpacityScale() === 0.4);
        await toggle.uncheck();
        await page.waitForFunction(() => window.__helios.edgeOpacityScale() === 0);
      }
      if (target.id === 'umap-pause') {
        await canvas.click({ position: { x: 100, y: 100 } });
        await stage.getByRole('button', { name: 'Run layout' }).click();
        await stage.getByRole('button', { name: 'Pause layout' }).waitFor();
      }
      if (target.id === 'legend') {
        await stage.locator('.helios-legend-row[data-category-value="0"]').click();
        await stage.locator('.helios-legend-row[data-category-value="0"][data-selected="true"]').waitFor();
      }
      if (target.id === 'exporter-figure-output') {
        await stage.locator('img.helios-export-preview').evaluate(image => image.decode());
      }
      if (target.id === 'mapped-labels') {
        const label = stage.locator('.helios-label-layer text[data-node-id="2"]');
        await label.waitFor({ state: 'visible' });
        if (await label.textContent() !== 'Camp' || await label.getAttribute('font-style') !== 'italic') {
          throw new Error('Expected an italic label for the overnight stop');
        }
      }
      if (target.id === 'editable-svg') {
        const image = stage.locator('img.helios-export-preview');
        await image.evaluate(preview => preview.decode());
        const download = stage.getByRole('link', { name: 'Download editable SVG' });
        const svg = await download.evaluate(async link => {
          const source = await (await fetch(link.href)).text();
          const xml = new DOMParser().parseFromString(source, 'image/svg+xml');
          return {
            nodes: xml.querySelectorAll('g[id^="node-"][data-node-id]').length,
            edges: xml.querySelectorAll('g[id^="edge-"][data-edge-id]').length,
            images: xml.querySelectorAll('image').length,
          };
        });
        if (svg.nodes !== 4 || svg.edges !== 3 || svg.images !== 0) {
          throw new Error(`Expected editable SVG geometry, got ${JSON.stringify(svg)}`);
        }
      }
      if (target.id === 'selection-hover-labels' || target.id === 'select-matches') {
        const label = stage.locator('.helios-label-layer text[data-node-id="1"]');
        await label.waitFor({ state: 'visible' });
        const expected = target.id === 'selection-hover-labels' ? 'Guide' : 'Lake';
        if (await label.textContent() !== expected) throw new Error('Expected the label of the selected node');
      }
      console.log(`validated ${target.id}`);
    }

    if (failures.length) {
      throw new Error(`Browser console/page errors:\n${failures.join('\n')}`);
    }
  } finally {
    await browser.close();
    await closeServer(server);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
