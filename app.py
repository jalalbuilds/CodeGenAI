
from flask import Flask, render_template, request, jsonify
from services.ai_service import generate_code

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()

    prompt = data.get("prompt", "").strip()
    language = data.get("language", "Python")

    if not prompt:
        return jsonify({"error": "Please enter a prompt"}), 400

    result = generate_code(prompt, language)

    return jsonify({"result": result})

if __name__ == "__main__":
    app.run(debug=True)


