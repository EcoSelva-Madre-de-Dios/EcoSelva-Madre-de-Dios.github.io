"""Genera una vista estática a partir de los trazados SVG del Atlas regional."""

from copy import deepcopy
from pathlib import Path
from xml.etree import ElementTree as ET
import sys


ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "datos/presentacion/mapa-base.svg"
PROVINCES = ROOT / "datos/presentacion/provincias.svg"
OUTPUT = ROOT / "images/mapas/atlas-regional-vista.svg"
SVG = "{http://www.w3.org/2000/svg}"


def render():
    base = ET.parse(BASE).getroot()
    provinces = ET.parse(PROVINCES).getroot()
    boundary = base.find(f"{SVG}path[@class='selva-territorio-limite']")
    province_layer = provinces.find(f"{SVG}g[@data-territorio-overlay='provincias']")
    if boundary is None or province_layer is None:
        raise ValueError("La base del Atlas requiere el límite departamental y la capa provincial.")
    province_paths = province_layer.findall(f"{SVG}path")
    if provinces.get("viewBox") != base.get("viewBox") or len(province_paths) != 3:
        raise ValueError("La vista del Atlas requiere tres provincias en la extensión del mapa base.")

    ET.register_namespace("", SVG[1:-1])
    preview = ET.Element(f"{SVG}svg", {
        "width": "600", "height": "510", "viewBox": base.attrib["viewBox"],
        "role": "img", "aria-labelledby": "titulo descripcion",
    })
    ET.SubElement(preview, f"{SVG}title", id="titulo").text = "Madre de Dios y sus provincias"
    ET.SubElement(preview, f"{SVG}desc", id="descripcion").text = (
        "Vista estática de referencia del Atlas regional con el contorno departamental, "
        "las provincias de Tahuamanu, Manu y Tambopata, y los territorios colindantes."
    )

    definitions = ET.SubElement(preview, f"{SVG}defs")
    ET.SubElement(definitions, f"{SVG}path", {
        "id": "limite", "d": boundary.attrib["d"], "fill-rule": boundary.attrib["fill-rule"],
    })
    clip = ET.SubElement(definitions, f"{SVG}clipPath", id="recorte")
    ET.SubElement(clip, f"{SVG}use", href="#limite")
    ET.SubElement(preview, f"{SVG}rect", width="600", height="510", fill="#f7f5ef")
    ET.SubElement(preview, f"{SVG}use", href="#limite", fill="#e2ebdc")

    lines = ET.SubElement(preview, f"{SVG}g", {
        "clip-path": "url(#recorte)", "fill": "none", "stroke": "#65766b",
        "stroke-width": "1.8", "stroke-linejoin": "round",
    })
    for path in province_paths:
        lines.append(deepcopy(path))

    ET.SubElement(preview, f"{SVG}use", {
        "href": "#limite", "fill": "none", "stroke": "#123d30",
        "stroke-width": "2.4", "stroke-linejoin": "round",
    })
    for name, color, size, weight in (
        ("provincias-nombres", "#123d30", "19", "700"),
        ("colindantes", "#4a5950", "18", "400"),
        ("orientacion", "#123d30", "17", "700"),
    ):
        source = base.find(f"{SVG}g[@class='selva-territorio-{name}']")
        if source is None:
            raise ValueError(f"Falta el grupo de referencia del Atlas: {name}.")
        labels = ET.SubElement(preview, f"{SVG}g", {
            "fill": color, "font-family": "Arial, sans-serif",
            "font-size": size, "font-weight": weight,
            "paint-order": "stroke", "stroke": "#f7f5ef", "stroke-width": "2",
            "stroke-linejoin": "round",
        })
        for element in source:
            copy = deepcopy(element)
            if name == "provincias-nombres" and copy.text:
                copy.text = copy.text.title()
            labels.append(copy)

    ET.indent(preview, space="  ")
    return ET.tostring(preview, encoding="unicode") + "\n"


def check_generated():
    if not OUTPUT.is_file() or OUTPUT.read_text(encoding="utf-8") != render():
        raise ValueError("Vista del Atlas desactualizada: ejecuta herramientas/generar_vista_atlas.py.")


if __name__ == "__main__":
    if "--check" in sys.argv:
        check_generated()
    else:
        OUTPUT.write_text(render(), encoding="utf-8", newline="\n")
    print(OUTPUT.relative_to(ROOT))
