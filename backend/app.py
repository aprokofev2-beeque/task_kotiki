import requests
from flask import Flask

app = Flask(__name__)


@app.route("/cat_get")
def hello_world():
    resp = requests.get("https://api.thecatapi.com/v1/images/search", timeout=10)
    cat_json = resp.json()

    if cat_json:
        return cat_json[0].get("url", "")
    return ""