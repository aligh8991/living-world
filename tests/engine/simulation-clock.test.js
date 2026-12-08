import { describe, expect, it } from "vitest";
import { createSimulationClock } from "../../src/engine/simulation-clock.js";

describe("simulation clock", () => {
  it("starts paused on day one", () => {
    const clock = createSimulationClock();
    expect(clock.isPaused()).toBe(true);
    expect(clock.getDay()).toBe(1);
  });

  it("does not advance while paused", () => {
    const clock = createSimulationClock();
    expect(clock.update(120)).toBe(0);
    expect(clock.getDay()).toBe(1);
  });

  it("advances one day after sixty simulated seconds", () => {
    const clock = createSimulationClock();
    clock.setSpeed(1);
    expect(clock.update(60)).toBe(1);
    expect(clock.getDay()).toBe(2);
  });

  it("supports the configured speed values", () => {
    const clock = createSimulationClock();
    clock.setSpeed(4);
    expect(clock.getSpeed()).toBe(4);
    expect(clock.isPaused()).toBe(false);
  });

  it("rejects unsupported simulation speeds", () => {
    const clock = createSimulationClock();
    expect(() => clock.setSpeed(3)).toThrow(RangeError);
  });
});
