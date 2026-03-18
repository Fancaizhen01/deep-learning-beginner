# Flask 入口：提供模型、术语、学习计划 JSON 与代码运行接口
import os
import json
from flask import Flask, send_from_directory, jsonify, request

app = Flask(__name__, static_folder=None)
app.config['JSON_AS_ASCII'] = False
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'data')


def load_json(name):
    path = os.path.join(DATA, name)
    if not os.path.isfile(path):
        return None
    with open(path, 'r', encoding='utf-8') as f:
        return json.load(f)


@app.route('/api/models')
def api_models():
    data = load_json('models.json')
    if data is None:
        return jsonify([])
    return jsonify(data)


@app.route('/api/models/<model_id>')
def api_model(model_id):
    data = load_json('models.json')
    if data is None:
        return jsonify({}), 404
    for m in data:
        if m.get('id') == model_id:
            return jsonify(m)
    return jsonify({}), 404


@app.route('/api/terms')
def api_terms():
    data = load_json('terms.json')
    if data is None:
        return jsonify([])
    return jsonify(data)


@app.route('/api/plan')
def api_plan():
    data = load_json('plan.json')
    if data is None:
        return jsonify([])
    return jsonify(data)


@app.route('/api/run', methods=['POST'])
def api_run():
    try:
        body = request.get_json() or {}
        code = body.get('code', '')
        if not isinstance(code, str):
            return jsonify({'ok': False, 'error': '请提供代码字符串'})
        from run_code import run_user_code
        out, err, ok = run_user_code(code)
        return jsonify({'ok': ok, 'stdout': out, 'stderr': err})
    except Exception as e:
        return jsonify({'ok': False, 'error': str(e)})


# 开发时可选：托管前端静态文件（前端放 ROOT 时用）
@app.route('/')
def index():
    return send_from_directory(ROOT, 'index.html')


@app.route('/<path:path>')
def static_file(path):
    if path.startswith('api/'):
        return jsonify({}), 404
    return send_from_directory(ROOT, path)


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
