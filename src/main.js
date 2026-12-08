import "./styles/main.css";
import { createGame } from "./engine/game.js";
import { registerServiceWorker } from "./platform/service-worker.js";

const canvas = document.querySelector("#world-canvas");
const pauseButton = document.querySelector("#pause-button");
const pauseIcon = document.querySelector("#pause-icon");
const speedDescription = document.querySelector("#speed-description");
const dayCounter = document.querySelector("#day-counter");
const cameraReadout = document.querySelector("#camera-readout");
const worldStatusText = document.querySelector("#world-status-text");

if (!(canvas instanceof HTMLCanvasElement)) {
  throw new Error("Required world canvas was not found.");
}

const game = createGame({
  canvas,
  onStateChange(state) {
    pauseIcon.textContent = state.isPaused ? "▶" : "Ⅱ";
    pauseButton.setAttribute("aria-label", state.isPaused ? "Resume simulation" : "Pause simulation");
    pauseButton.title = state.isPaused ? "Resume simulation" : "Pause simulation";
    speedDescription.textContent = state.isPaused
      ? "Simulation paused"
      : `Simulation running at ${state.speed}×`;
    worldStatusText.textContent = state.isPaused ? "WORLD PAUSED" : "WORLD OBSERVING";
  },
  onCameraChange(camera) {
    cameraReadout.textContent =
      `X: ${Math.round(camera.x)} · Y: ${Math.round(camera.y)} · ZOOM: ${Math.round(camera.zoom * 100)}%`;
  },
  onDayChange(day) {
    dayCounter.textContent = String(day).padStart(3, "0");
  }
});

pauseButton.addEventListener("click", () => {
  game.setPaused(!game.getState().isPaused);
});

document.querySelectorAll("[data-speed]").forEach((button) => {
  button.addEventListener("click", () => {
    const speed = Number(button.dataset.speed);
    game.setSpeed(speed);
    document.querySelectorAll("[data-speed]").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
  });
});

game.start();
registerServiceWorker();

if (import.meta.env.DEV) {
  console.info("Living World development build initialized.");
}
