# Content accuracy register

Review date: **2026-07-21**

Read-only source: `C:\Users\survi\Projects\NovaRuntime`

Reviewed source branch: `local-agent-setup`

Reviewed source commit: `cec7d99` (`docs: close prototype playtest shell review`)

This document separates verified current work from long-term direction. It is a content-control aid, not a complete technical specification.

## Canonical public identity

| Item | Canonical value | Website handling |
| --- | --- | --- |
| Public title | Aethercell: Equilibrium | Used in prose and metadata |
| Visual wordmark | Æthercell: Equilibrium | Used in header/hero/footer display |
| Community abbreviation | ACQ | Used only in manifest/operational context where useful |
| Project account | AethercellGame | Used for YouTube and itch.io links |
| Public developer identity | Iteracat | Used on the About page, in the imprint and as a restrained footer attribution |
| Legal operator / responsible person | Mike Rech | Used in the imprint, privacy notice and About context |
| Public contact | contact@aethercellgame.com | Used consistently as a `mailto:` contact |
| Project/studio label | Rech Interactive | Presented only as a project/studio label, not as a separate registered legal entity |
| Former working title | Nova Living RPG | Not presented as a current public name |
| Technical runtime name | NovaRuntime | Used only in internal project documents, not mass-renamed |

## Verified current prototype claims

| Public claim | Evidence reviewed | Accuracy boundary |
| --- | --- | --- |
| Early prototype in development | `docs/900 - Projektstatus.md`, `docs/910 - Roadmap.md` | No completion percentage or release date |
| Local offline profile entry | `garden_lab/profiles.py`, `garden_lab/client.py`, milestone `7434d5d` | Explicitly not an online account, password or cloud service |
| Local tile-based Garden Lab | `garden_lab/client.py`, `garden_lab/model.py`, milestone `acf10a9` | Two-dimensional prototype window, not third-person 3D |
| Real-time world ticks and tile movement | `GardenLabClientAdapter.tick_delay_ms`, `GardenLabApp._schedule`, movement resolver/tests | No camera/zoom claim |
| Early digging, sowing, watering and harvesting | `garden_lab/actions.py`, `garden_lab/runtime.py`, farming tests | Bounded Garden Lab interactions, not a complete farming game |
| Autonomous NPC activity | `garden_lab/ai.py`, Garden Lab tests and implementation report | Early local behavior only; no claim of a fully simulated population |
| Local save and restore | `garden_lab/runtime.py`, `persistence/`, milestone `7b0f4fd` | Local profile-bound checkpoints; no cloud save |
| Local development observation/analytics preparation | `garden_lab/analytics.py`, milestone `4760a61` | Development-only projection from committed events; no external telemetry, backend, export or analytics database |

## Candidate claims rejected or corrected

- **“Third-Person-3D Garden Lab”** — not supported by the reviewed repository. The current visible client is a fixed-size, two-dimensional tile-based Tkinter prototype.
- **“Camera and zoom”** — no current camera/zoom implementation was found in the reviewed Garden Lab client.
- **“Initial art and material integration”** — the repository asset tree contains no actual visual assets. The client draws procedural prototype shapes/colors; the website does not claim production art integration.
- **“Public build available”** — false. The website includes no download or play-now control.
- **“Analytics system”** — too broad. Only a local development observation/summary shell is verified; no external tracking or analytics service exists.
- **“Finished living world”** — false. The broad region and many longer-term systems remain incomplete.

## Aspirational statements

The following may be described only as goals, design direction or intended behavior:

- autonomous actors at wider world scale;
- interacting ecological and resource systems;
- resonance and differentiated world states;
- world activity beyond direct player input;
- player and non-player actors operating under compatible world rules;
- broader regions, social learning, combat, crises and deeper resonance/magic integration.

## Media-label rules

- The supplied landscape is **concept art / conceptual visual reference — not gameplay footage**.
- The two circular images are **branding assets**.
- No image may be called “in-engine” or “current prototype screenshot” unless it is directly captured from the current repository state and the exact frame is approved.
- Dates and prototype versions must be added only when verified and approved for public display.

## Identity boundaries

- `Iteracat` is the confirmed public developer identity.
- `Mike Rech` is the confirmed legal operator and responsible person for the website.
- `Rech Interactive` is the confirmed project/studio label. The website does not describe it as a registered company, separate legal entity or confirmed legal form.
- `AethercellGame` remains the project account name for YouTube and itch.io.
- `SurvivorKeleu` and `MikeACQ` are not used as public developer identities.
