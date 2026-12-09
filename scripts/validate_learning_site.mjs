import assert from 'node:assert/strict';
import { chromium, firefox, webkit } from 'playwright';
import { colormaps } from 'helios-web';
import { createStaticServer, listen, closeServer, hasDrawing } from './validate_visual_examples.mjs';

const server = createStaticServer();
const base = await listen(server);

async function checkHeader(page) {
  const header = page.locator('header.md-header');
  const section = (name) => header.locator('.md-tabs').getByRole('link', { name, exact: true });
  const bounds = () => header.evaluate(el => {
    const rect = el.getBoundingClientRect();
    return [rect.top, rect.height, el.querySelector('.md-logo').getBoundingClientRect().left];
  });

  await page.setViewportSize({ width: 1440, height: 850 });
  await page.goto(base + '/docs/guides/learn/metrics/');
  const before = await bounds();
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForFunction(() => window.scrollY > 100);
  assert.deepEqual(await bounds(), before, 'Desktop header shifted on scroll');
  await section('Examples').click();
  await page.waitForURL('**/docs/examples/');
  const covers = page.locator('article img');
  assert.equal(await covers.count(), 3);
  await covers.evaluateAll(images => Promise.all(images.map(img => img.decode())));
  await section('Developer').click();
  await page.waitForURL('**/docs/guides/developer/graphs-attributes/');
  assert.deepEqual(await bounds(), before, 'Section navigation changed desktop header geometry');
  assert.equal(await header.locator('.md-tabs__item--active').innerText(), 'Developer');

  for (const width of [390, 820]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(base + '/docs/guides/learn/filters/');
    const drawer = header.locator('label[for="__drawer"]');
    await drawer.click();
    await page.waitForFunction(() => document.getElementById('__drawer').checked);
    assert.ok(await page.locator('.md-sidebar--primary').isVisible());
    await page.locator('.md-sidebar--primary').getByRole('link', { name: 'Selection', exact: true }).click();
    await page.waitForURL('**/docs/guides/learn/selection/');
    await page.waitForFunction(() => !document.getElementById('__drawer').checked);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
}

async function checkConsole(page) {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/docs/examples/helios-network/graphs-attributes/');
  const panel = page.locator('.sidecode').filter({ hasText: 'Use chainable attributes' }).first();
  const output = panel.locator('[data-role="console"]');
  await output.getByText(/Third stop/).waitFor();
  await panel.locator('[data-role="header-tab"]').click();
  assert.ok((await panel.locator('[data-role="header-editor"]').innerText()).includes('import'));
  await panel.locator('[data-role="body-tab"]').click();
  const editor = panel.locator('[data-role="body-editor"] .cm-content');
  await editor.fill("console.log('attribute'.repeat(80))");
  await panel.locator('[data-role="run"]').click();
  await output.getByText('attribute'.repeat(80), { exact: true }).waitFor();
  const wrapped = () => output.evaluate(el => {
    const line = el.querySelector('.sidecode__console-line');
    const pane = el.closest('.sidecode__pane--output').getBoundingClientRect();
    const box = el.getBoundingClientRect();
    return el.clientHeight >= 2 * parseFloat(getComputedStyle(line).lineHeight)
      && box.bottom <= pane.bottom + 1 && el.scrollWidth <= el.clientWidth + 1
      && line.getBoundingClientRect().height > 2 * parseFloat(getComputedStyle(line).lineHeight);
  });
  assert.ok(await wrapped(), 'The mobile console should wrap a long unbroken value');
  await page.setViewportSize({ width: 1440, height: 850 });
  assert.ok(await wrapped(), 'The desktop console should wrap a long unbroken value');
}

async function checkEditorCaret(page) {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto(base + '/docs/guides/learn/initialize/');
  const body = page.locator('[data-role="body-editor"]').first();
  const editor = body.locator('.cm-content');
  const caret = body.locator('.cm-cursor-primary');
  for (const theme of ['slate', 'default', 'slate']) {
    if (await page.locator('body').getAttribute('data-md-color-scheme') !== theme) {
      await page.locator('[data-md-component="palette"] label:visible').click();
    }
    await page.waitForFunction(scheme => document.body.dataset.mdColorScheme === scheme, theme);
    await editor.focus();
    await editor.press('Home');
    await caret.waitFor({ state: 'visible' });
    const ink = await body.locator('.cm-editor').evaluate(el => getComputedStyle(el).color);
    assert.equal(await caret.evaluate(el => getComputedStyle(el).borderLeftColor), ink);
    const x = (await caret.boundingBox()).x;
    await editor.press('ArrowRight');
    await page.waitForFunction(x => document.querySelector('.cm-focused .cm-cursor-primary')?.getBoundingClientRect().x > x, x);
  }
}

async function checkPlotFooters(scope) {
  const failures = await scope.locator('.helios-example-controls:not(:empty)').evaluateAll(footers =>
    footers.filter(footer => {
      const canvas = footer.previousElementSibling?.querySelector('canvas');
      if (!canvas) return true;
      const plot = canvas.getBoundingClientRect();
      const bounds = footer.getBoundingClientRect();
      const actions = footer.querySelectorAll('button, input, select, a');
      return plot.height <= 0 || bounds.top < plot.bottom - 1 || [...actions].some(action => {
        const rect = action.getBoundingClientRect();
        return rect.left < bounds.left - 1 || rect.right > bounds.right + 1 ||
          rect.top < bounds.top - 1 || rect.bottom > bounds.bottom + 1;
      });
    }).map(footer => footer.textContent.trim()));
  assert.deepEqual(failures, [], 'Example controls must fit in their row below the canvas');
}

async function checkForceButtons(page) {
  await page.goto(base + '/docs/guides/advanced/layout/');
  const panel = page.locator('.sidecode').filter({ hasText: 'Compare attraction, repulsion, gravity, and link distance' });
  const actions = panel.locator('.helios-example-controls button');
  await actions.first().waitFor();
  assert.equal(await actions.count(), 5);
  for (const width of [1360, 360]) {
    await page.setViewportSize({ width, height: 840 });
    await panel.scrollIntoViewIfNeeded();
    await checkPlotFooters(panel);
    const zoom = await panel.locator('[data-helios-quick-control="zoom-out"]').boundingBox();
    const footer = await panel.locator('.helios-example-controls').boundingBox();
    assert.ok(zoom && zoom.y + zoom.height <= footer.y + 1, 'Zoom controls must fit above the footer');
    await actions.filter({ hasText: 'More repulsion' }).click();
    await actions.filter({ hasText: 'Reset forces' }).click();
  }
}

async function checkLayoutControls(page) {
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  for (const name of ['Repulsion', 'Link distance', 'Attraction', 'Gravity']) {
    const slider = page.getByRole('slider', { name, exact: true });
    const initial = await slider.inputValue();
    await slider.press('ArrowRight');
    const updated = await slider.inputValue();
    assert.ok(Number(updated) > Number(initial), name + ' slider did not advance');
    assert.equal(await slider.locator('..').locator('output').innerText(), updated);
    await slider.press('ArrowLeft');
    assert.equal(await slider.inputValue(), initial);
  }
}

async function checkColormapExplorer(page) {
  const gallery = page.locator('.helios-colormap-explorer');
  const names = Object.values(colormaps).flatMap(collection => Object.keys(collection));
  const radios = gallery.getByRole('radio');
  const values = await radios.evaluateAll(inputs => inputs.map(input => input.value));
  assert.deepEqual(values.sort(), names.sort());
  const search = gallery.getByRole('searchbox');
  for (const name of ['schemeBlues', 'interpolateViridis']) {
    await search.fill(name);
    await gallery.getByRole('radio', { name, exact: true }).check();
    assert.equal(await gallery.locator('output').innerText(), name);
    const config = await page.evaluate(() => {
      const channel = window.__helios.nodeMapper.defaultMapper.getChannel('color');
      return { type: channel.type, colormap: channel.colormap };
    });
    if (name === 'schemeBlues') assert.equal(config.type, 'categorical');
    else assert.equal(config.colormap, name);
  }
  await search.fill('no-such-colormap');
  await gallery.getByText('No matching palettes').waitFor();
  assert.equal(await radios.count(), 0);
}

async function checkInitializationExample(panel, bodyName) {
  const view = panel.locator('[data-role="render"]');
  if (bodyName === 'init_bare') {
    assert.equal(await view.locator('button:visible').count(), 0);
  } else if (bodyName === 'init_zoom') {
    const buttons = await view.locator('[data-helios-quick-control]').evaluateAll(
      elements => elements.map(button => button.dataset.heliosQuickControl).sort());
    assert.deepEqual(buttons, ['helios', 'zoom-in', 'zoom-out']);
  } else if (bodyName === 'init_panels') {
    const names = await view.locator('.helios-ui-panel[data-panel-id]').evaluateAll(
      elements => elements.map(panel => panel.dataset.panelId).sort());
    assert.deepEqual(names, ['helios-ui-layout', 'helios-ui-mappers']);
  } else if (bodyName === 'init_webgl') {
    assert.ok(await view.locator('canvas').first().evaluate(canvas => !!canvas.getContext('webgl2')));
  }
}

async function checkBehaviorLifecycle(page) {
  // The second example adds the detach button to its own readout.
  const panel = page.locator('.sidecode').filter({ hasText: 'Check cleanup by detaching and reattaching' });
  const readout = panel.locator('output');
  const toggle = panel.getByRole('button', { name: /^(Attach|Detach) readout$/ });
  const canvas = panel.locator('[data-role="render"] canvas').first();
  const east = panel.locator('.helios-label-layer text[data-node-id="1"]').first();
  const nodeClick = async () => {
    await east.waitFor({ state: 'visible' });
    const position = await east.evaluate(label => ({
      x: Number(label.dataset.anchorX), y: Number(label.dataset.anchorY),
    }));
    await canvas.click({ position });
  };
  await nodeClick();
  await readout.getByText('Clicked East', { exact: true }).waitFor();
  await toggle.click();
  await nodeClick();
  assert.equal(await readout.textContent(), 'Readout is inactive');
  await toggle.click();
  await nodeClick();
  await readout.getByText('Clicked East', { exact: true }).waitFor();
}

async function checkLiveIris(page) {
  const demo = page.frameLocator('iframe[title="Live UMAP of 150 iris specimens"]');
  const refit = demo.getByRole('button', { name: 'Refit layout' });
  const edges = demo.getByRole('checkbox', { name: 'Show neighbor links' });
  await refit.click();
  await demo.getByRole('button', { name: 'Pause layout' }).click();
  await demo.getByRole('button', { name: 'Run layout' }).waitFor();
  const canvas = demo.locator('#view canvas').first();
  const nodes = await canvas.screenshot();
  assert.ok(hasDrawing(nodes), 'Live UMAP should draw the specimens');
  await edges.check();
  await page.waitForFunction(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)))));
  assert.notDeepEqual(await canvas.screenshot(), nodes, 'Showing neighbor links should change the drawing');
  await edges.uncheck();
  await refit.click();
  await demo.getByRole('button', { name: 'Pause layout' }).waitFor();
}

async function checkLesson(browser, path) {
  const page = await browser.newPage({ viewport: { width: 1360, height: 860 } });
  const failures = [];
  page.on('pageerror', error => failures.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:')) failures.push(message.text());
  });
  page.on('response', response => {
    if (response.url().startsWith(base + '/') && response.status() >= 400) failures.push(response.url());
  });
  try {
    await page.goto(base + path);
    if (path === '/docs/guides/embeddings/umap/') await checkLiveIris(page);
    const panels = await page.locator('.sidecode[data-config]').all();
    for (const panel of panels) {
      const config = JSON.parse(await panel.getAttribute('data-config'));
      await panel.scrollIntoViewIfNeeded();
      if (!config.autorun) await panel.locator('[data-role="run"]').click();
      if (config.render) {
        const canvas = panel.locator('[data-role="render"] canvas').first();
        await canvas.waitFor({ timeout: 20000 });
        let visible = false;
        const start = Date.now();
        while (!visible && Date.now() - start < 8000) visible = hasDrawing(await canvas.screenshot());
        assert.ok(visible, path + ' has a blank canvas in ' + config.title);
        await checkPlotFooters(panel);
        if (path === '/docs/guides/learn/initialize/') await checkInitializationExample(panel, config.bodyName);
      } else if (config.console) {
        await panel.locator('.sidecode__console-line').first().waitFor();
      }
    }
    if (path === '/docs/guides/developer/custom-behaviors/') await checkBehaviorLifecycle(page);
    if (path === '/docs/guides/learn/colormaps/') await checkColormapExplorer(page);
    if (path === '/docs/guides/learn/layout/') await checkLayoutControls(page);
    failures.push(...await page.locator('.sidecode__console-line--error').allTextContents());
    assert.deepEqual(failures, [], path + ' reported runtime or asset errors');
    return panels.length;
  } finally {
    await page.close();
  }
}

try {
  for (const engine of [chromium, firefox, webkit]) {
    const browser = await engine.launch();
    try {
      const page = await browser.newPage();
      await checkHeader(page);
      await checkConsole(page);
      await checkEditorCaret(page);
      await checkForceButtons(page);
      console.log(engine.name() + ' passed desktop navigation, mobile drawer, console wrapping and example controls');
    } finally {
      await browser.close();
    }
  }

  const sitemap = await (await fetch(base + '/docs/sitemap.xml')).text();
  const lessons = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname)
    .filter(path => path === '/docs/guides/' || /^\/docs\/guides\/(learn|advanced|embeddings|developer|data-formats)\//.test(path));
  assert.ok(lessons.includes('/docs/guides/learn/metrics/') && lessons.includes('/docs/guides/embeddings/umap/'));
  const browser = await chromium.launch();
  try {
    let total = 0;
    for (const path of lessons) {
      const count = await checkLesson(browser, path);
      total += count;
      console.log(path + ' ' + count + ' panels');
    }
    console.log(total + ' live panels checked across ' + lessons.length + ' guide pages');
  } finally {
    await browser.close();
  }
} finally {
  await closeServer(server);
}
