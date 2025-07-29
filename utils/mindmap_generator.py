# utils/mindmap_generator.py

import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
API_KEY = os.getenv("AIzaSyCJjlF6D9T-QmNEzyF6D9Fn0ry12bqA878")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("gemini-1.5-pro")

def generate_mindmap_structure(user_input: str, depth: int = 3) -> dict:
    prompt = f"""
    You are an expert mind map generator. Convert the following topic into a nested JSON representing a mind map with depth level {depth}. 
    Keep it concise, informative, and logically branched. Use only JSON format in your response.

    Topic: "{user_input}"

    Example Format:
    {{
        "name": "Main Topic",
        "children": [
            {{
                "name": "Subtopic A",
                "children": [
                    {{
                        "name": "Detail A1",
                        "children": []
                    }}
                ]
            }}
        ]
    }}
    """

    try:
        response = model.generate_content(prompt)
        content = response.text

        # Safety cleanup for JSON decoding
        import json
        parsed = json.loads(content)
        return parsed

    except Exception as e:
        return {"error": f"Failed to generate mind map: {e}"}
