# utils/llm_engine.py

import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Load Gemini API Key
GEMINI_API_KEY = os.getenv("AIzaSyCJjlF6D9T-QmNEzyF6D9Fn0ry12bqA878")

genai.configure(api_key=GEMINI_API_KEY)

# Initialize Gemini 1.5 Pro model
model = genai.GenerativeModel("gemini-1.5-pro")

def generate_ideas_from_prompt(prompt: str) -> str:
    """
    Send user input to Gemini and return the structured mind map content.
    """
    system_instruction = (
        """
        You are an AI Mind Mapping assistant. 
        Given a user idea, break it down into a structured hierarchy of 3 levels:
        1. Central Idea → 2. Subtopics → 3. Detailed Nodes.

        Respond in JSON format like:
        {
            "topic": "Main Idea",
            "branches": [
                {
                    "title": "Subtopic 1",
                    "details": ["Point A", "Point B"]
                },
                {
                    "title": "Subtopic 2",
                    "details": ["Point C", "Point D"]
                }
            ]
        }
        """
    )

    try:
        response = model.generate_content([
            {"role": "system", "parts": [system_instruction]},
            {"role": "user", "parts": [prompt]}
        ])

        return response.text

    except Exception as e:
        return f"Error generating content: {e}"
