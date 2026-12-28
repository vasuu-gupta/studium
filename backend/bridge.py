import json
from pathlib import Path

def update_bridge(material_name, pdf_name):

    if not Path("output/bridge.json").exists():
        file = {}

    else:
        with open("output/bridge.json", "r") as doc:
            file = json.load(doc)

    file.update({f"latest-{material_name}" : pdf_name})

    with open("output/bridge.json", "w") as doc:
        json.dump(file, doc)