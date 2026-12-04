from flask import Flask, Response
import json
app = Flask(__name__)
@app.route('/translate/<word>')
def kaannos(word):
    with open('dictionary.json', 'r') as file:
        dictionary = json.load(file)
    word = word.lower()
    if word in dictionary:
        response = {
            "English": word,
            "Finnish": dictionary[word]
        }
        return response
    else:
        response = {
            "error": "Word not found"
        }
        json_response = json.dumps(response)
        http_response = Response(response=json_response, status=404, mimetype="application/json")
        return http_response

if __name__ == '__main__':
    app.run(use_reloader=True, host='127.0.0.1', port=3000)