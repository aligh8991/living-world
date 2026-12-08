export const GAME_CONFIG = Object.freeze({
  title: "Living World",
  version: "0.1.0",
  targetOrientation: "landscape",
  rendering: Object.freeze({
    maxDevicePixelRatio: 2,
    minZoom: 0.45,
    maxZoom: 2.5
  }),
  simulation: Object.freeze({
    secondsPerDay: 60,
    allowedSpeeds: Object.freeze([0, 1, 2, 4])
  })
});
