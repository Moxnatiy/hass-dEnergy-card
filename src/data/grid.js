// The grid, worked out from what the inverter reports: its power from the
// phases when there are phase sensors, whether it is there from a "grid
// present" sensor or else from the phases' voltage, and whether the inverter
// itself is reachable.

import { toNumber } from "../format.js";

/** Below this a phase has no grid: an outage reads 0 V, a weak grid still 190 V and more. */
export const GRID_VOLTS = 100;

const present = (hass, id) => Boolean(id && hass && hass.states[id]);
const live = (hass, id) => present(hass, id) && !["unavailable", "unknown"].includes(hass.states[id].state);
const number = (hass, id) => (live(hass, id) ? toNumber(hass.states[id].state) : null);
const PHASES = [1, 2, 3];

/** The phases' power sensors that Home Assistant has. */
export const phasePowerIds = (hass, e) => PHASES.map((n) => e[`grid_l${n}`]).filter((id) => present(hass, id));

/** The voltage sensors that tell whether the grid is there: the phases', else the grid's. */
export function voltageIds(hass, e) {
  const phases = PHASES.map((n) => e[`grid_l${n}_voltage`]).filter((id) => present(hass, id));
  if (phases.length) return phases;
  return present(hass, e.grid_voltage) ? [e.grid_voltage] : [];
}

/** The grid's power, + buying: the sum of the phases when there are phase sensors. */
export function gridPower(hass, e) {
  const phases = phasePowerIds(hass, e).map((id) => number(hass, id)).filter((v) => v !== null);
  if (phases.length) return phases.reduce((a, b) => a + b, 0);
  return number(hass, e.grid) ?? 0;
}

/** Whether the grid is there: the "grid present" sensor, else any phase above GRID_VOLTS; null when unknown. */
export function gridPresent(hass, e) {
  if (live(hass, e.grid_connected)) return hass.states[e.grid_connected].state === "on";
  const volts = voltageIds(hass, e).map((id) => number(hass, id)).filter((v) => v !== null);
  return volts.length ? volts.some((v) => v >= GRID_VOLTS) : null;
}

/**
 * The sensor whose history tells the outages: the one configured, else the
 * "grid present" sensor, else the first phase's voltage (its history is read
 * as on above GRID_VOLTS, off below).
 */
export function outageSource(hass, e, configured) {
  if (configured) return configured;
  if (present(hass, e.grid_connected)) return e.grid_connected;
  return voltageIds(hass, e)[0] || "";
}

/** Whether a source's state is "no grid": off, or a voltage below GRID_VOLTS. */
export function sourceOff(hass, id) {
  if (!live(hass, id)) return false;
  const s = hass.states[id].state;
  const v = toNumber(s);
  return v === null ? s === "off" : v < GRID_VOLTS;
}

/**
 * Whether the inverter is reachable: its connection sensor, else whether its
 * main readings are coming in (a data logger that drops out makes them
 * unavailable).
 */
export function inverterOnline(hass, e) {
  if (live(hass, e.connection)) return hass.states[e.connection].state === "on";
  const readings = [e.pv, e.battery, e.battery_soc, e.load, e.grid, ...PHASES.map((n) => e[`grid_l${n}`])].filter((id) => present(hass, id));
  return readings.some((id) => live(hass, id));
}
