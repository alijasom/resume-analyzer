from flask import Flask, render_template, request, jsonify
from PyPDF2 import PdfReader

app = Flask(__name__)

SKILLS = ["java", "python", "sql", "javascript", "html", "css"]

def extract_skills(text):
    text = text.lower()
    return {s for s in SKILLS if s in text}

def match_score(a, b):
    if not b:
        return 0
    return round(len(a & b) / len(b) * 100)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    job = request.form.get("job", "")
    file = request.files.get("resume")

    if not file or file.filename == "":
        return jsonify({"error": "No PDF uploaded"}), 400

    reader = PdfReader(file)
    resume_text = ""
    for page in reader.pages:
        resume_text += page.extract_text() or ""

    rs = extract_skills(resume_text)
    js = extract_skills(job)

    return jsonify({
        "score": match_score(rs, js),
        "matched": sorted(list(rs & js)),
        "missing": sorted(list(js - rs))
    })

if __name__ == "__main__":
    app.run(debug=True)


