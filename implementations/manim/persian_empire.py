from manim import *
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TERRITORIES = json.loads((ROOT / "data/territories.geojson").read_text())
ROUTES = json.loads((ROOT / "data/routes.geojson").read_text())
LOCATIONS = json.loads((ROOT / "data/locations.json").read_text())["locations"]

class PersianEmpire(MovingCameraScene):
    """The common six-scene, 900-frame benchmark in Manim Community Edition."""
    def construct(self):
        self.camera.background_color = "#E8D7B3"
        paper = ImageMobject(str(ROOT / "outputs/manim/assets/parchment.png"))
        paper.stretch_to_fit_width(config.frame_width).stretch_to_fit_height(config.frame_height)
        self.add(paper)
        title = Text("The Persian Empire", font="Georgia", color="#34251B", font_size=48)
        subtitle = Text("From a small kingdom to a vast empire", font="Arial", color="#6E5843", font_size=22)
        intro = VGroup(title, subtitle).arrange(DOWN, buff=0.25)
        self.play(FadeIn(intro, shift=UP * 0.2), run_time=1.5)
        self.wait(2.5)  # 0–4s
        self.play(FadeOut(intro), FadeOut(paper), run_time=0.25)
        self.camera.background_color = "#C3D0C5"

        def xy(p):
            lon, lat = p
            return np.array([(lon - 48.5) / 5.2, (lat - 34) / 4.1, 0])
        def polygon(feature, color, opacity):
            pts = [xy(p) for p in feature["geometry"]["coordinates"][0]]
            return Polygon(*pts, color=color, fill_color=color, fill_opacity=opacity, stroke_width=2)

        empire_feature, persis_feature = TERRITORIES["features"]
        empire = polygon(empire_feature, "#B88A3B", 0.7).set_fill(opacity=0)
        homeland = polygon(persis_feature, "#315E70", 0.8).set_fill(opacity=0)
        pasargadae = next(x for x in LOCATIONS if x["id"] == "pasargadae")
        home_dot = Dot(xy(pasargadae["coordinates"]), color="#34251B", radius=0.07).set_opacity(0)
        home_label = Text("PASARGADAE", font="Arial", color="#34251B", font_size=12).next_to(home_dot, RIGHT, buff=0.1).set_opacity(0)
        home_title = Text("THE PERSIAN HOMELAND", font="Georgia", color="#34251B", font_size=24).to_edge(UP)
        self.play(FadeIn(homeland), run_time=1.25)
        self.play(FadeIn(home_dot), FadeIn(home_label), run_time=0.5)
        self.play(self.camera.frame.animate.scale(0.74).move_to(xy(pasargadae["coordinates"])), run_time=2.0)
        self.play(FadeIn(home_title), run_time=0.25)
        self.wait(0.75)  # scene 2 ends at 9s

        expansion_title = Text("THE EXPANSION OF PERSIA", font="Georgia", color="#34251B", font_size=24).to_edge(UP)
        self.play(FadeOut(home_title), FadeIn(expansion_title), FadeIn(empire), run_time=4.0)
        self.play(self.camera.frame.animate.scale(1.35).move_to(ORIGIN), run_time=2.0)
        self.wait(1.0)  # scene 3 ends at 16s

        self.play(FadeOut(expansion_title), run_time=0.3)
        city_objects = []
        for loc in LOCATIONS:
            if loc["id"] not in ("persepolis", "babylon"):
                continue
            dot = Dot(xy(loc["coordinates"]), color="#34251B", radius=0.07)
            label = Text(loc["label"], font="Arial", color="#34251B", font_size=12).next_to(dot, RIGHT, buff=0.1)
            city_objects += [VGroup(dot, label)]
        self.play(*[FadeIn(c) for c in city_objects], run_time=1.4)
        column_path = ROOT / "assets/illustrations/column.svg"
        column_a = SVGMobject(str(column_path)).scale(0.35).to_corner(DR).shift(UP * 0.8 + LEFT * 1.0)
        column_b = SVGMobject(str(column_path)).scale(0.35).next_to(column_a, RIGHT, buff=0.15)
        self.play(FadeIn(column_a), FadeIn(column_b), run_time=0.8)
        self.wait(3.5)  # scene 4 ends at 22s

        route_objects = []
        for feature in ROUTES["features"]:
            points = [xy(p) for p in feature["geometry"]["coordinates"]]
            route_objects.append(VMobject(color="#8D4C2B", stroke_width=3).set_points_as_corners(points))
        self.play(*[Create(route) for route in route_objects], run_time=3.0)
        self.wait(2.0)  # scene 5 ends at 27s

        closing = Text("The Persian Empire", font="Georgia", color="#34251B", font_size=44)
        self.play(self.camera.frame.animate.scale(1.12).move_to(ORIGIN), FadeOut(column_a), FadeOut(column_b), run_time=1.6)
        self.play(FadeIn(closing), run_time=0.8)
        self.play(FadeOut(*self.mobjects), run_time=0.6)  # scene 6 ends at 30s
