const SECONDS_PER_SIMULATED_DAY = 60;

export function createSimulationClock() {
  let paused = true;
  let speed = 1;
  let day = 1;
  let accumulatedSeconds = 0;

  return {
    update(realDeltaSeconds) {
      if (paused || speed === 0 || realDeltaSeconds <= 0) return 0;

      accumulatedSeconds += realDeltaSeconds * speed;
      let advancedDays = 0;

      while (accumulatedSeconds >= SECONDS_PER_SIMULATED_DAY) {
        accumulatedSeconds -= SECONDS_PER_SIMULATED_DAY;
        day += 1;
        advancedDays += 1;
      }

      return advancedDays;
    },

    setPaused(value) {
      paused = Boolean(value);
    },

    setSpeed(value) {
      if (![0, 1, 2, 4].includes(value)) {
        throw new RangeError("Simulation speed must be one of: 0, 1, 2, 4.");
      }
      speed = value;
      paused = value === 0;
    },

    isPaused() {
      return paused;
    },

    getSpeed() {
      return speed;
    },

    getDay() {
      return day;
    }
  };
}
