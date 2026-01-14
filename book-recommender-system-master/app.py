from flask import Flask, jsonify, render_template, request
from flask_cors import CORS
import pickle
from pathlib import Path
import numpy as np

BASE_DIR = Path(__file__).resolve().parent

def _load_pickle(name: str):
    path = BASE_DIR / name
    try:
        with open(path, "rb") as f:
            return pickle.load(f)
    except FileNotFoundError as e:
        raise FileNotFoundError(
            f"Missing artifact: {path}. If you don't have the .pkl files yet, run:\n"
            f"  python {BASE_DIR / 'build_artifacts.py'}"
        ) from e

popular_df = _load_pickle("popular.pkl")
pt = _load_pickle("pt.pkl")
books = _load_pickle("books.pkl")
similarity_scores = _load_pickle("similarity_scores.pkl")

app = Flask(__name__)
CORS(app)


def _recommend_books(title: str, k: int = 4):
    """
    Returns a list of [Book-Title, Book-Author, Image-URL-M] items.
    """
    title = (title or "").strip()
    if not title:
        return [], "Please provide a book title."

    matches = np.where(pt.index == title)[0]
    if len(matches) == 0:
        return [], f'Book "{title}" not found in the model. Try another title (case-sensitive).'

    index = matches[0]
    similar_items = sorted(
        list(enumerate(similarity_scores[index])), key=lambda x: x[1], reverse=True
    )[1 : (k + 1)]

    data = []
    for i in similar_items:
        temp_df = books[books["Book-Title"] == pt.index[i[0]]]
        temp_df = temp_df.drop_duplicates("Book-Title")
        if temp_df.empty:
            continue
        data.append(
            [
                temp_df["Book-Title"].values[0],
                temp_df["Book-Author"].values[0],
                temp_df["Image-URL-M"].values[0],
            ]
        )

    return data, None

@app.route('/')
def index():
    return render_template('index.html',
                           book_name = list(popular_df['Book-Title'].values),
                           author=list(popular_df['Book-Author'].values),
                           image=list(popular_df['Image-URL-M'].values),
                           votes=list(popular_df['num_ratings'].values),
                           rating=list(popular_df['avg_rating'].values)
                           )

@app.route('/recommend')
def recommend_ui():
    return render_template('recommend.html')

@app.route('/recommend_books',methods=['post'])
def recommend():
    user_input = (request.form.get('user_input') or '').strip()
    if not user_input:
        return render_template('recommend.html', data=[], message="Please enter a book title.")

    data, err = _recommend_books(user_input, k=4)
    if err:
        return render_template('recommend.html', data=[], message=err)

    return render_template('recommend.html', data=data)


@app.route("/api/health", methods=["GET"])
def api_health():
    return jsonify({"ok": True})


@app.route("/api/popular", methods=["GET"])
def api_popular():
    # Keep the JSON payload small and explicit for frontend consumption.
    items = popular_df[
        ["Book-Title", "Book-Author", "Image-URL-M", "num_ratings", "avg_rating"]
    ].to_dict(orient="records")
    return jsonify({"items": items})


@app.route("/api/recommend", methods=["GET", "POST"])
def api_recommend():
    if request.method == "POST":
        body = request.get_json(silent=True) or {}
        title = body.get("title", "")
        k = body.get("k", 4)
    else:
        title = request.args.get("title", "")
        k = request.args.get("k", 4)

    try:
        k = int(k)
    except Exception:
        k = 4
    k = max(1, min(k, 20))

    recs, err = _recommend_books(title, k=k)
    if err:
        return jsonify({"error": err, "items": []}), 400

    return jsonify(
        {
            "title": title.strip(),
            "k": k,
            "items": [{"title": r[0], "author": r[1], "image": r[2]} for r in recs],
        }
    )

if __name__ == '__main__':
    app.run(debug=True)