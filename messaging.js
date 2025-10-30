// Initialisation de Socket.io
const socket = io();

// Variables globales
let currentUser = null;
let currentGroup = null;

// Éléments DOM
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesList = document.getElementById('messagesList');
const typingStatus = document.getElementById('typingStatus');
const createGroupBtn = document.getElementById('createGroupBtn');
const createGroupModal = document.getElementById('createGroupModal');
const createGroupForm = document.getElementById('createGroupForm');

// Fonctions utilitaires
function createMessageElement(message, isSent) {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${isSent ? 'sent' : 'received'}`;
    
    const contentElement = document.createElement('div');
    contentElement.className = 'message-content';
    
    const textElement = document.createElement('div');
    textElement.className = 'message-text';
    textElement.textContent = message.text;
    
    const timeElement = document.createElement('div');
    timeElement.className = 'message-time';
    timeElement.textContent = new Date(message.timestamp).toLocaleTimeString();
    
    contentElement.appendChild(textElement);
    contentElement.appendChild(timeElement);
    messageElement.appendChild(contentElement);
    
    return messageElement;
}

// Gestionnaire de connexion
function handleConnect() {
    // Afficher la modal de connexion si pas de pseudo
    if (!currentUser) {
        showLoginModal();
    }
}

// Gestionnaire de déconnexion
function handleDisconnect() {
    console.log('Déconnecté du serveur');
}

// Gestionnaire de messages
function handleMessage(message) {
    const messageElement = createMessageElement(message, message.sender === currentUser);
    messagesList.appendChild(messageElement);
    messagesList.scrollTop = messagesList.scrollHeight;
}

// Gestionnaire de changement de groupe
function handleChangeGroup(groupId) {
    currentGroup = groupId;
    updateGroupHeader();
    socket.emit('join_group', { groupId });
}

// Gestionnaire de création de groupe
function handleCreateGroup(name) {
    socket.emit('create_group', { name });
}

// Gestionnaire de changement de statut d'écriture
function handleTypingStatus(userId, isTyping) {
    if (userId !== currentUser) {
        typingStatus.textContent = isTyping ? `${userId} écrit...` : '';
    }
}

// Événements DOM
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        sendMessage();
    }
});

messageInput.addEventListener('input', () => {
    if (messageInput.value.trim()) {
        socket.emit('typing', { groupId: currentGroup });
    }
});

sendBtn.addEventListener('click', sendMessage);

createGroupBtn.addEventListener('click', () => {
    createGroupModal.style.display = 'flex';
});

createGroupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const groupName = e.target.querySelector('input').value;
    if (groupName) {
        handleCreateGroup(groupName);
        createGroupModal.style.display = 'none';
        e.target.reset();
    }
});

// Fonction pour envoyer un message
function sendMessage() {
    const text = messageInput.value.trim();
    if (text && currentGroup) {
        socket.emit('send_message', { groupId: currentGroup, text });
        messageInput.value = '';
    }
}

// Fonction pour mettre à jour l'en-tête du groupe
function updateGroupHeader() {
    const groupName = document.getElementById('groupName');
    if (currentGroup) {
        // Récupérer le nom du groupe depuis la liste
        const groupItem = document.querySelector(`[data-group-id="${currentGroup}"]`);
        if (groupItem) {
            groupName.textContent = groupItem.querySelector('.group-name').textContent;
        }
    }
}

// Événements Socket.io
socket.on('connect', handleConnect);
socket.on('disconnect', handleDisconnect);
socket.on('message', handleMessage);
socket.on('typing_status', handleTypingStatus);
socket.on('group_created', (groupId) => {
    // Ajouter le nouveau groupe à la liste
    const groupItem = document.createElement('div');
    groupItem.className = 'group-item';
    groupItem.dataset.groupId = groupId;
    groupItem.innerHTML = `
        <div class="group-icon">
            <i class="fas fa-users"></i>
        </div>
        <div class="group-info">
            <span class="group-name">Nouveau Groupe</span>
            <span class="last-message">Bienvenue !</span>
        </div>
    `;
    document.querySelector('.groups-list').appendChild(groupItem);
    groupItem.addEventListener('click', () => handleChangeGroup(groupId));
});

// Initialisation
function init() {
    // Vérifier si un pseudo est déjà enregistré dans le localStorage
    currentUser = localStorage.getItem('currentUser');
    if (!currentUser) {
        showLoginModal();
    }
}

function showLoginModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Connexion</h3>
            <form id="loginForm">
                <input type="text" placeholder="Votre pseudo" required>
                <button type="submit" class="btn primary">Se connecter</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);

    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = e.target.querySelector('input').value;
        if (username) {
            currentUser = username;
            localStorage.setItem('currentUser', username);
            document.getElementById('username').textContent = username;
            modal.remove();
            socket.emit('login', { username });
        }
    });
}

// Démarrage de l'application
init();
