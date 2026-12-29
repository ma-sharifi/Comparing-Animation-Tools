# Historical and asset references

## Historical scope

The animation represents an approximate Achaemenid imperial extent around 500 BCE, during the early fifth century BCE. Ancient imperial influence, tributary status, and direct administrative control varied by region and date. The polygon in `data/territories.geojson` is an interpretive schematic digitized for this educational benchmark; it is not a boundary survey, and it does not encode modern national borders.

- Rockefeller University, *Empires: Perspectives from Archaeology and History*, Achaemenid map and discussion of satrapies / Royal Road: https://phe.rockefeller.edu/docs/empires_booklet.pdf. Used as a broad reference for extent and the Sardis–Susa road concept; its cartographic boundary is not copied as a precise geospatial source.
- Encyclopaedia Iranica, “Achaemenid Dynasty”: https://www.iranicaonline.org/articles/achaemenid-dynasty/ . Historical overview and chronology context.
- Encyclopaedia Iranica, “Royal Road”: https://www.iranicaonline.org/articles/royal-road . Used to qualify route representation and avoid implying one fully surveyed alignment.
- Cambridge Archaeological Journal (2025), “'Royal' road, 'royal' needs: a GIS-based approach to Achaemenid court logistics between royal capitals of Susa and Persepolis”: https://www.cambridge.org/core/services/aop-cambridge-core/content/view/1E58AC9DA5DBDD355224331E6B7C6CE2/S0003598X25102275a.pdf/royal_road_royal_needs_a_gisbased_approach_to_achaemenid_court_logistics_between_royal_capitals_of_susa_and_persepolis.pdf . Supports treating route lines as corridors/analytical reconstructions rather than known exact alignments.
- UNESCO World Heritage Centre, Pasargadae: https://whc.unesco.org/en/list/1106/ . Location and significance reference.
- UNESCO World Heritage Centre, Persepolis: https://whc.unesco.org/en/list/114/ . Location and significance reference.
- UNESCO World Heritage Centre, Babylon: https://whc.unesco.org/en/list/278/ . Site context reference.

Coordinates in `data/locations.json` are approximate modern site coordinates for visualization, not ancient geodetic measurements. Royal Road routes are illustrative corridors and labeled as such in the data.

## Visual assets

The visual language is generated from local SVG/CSS shapes. The Rive project includes the Montserrat variable font under the SIL Open Font License; the license text is stored in `implementations/rive/project/Montserrat-OFL.txt`. No third-party image, music, narration, web tile, or generative media asset is included. A paper-like texture uses procedural SVG noise; it is original project code.

## Technical documentation reviewed

- Remotion CLI and renderer: https://www.remotion.dev/docs/cli and https://www.remotion.dev/docs/renderer
- Rive editor export: https://rive.app/use-cases/film-tv (editor MP4 export is identified as a paid feature)
- Rive CLI: https://rive.app/docs/cli (native Rive project build, verification, render, and account push)
- Montserrat font and SIL Open Font License: https://github.com/google/fonts/tree/main/ofl/montserrat
- GSAP timeline: https://gsap.com/docs/v3/GSAP/Timeline/
- Manim Community docs: https://docs.manim.community/en/stable/
- HyperFrames rendering guide: https://github.com/heygen-com/hyperframes/blob/main/docs/guides/rendering.mdx
- D3 geographic projections: https://d3js.org/d3-geo
- MapLibre camera animation: https://maplibre.org/maplibre-gl-js/docs/examples/customize-camera-animations/

Versions reviewed on 2026-12-29: Remotion and `@remotion/renderer` 4.0.552; GSAP 3.15.1 (stable; 4.x is beta); D3 7.9.2; MapLibre GL JS 6.23.1; HyperFrames 0.10.81; Manim Community 0.22.1. JavaScript dependencies are exact-pinned in `package.json` and resolved in `pnpm-lock.yaml`. GSAP's standard license and Remotion's separate commercial licensing terms should be reviewed before commercial deployment; MapLibre is BSD-3-Clause and D3 is ISC.
