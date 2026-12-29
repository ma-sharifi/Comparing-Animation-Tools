# Technical decisions

## 2026-12-29 — 30 fps integer frame clock

**Decision:** Define exactly 900 frames with half-open scene intervals and use frame number as the sole animation clock.

**Reason:** Integer frames avoid float drift and make browser captures, Remotion, and Manim align. `30s minus one frame` is the final image sample because frame 900 is the exclusive endpoint.

## 2026-12-29 — Historical territory is a sourced schematic

**Decision:** Use an explicitly labeled interpretive polygon and route lines for an Achaemenid-era snapshot around 500 BCE, with references and uncertainty noted in the asset documentation.

**Reason:** Ancient imperial control was not a modern surveyed boundary. A schematic communicates an evidence-based extent without implying modern political borders or false precision.

## 2026-12-29 — Silent baseline

**Decision:** The initial shared master has no audio.

**Reason:** The brief makes audio optional. A shared, unchanged narration/music source is not available; silence keeps timing and audiovisual content comparable across all tools.

## 2026-12-29 — No remote basemap dependency

**Decision:** Use local geographic data for all implementations, including MapLibre.

**Reason:** Remote tiles can change, require network access, introduce licensing obligations, and silently add modern political borders.

## 2026-12-29 — Rive capability is reported honestly

**Decision:** Native Rive authoring/export is conditional on editor access. Keep the adapter status explicit and never call SVG/runtime assets `.riv` source.

**Reason:** Editable native files need the Rive authoring tool; the official editor documentation says MP4 export is a paid-plan feature.

## 2026-12-29 — Do not use generative providers in core run

**Decision:** Provider adapters/configuration are optional and have no implicit API calls.

**Reason:** Paid access is not required for the reproducible programmatic benchmark, and generative video is nondeterministic by nature.
