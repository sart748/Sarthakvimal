# python_api.py
# Run: pip install flask flask-cors
# python python_api.py
from flask import Flask, jsonify, request
from flask_cors import CORS
import datetime

class ProjectAPI:
    def __init__(self):
        self.app = Flask(__name__)
        CORS(self.app)
        self.projects = [
            {'id':1, 'name':'Canvas Particle'},
            {'id':2, 'name':'3D Card'}
        ]
        self.register_routes()

    def register_routes(self):
        @self.app.route('/api/info', methods=['GET'])
        def info():
            return jsonify(ok=True, server='python-flask', time=datetime.datetime.utcnow().isoformat())
        @self.app.route('/api/projects', methods=['GET'])
        def list_projects():
            return jsonify(projects=self.projects)
        @self.app.route('/api/projects', methods=['POST'])
        def add_project():
            data = request.get_json() or {}
            new = {'id': len(self.projects)+1, 'name': data.get('name','Untitled')}
            self.projects.append(new)
            return jsonify(new), 201

    def run(self):
        self.app.run(debug=True, port=5000)

if __name__ == '__main__':
    ProjectAPI().run()
