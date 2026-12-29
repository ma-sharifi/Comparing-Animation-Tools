# Rive adapter status

This directory records the Rive track. No `.riv` file is checked in because Rive source is authored in the Rive editor; this environment has no editor session or user-provided native project. Creating a similarly named SVG or runtime artifact would misrepresent editability. The official Rive film/TV documentation describes MP4 export in the editor as a paid-plan feature: https://rive.app/use-cases/film-tv .

The shared storyboard, asset library, colors and all timings are ready to be recreated in an editable Rive artboard. Once an editor-authored `.riv` is provided, the runtime adapter should use named artboards/timelines, bind frame/time values at 30 fps, and compare the MP4 export against the same 900-frame contract. Status is `NOT RUN` until a native editable source and export path exist.
