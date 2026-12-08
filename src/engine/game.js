import { createCamera } from "../rendering/camera.js";
import { createRenderer } from "../rendering/renderer.js";
import { createSimulationClock } from "./simulation-clock.js";

export function createGame({ canvas, onStateChange = () => {}, onCameraChange = () => {}, onDayChange = () => {} }) {
  const renderer = createRenderer(canvas);
  const camera = createCamera();
  const clock = createSimulationClock();
  let animationFrameId = null;
  let previousFrameTime = 0;
  let isRunning = false;

  function render() {
    renderer.render({ camera });
  }

  function frame(timestamp) {
    if (!isRunning) return;

    const deltaSeconds = previousFrameTime === 0
      ? 0
      : Math.min((timestamp - previousFrameTime) / 1000, 0.1);

    previousFrameTime = timestamp;
    const advancedDays = clock.update(deltaSeconds);

    if (advancedDays > 0) onDayChange(clock.getDay());
    render();
    animationFrameId = requestAnimationFrame(frame);
  }

  function handleCameraChange() {
    onCameraChange(camera.getState());
    render();
  }

  camera.attach(canvas, handleCameraChange);

  return {
    start() {
      if (isRunning) return;
      isRunning = true;
      previousFrameTime = 0;
      renderer.resize();
      render();
      animationFrameId = requestAnimationFrame(frame);
      onStateChange(this.getState());
    },

    stop() {
      isRunning = false;
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    },

    setPaused(paused) {
      clock.setPaused(paused);
      onStateChange(this.getState());
    },

    setSpeed(speed) {
      clock.setSpeed(speed);
      onStateChange(this.getState());
    },

    getState() {
      return {
        isPaused: clock.isPaused(),
        speed: clock.getSpeed(),
        day: clock.getDay()
      };
    },

    destroy() {
      this.stop();
      camera.detach();
      renderer.destroy();
    }
  };
}
