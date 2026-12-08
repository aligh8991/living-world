const MIN_ZOOM = 0.45;
const MAX_ZOOM = 2.5;
const ZOOM_FACTOR = 0.0015;

export function createCamera() {
  let x = 0;
  let y = 0;
  let zoom = 1;
  let canvas = null;
  let onChange = () => {};
  let activePointer = null;
  let lastPointer = { x: 0, y: 0 };
  let pinchStartDistance = null;
  let pinchStartZoom = zoom;

  function notify() {
    onChange({ x, y, zoom });
  }

  function clampZoom(value) {
    return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
  }

  function pointerDistance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  const pointers = new Map();

  function handlePointerDown(event) {
    canvas.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 1) {
      activePointer = event.pointerId;
      lastPointer = { x: event.clientX, y: event.clientY };
    } else if (pointers.size === 2) {
      const [first, second] = [...pointers.values()];
      pinchStartDistance = pointerDistance(first, second);
      pinchStartZoom = zoom;
      activePointer = null;
    }
  }

  function handlePointerMove(event) {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2) {
      const [first, second] = [...pointers.values()];
      const currentDistance = pointerDistance(first, second);
      if (pinchStartDistance > 0) {
        zoom = clampZoom(pinchStartZoom * (currentDistance / pinchStartDistance));
        notify();
      }
      return;
    }

    if (event.pointerId === activePointer) {
      const deltaX = event.clientX - lastPointer.x;
      const deltaY = event.clientY - lastPointer.y;
      x += deltaX / zoom;
      y += deltaY / zoom;
      lastPointer = { x: event.clientX, y: event.clientY };
      notify();
    }
  }

  function handlePointerUp(event) {
    pointers.delete(event.pointerId);
    if (pointers.size === 1) {
      const [remainingId, point] = [...pointers.entries()][0];
      activePointer = remainingId;
      lastPointer = { ...point };
    } else {
      activePointer = null;
      pinchStartDistance = null;
    }
  }

  function handleWheel(event) {
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * ZOOM_FACTOR);
    zoom = clampZoom(zoom * factor);
    notify();
  }

  function attach(targetCanvas, changeCallback = () => {}) {
    canvas = targetCanvas;
    onChange = changeCallback;
    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    notify();
  }

  function detach() {
    if (!canvas) return;
    canvas.removeEventListener("pointerdown", handlePointerDown);
    canvas.removeEventListener("pointermove", handlePointerMove);
    canvas.removeEventListener("pointerup", handlePointerUp);
    canvas.removeEventListener("pointercancel", handlePointerUp);
    canvas.removeEventListener("wheel", handleWheel);
    canvas = null;
    pointers.clear();
  }

  return {
    attach,
    detach,
    getState: () => ({ x, y, zoom }),
    setPosition(nextX, nextY) {
      x = nextX;
      y = nextY;
      notify();
    },
    setZoom(value) {
      zoom = clampZoom(value);
      notify();
    }
  };
}
