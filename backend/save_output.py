from pathlib import Path
from bridge import update_bridge

def save_material(path, material, material_type):

    pdf_name = Path(path).stem

    if material_type in ["flashcards", "quiz"]:
        output_name = f"{pdf_name}_{material_type}.json"

    else:
        output_name = f"{pdf_name}_{material_type}.md"

    with open(f"output/{output_name}", "w") as file:
        file.write(material)

    update_bridge(material_type, pdf_name)

    print(f"{material_type} saved at output/{output_name}")
