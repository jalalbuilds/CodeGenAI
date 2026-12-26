
import os
from google import genai

def generate_code(prompt, language="Python"):
    api_key = os.getenv("GEMINI_API_KEY")

    if not api_key:
        return "Error: Gemini API key is missing."

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
           model="gemini-3.5-flash-lite", 
            contents=f"""
            Generate clean, working {language} code
            for this request:

            {prompt}

            Explain the code briefly.
            """
        )

        return response.text

    except Exception as e:
        return f"AI Error: {str(e)}"
