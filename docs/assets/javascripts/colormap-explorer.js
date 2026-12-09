function cssColor([red, green, blue]) {
  return 'rgb(' + [red, green, blue].map(channel => Math.round(channel * 255)).join(',') + ')';
}

function swatchBackground(palette, categoryCount) {
  // Match the three colors assigned to the actual categories in this network.
  const stops = palette.isScheme
    ? palette.scheme(categoryCount).slice(0, categoryCount).map((color, index) =>
        cssColor(color) + ' ' + (100 * index / categoryCount) + '% ' + (100 * (index + 1) / categoryCount) + '%')
    : Array.from({ length: 33 }, (_, index) => cssColor(palette.interpolate(index / 32)));
  return 'linear-gradient(to right, ' + stops.join(',') + ')';
}

export function createPaletteExplorer(container, collections, initialName, categoryCount) {
  const explorer = document.createElement('div');
  explorer.className = 'helios-colormap-explorer';
  const viewport = document.createElement('div');
  const selected = document.createElement('output');
  selected.textContent = initialName;
  const search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Find a palette or collection';
  search.setAttribute('aria-label', 'Find a palette or collection');
  const list = document.createElement('form');
  list.setAttribute('aria-label', 'Available colormaps');
  const empty = document.createElement('p');
  empty.textContent = 'No matching palettes';
  empty.hidden = true;
  const groups = [];
  for (const [source, palettes] of Object.entries(collections)) {
    const group = document.createElement('fieldset');
    const title = document.createElement('legend');
    title.textContent = source;
    group.append(title);
    const rows = [];
    for (const palette of Object.values(palettes)) {
      const row = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'palette';
      radio.value = palette.name;
      radio.checked = palette.name === initialName;
      const swatch = document.createElement('span');
      swatch.className = 'helios-colormap-swatch';
      swatch.style.backgroundImage = swatchBackground(palette, categoryCount);
      row.append(radio, swatch, palette.name);
      group.append(row);
      const kind = palette.isScheme ? 'scheme' : 'ramp';
      rows.push({ row, key: (source + ' ' + palette.name + ' ' + kind).toLowerCase() });
    }
    list.append(group);
    groups.push({ group, rows });
  }
  list.append(empty);
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    for (const { group, rows } of groups) {
      for (const { row, key } of rows) row.hidden = !key.includes(query);
      group.hidden = rows.every(({ row }) => row.hidden);
    }
    empty.hidden = groups.some(({ group }) => !group.hidden);
  });
  list.addEventListener('change', event => { selected.textContent = event.target.value; });
  explorer.append(viewport, selected, search, list);
  container.append(explorer);
  return { viewport, list };
}
