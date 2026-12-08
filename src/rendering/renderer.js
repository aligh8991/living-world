const BACKGROUND = "#20271f";
const GRID_LINE = "rgba(224, 211, 166, 0.055)";
const TILE_SIZE = 42;

export function createRenderer(canvas) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) throw new Error("Canvas 2D rendering is unavailable.");

  let width = 0;
  let height = 0;
  let pixelRatio = 1;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(bounds.width));
    height = Math.max(1, Math.floor(bounds.height));
    canvas.width = Math.floor(width * pixelRatio);
    canvas.height = Math.floor(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function drawGrid(camera) {
    const centerX = width / 2 + camera.x * camera.zoom;
    const centerY = height / 2 + camera.y * camera.zoom;
    const spacing = TILE_SIZE * camera.zoom;
    const extent = Math.max(width, height) * 1.5;

    context.save();
    context.translate(centerX, centerY);
    context.scale(camera.zoom, camera.zoom);
    context.translate(-centerX / camera.zoom, -centerY / camera.zoom);

    context.strokeStyle = GRID_LINE;
    context.lineWidth = 1 / camera.zoom;
    context.beginPath();

    const startX = Math.floor((-extent - camera.x) / TILE_SIZE) * TILE_SIZE;
    const endX = extent;
    const startY = Math.floor((-extent - camera.y) / TILE_SIZE) * TILE_SIZE;
    const endY = extent;

    for (let x = startX; x <= endX; x += TILE_SIZE) {
      context.moveTo(centerX / camera.zoom + x, centerY / camera.zoom - extent);
      context.lineTo(centerX / camera.zoom + x, centerY / camera.zoom + extent);
    }
    for (let y = startY; y <= endY; y += TILE_SIZE) {
      context.moveTo(centerX / camera.zoom - extent, centerY / camera.zoom + y);
      context.lineTo(centerX / camera.zoom + extent, centerY / camera.zoom + y);
    }
    context.stroke();
    context.restore();
  }

  function drawAmbientGlow() {
    const gradient = context.createRadialGradient(
      width * 0.52, height * 0.46, 10,
      width * 0.52, height * 0.46, Math.max(width, height) * 0.72
    );
    gradient.addColorStop(0, "rgba(151, 145, 91, 0.13)");
    gradient.addColorStop(1, "rgba(10, 14, 11, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, width, height);
  }

  function render({ camera }) {
    context.fillStyle = BACKGROUND;
    context.fillRect(0, 0, width, height);
    drawAmbientGlow();
    drawGrid(camera);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  return {
    render,
    resize,
    destroy() {
      resizeObserver.disconnect();
    }
  };
}
