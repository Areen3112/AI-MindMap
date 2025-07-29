# utils/export_handler.py

import json
import shutil
import os

def export_as_json(data: dict, filename="mindmap.json"):
    with open(filename, "w") as f:
        json.dump(data, f, indent=4)
    return filename

def export_as_html(html_path: str, export_name="mindmap_exported.html"):
    shutil.copy(html_path, export_name)
    return export_name

def cleanup_temp_files(files: list):
    for f in files:
        if os.path.exists(f):
            os.remove(f)
