from flask import Flask, render_template, request, jsonify
from flask_socketio import SocketIO, emit, join_room, leave_room
import eventlet
import json

eventlet.monkey_patch()

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key'
socketio = SocketIO(app, cors_allowed_origins="*")

# Stockage des données en mémoire (à remplacer par une base de données en production)
users = {}
groups = {}
messages = {}

def get_group_name(group_id):
    return groups.get(group_id, {}).get('name', 'Groupe Inconnu')

@app.route('/')
def index():
    return render_template('messaging.html')

@socketio.on('connect')
def handle_connect():
    print(f'Client connected: {request.sid}')

@socketio.on('disconnect')
def handle_disconnect():
    user_id = request.sid
    if user_id in users:
        del users[user_id]
    print(f'Client disconnected: {request.sid}')

@socketio.on('login')
def handle_login(data):
    user_id = request.sid
    username = data.get('username')
    if username:
        users[user_id] = username
        emit('login_success', {'username': username})

@socketio.on('create_group')
def handle_create_group(data):
    group_name = data.get('name')
    if group_name:
        group_id = str(len(groups) + 1)
        groups[group_id] = {
            'name': group_name,
            'members': [request.sid]
        }
        messages[group_id] = []
        emit('group_created', {'groupId': group_id, 'name': group_name}, broadcast=True)

@socketio.on('join_group')
def handle_join_group(data):
    group_id = data.get('groupId')
    if group_id and group_id in groups:
        join_room(group_id)
        emit('join_success', {'groupId': group_id})

@socketio.on('send_message')
def handle_send_message(data):
    group_id = data.get('groupId')
    text = data.get('text')
    if group_id and text:
        message = {
            'id': len(messages[group_id]) + 1,
            'text': text,
            'sender': users.get(request.sid),
            'timestamp': str(datetime.now())
        }
        messages[group_id].append(message)
        emit('message', message, room=group_id)

@socketio.on('typing')
def handle_typing(data):
    group_id = data.get('groupId')
    if group_id:
        emit('typing_status', {
            'userId': users.get(request.sid),
            'isTyping': True
        }, room=group_id)

if __name__ == '__main__':
    socketio.run(app, debug=True)
