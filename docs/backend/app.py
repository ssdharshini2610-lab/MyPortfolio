
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Portfolio Backend is running!"

@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    if not name or not email or not message:
        return jsonify({"message": "All fields are required."}), 400

    print("New Contact Message:")
    print("Name:", name)
    print("Email:", email)
    print("Message:", message)

    return jsonify({"message": "Message received successfully!"}), 200

if __name__ == "__main__":
    app.run(debug=True, port=5000)
