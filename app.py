
from flask import Flask, render_template, request, jsonify
import urllib.request
import urllib.parse
import json

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/translate", methods=["POST"])
def translate():

    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source = data.get("source", "")
        target = data.get("target", "")

        if not text:
            return jsonify({"error": "Please enter text to translate."}), 400

        if not source or not target:
            return jsonify({"error": "Please select both languages."}), 400

        if source == target:
            return jsonify({"translation": text})

        # Prepare translation API request
        params = urllib.parse.urlencode({
            "q": text,
            "langpair": f"{source}|{target}"
        })

        url = "https://api.mymemory.translated.net/get?" + params

        req = urllib.request.Request(
            url,
            headers={"User-Agent": "LanguageTranslator/1.0"}
        )

        with urllib.request.urlopen(req, timeout=20) as response:
            result = json.loads(response.read().decode("utf-8"))

        if result.get("responseStatus") != 200:
            return jsonify({
                "error": "Translation service could not translate this text."
            }), 502

        translated_text = result["responseData"]["translatedText"]

        return jsonify({"translation": translated_text})

    except Exception:
        return jsonify({
            "error": "Unable to connect to translation service. Please try again."
        }), 502


if __name__ == "__main__":
    app.run(debug=True)
