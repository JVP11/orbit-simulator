![ORBIT — TWO-BODY PHYSICS LAB](assets/header.svg)

# ORBIT

An interactive browser simulation of normalized two-body gravity using selectable symplectic Euler or velocity Verlet integration. Explore changes in initial tangential velocity and specific orbital energy.

**Stack:** JavaScript / Canvas · **Stage:** Educational prototype · **Origin:** AI-assisted engineering lab

## Architecture

```text
Initial conditions → integration → trajectory
```

## Quick start

```bash
git clone https://github.com/JVP11/orbit-simulator.git
cd orbit-simulator
```

Open `index.html` in a modern browser.

## Expected behavior

Move the speed slider and select Reset orbit to compare trajectories. No installation is required.

## Constraints & validation

Educational model with a fixed central body, normalized units and finite time steps. Not a real ephemeris or mission planning tool. See the verification section for automated checks; full runtime validation is not recorded. Header graphics illustrate concepts, not measured outputs.

## Verification

[![Verify](https://github.com/JVP11/orbit-simulator/actions/workflows/verify.yml/badge.svg)](https://github.com/JVP11/orbit-simulator/actions/workflows/verify.yml)

JavaScript syntax plus circular-orbit numerical smoke checks; browser interaction is not covered.

See the Verify workflow.

## Numerical integration

Open `index.html` and choose velocity Verlet or symplectic Euler. Reset to compare initial speeds and specific energy. Run `node test_physics.js` to check circular-orbit closure, energy drift and invalid inputs. The central mass is fixed; no multi-body model or physical validation is claimed.

## Next steps

Add measured performance and an independently reviewed demonstration before claiming production readiness.

---

[JVP / Engineering portfolio](https://github.com/JVP11)

## Numerical benchmark

Run `node benchmark.js` to compare symplectic Euler and velocity Verlet over roughly ten normalized circular orbits at three time steps. Outputs include maximum absolute energy drift, step count and elapsed time. Results are measured when the script runs, not prefilled.
