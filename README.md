![ORBIT — TWO-BODY PHYSICS LAB](assets/header.svg)

# ORBIT

An interactive browser simulation of normalized two-body gravity using symplectic Euler integration. Explore changes in initial tangential velocity and specific orbital energy.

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

JavaScript syntax check only; numerical accuracy and browser interaction are not covered.

See the Verify workflow.

## Next steps

Add measured performance and an independently reviewed demonstration before claiming production readiness.

---

[JVP / Engineering portfolio](https://github.com/JVP11)
