// Give the graph its own viewport so adding or wrapping controls resizes the canvas.
export function createExamplePlot(container) {
  const plot = document.createElement('div');
  plot.className = 'helios-example-plot';
  const viewport = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'helios-example-controls';
  plot.append(viewport, controls);
  container.append(plot);

  function button(label, onClick) {
    const element = document.createElement('button');
    element.type = 'button';
    element.textContent = label;
    element.addEventListener('click', onClick);
    controls.append(element);
    return element;
  }

  return { viewport, controls, button };
}
