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
  let pinchStartDistance = 0;
  let pinchStartZoom = zoom;

  const pointers = new Map();

  function notify() {
    onChange({ x, y, zoom });
  }

  function clampZoom(value) {
    return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, value));
  }

  function distance(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function handlePointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();

    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is optional in older mobile browsers.
    }

    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 1) {
      activePointer = event.pointerId;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStartDistance = distance(a, b);
      pinchStartZoom = zoom;
      activePointer = null;
    }
  }

  function handlePointerMove(event) {
    if (!pointers.has(event.pointerId)) return;
    event.preventDefault();

    const previous = pointers.get(event.pointerId);
    const current = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, current);

    if (pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      if (pinchStartDistance > 0) {
        zoom = clampZoom(pinchStartZoom * (distance(a, b) / pinchStartDistance));
        notify();
      }
      return;
    }

    if (event.pointerId === activePointer) {
      x += (current.x - previous.x) / zoom;
      y += (current.y - previous.y) / zoom;
      notify();
    }
  }

  function handlePointerUp(event) {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);

    if (pointers.size === 1) {
      const [remainingId, point] = [...pointers.entries()][0];
      activePointer = remainingId;
      // The remaining finger becomes the new drag origin; no jump.
      pointers.set(remainingId, { x: point.x, y: point.y });
      pinchStartDistance = 0;
      pinchStartZoom = zoom;
    } else {
      activePointer = null;
      pinchStartDistance = 0;
    }

    try {
      if (canvas?.hasPointerCapture?.(event.pointerId)) {
        canvas.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture-release errors after browser cancellation.
    }
  }

  function handleWheel(event) {
    event.preventDefault();
    zoom = clampZoom(zoom * Math.exp(-event.deltaY * ZOOM_FACTOR));
    notify();
  }

  function attach(targetCanvas, changeCallback = () => {}) {
    detach();
    canvas = targetCanvas;
    onChange = changeCallback;
    canvas.style.touchAction = "none";
    canvas.addEventListener("pointerdown", handlePointerDown, { passive: false });
    canvas.addEventListener("pointermove", handlePointerMove, { passive: false });
    canvas.addEventListener("pointerup", handlePointerUp);
    canvas.addEventListener("pointercancel", handlePointerUp);
    canvas.addEventListener("lostpointercapture", handlePointerUp);
    canvas.addEventListener("wheel", handleWheel, { passive: false });
    notify();
  }

  function detach() {
    if (!canvas) return;
    canvas.removeEventListener("pointerdown", handlePointerDown);
    canvas.removeEventListener("pointermove", handlePointerMove);
    canvas.removeEventListener("pointerup", handlePointerUp);
    canvas.removeEventListener("pointercancel", handlePointerUp);
    canvas.removeEventListener("lostpointercapture", handlePointerUp);
    canvas.removeEventListener("wheel", handleWheel);
    pointers.clear();
    activePointer = null;
    pinchStartDistance = 0;
    canvas = null;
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
