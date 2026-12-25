from pathlib import Path

def save_material(path, material, material_type):

    pdf_name = Path(path).stem

    if material_type == "flashcards":
        output_name = f"{pdf_name}_{material_type}.json"
    else:
        output_name = f"{pdf_name}_{material_type}.md"

    with open(f"output/{output_name}", "w") as file:
        file.write(material)

    print(f"{material_type} saved at output/{output_name}")
