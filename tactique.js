

class FootballTactics {
    constructor() {
        this.canvas = document.getElementById('fieldCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.fieldWrapper = document.getElementById('fieldWrapper');
        this.playersContainer = document.getElementById('playersContainer');
        this.drawingLayer = document.getElementById('drawingLayer');
        
        this.scale = 1;
        this.panX = 0;
        this.panY = 0;
        this.isDragging = false;
        this.dragStart = { x: 0, y: 0 };
        
        this.players = [];
        this.drawings = [];
        this.history = [];
        this.historyIndex = -1;
        this.currentTool = null;
        this.isDrawing = false;
        this.currentPath = null;
        this.selectedPlayer = null;
        
        this.schemes = JSON.parse(localStorage.getItem('footballSchemes')) || [];
        
        this.init();
    }
    
    init() {
        this.drawField();
        this.createDefaultPlayers();
        this.setupEventListeners();
        this.saveState();
    }
    
    drawField() {
        const ctx = this.ctx;
        const width = this.canvas.width;
        const height = this.canvas.height;
        
        // Fond du terrain
        ctx.fillStyle = '#4a7c59';
        ctx.fillRect(0, 0, width, height);
        
        // Lignes du terrain
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        
        // Contour du terrain
        ctx.strokeRect(50, 50, width - 100, height - 100);
        
        // Ligne médiane
        ctx.beginPath();
        ctx.moveTo(width / 2, 50);
        ctx.lineTo(width / 2, height - 50);
        ctx.stroke();
        
        // Cercle central
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 80, 0, 2 * Math.PI);
        ctx.stroke();
        
        // Point central
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, 3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Surfaces de réparation
        const penaltyWidth = 150;
        const penaltyHeight = 180;
        const goalAreaWidth = 60;
        const goalAreaHeight = 100;
        
        // Surface gauche
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(50, (height - penaltyHeight) / 2, penaltyWidth, penaltyHeight);
        ctx.strokeRect(50, (height - goalAreaHeight) / 2, goalAreaWidth, goalAreaHeight);
        
        // Surface droite
        ctx.strokeRect(width - 50 - penaltyWidth, (height - penaltyHeight) / 2, penaltyWidth, penaltyHeight);
        ctx.strokeRect(width - 50 - goalAreaWidth, (height - goalAreaHeight) / 2, goalAreaWidth, goalAreaHeight);
        
        // Arcs de cercle des surfaces
        ctx.beginPath();
        ctx.arc(50 + penaltyWidth, height / 2, 80, -Math.PI/2, Math.PI/2);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.arc(width - 50 - penaltyWidth, height / 2, 80, Math.PI/2, 3*Math.PI/2);
        ctx.stroke();
        
        // Buts
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(30, height / 2 - 25, 20, 50);
        ctx.fillRect(width - 50, height / 2 - 25, 20, 50);
        
        // Points de penalty
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(50 + 100, height / 2, 3, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(width - 50 - 100, height / 2, 3, 0, 2 * Math.PI);
        ctx.fill();
        
        // Coins
        const cornerRadius = 15;
        
        // Coin supérieur gauche
        ctx.beginPath();
        ctx.arc(50, 50, cornerRadius, 0, Math.PI/2);
        ctx.stroke();
        
        // Coin supérieur droit
        ctx.beginPath();
        ctx.arc(width - 50, 50, cornerRadius, Math.PI/2, Math.PI);
        ctx.stroke();
        
        // Coin inférieur gauche
        ctx.beginPath();
        ctx.arc(50, height - 50, cornerRadius, -Math.PI/2, 0);
        ctx.stroke();
        
        // Coin inférieur droit
        ctx.beginPath();
        ctx.arc(width - 50, height - 50, cornerRadius, Math.PI, 3*Math.PI/2);
        ctx.stroke();
    }
    
    createDefaultPlayers() {
        // Équipe A (bleu) - Formation 4-4-2
        const teamAPositions = [
            { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
            { x: 250, y: 200, number: 2, name: 'Défenseur', position: 'DEF' },
            { x: 250, y: 300, number: 3, name: 'Défenseur', position: 'DEF' },
            { x: 250, y: 350, number: 4, name: 'Défenseur', position: 'DEF' },
            { x: 250, y: 450, number: 5, name: 'Défenseur', position: 'DEF' },
            { x: 400, y: 200, number: 6, name: 'Milieu', position: 'MID' },
            { x: 400, y: 300, number: 7, name: 'Milieu', position: 'MID' },
            { x: 400, y: 350, number: 8, name: 'Milieu', position: 'MID' },
            { x: 400, y: 450, number: 9, name: 'Milieu', position: 'MID' },
            { x: 550, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
            { x: 550, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
        ];
        
        // Équipe B (rouge) - Formation 4-3-3
        const teamBPositions = [
            { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
            { x: 750, y: 200, number: 2, name: 'Défenseur', position: 'DEF' },
            { x: 750, y: 300, number: 3, name: 'Défenseur', position: 'DEF' },
            { x: 750, y: 350, number: 4, name: 'Défenseur', position: 'DEF' },
            { x: 750, y: 450, number: 5, name: 'Défenseur', position: 'DEF' },
            { x: 600, y: 250, number: 6, name: 'Milieu', position: 'MID' },
            { x: 600, y: 325, number: 7, name: 'Milieu', position: 'MID' },
            { x: 600, y: 400, number: 8, name: 'Milieu', position: 'MID' },
            { x: 450, y: 200, number: 9, name: 'Attaquant', position: 'ATT' },
            { x: 450, y: 325, number: 10, name: 'Attaquant', position: 'ATT' },
            { x: 450, y: 450, number: 11, name: 'Attaquant', position: 'ATT' }
        ];
        
        teamAPositions.forEach(pos => this.createPlayer(pos, 'A'));
        teamBPositions.forEach(pos => this.createPlayer(pos, 'B'));
        
        this.updatePlayersList();
    }
    
    createPlayer(data, team) {
        const player = document.createElement('div');
        player.className = `player team-${team.toLowerCase()}`;
        player.style.left = `${data.x - 20}px`;
        player.style.top = `${data.y - 20}px`;
        player.textContent = data.number;
        player.dataset.team = team;
        player.dataset.id = `${team}_${data.number}`;
        
        const playerData = {
            id: player.dataset.id,
            team: team,
            number: data.number,
            name: data.name,
            position: data.position,
            x: data.x,
            y: data.y,
            color: team === 'A' ? '#3498db' : '#e74c3c',
            element: player
        };
        
        this.players.push(playerData);
        this.playersContainer.appendChild(player);
        
        this.makePlayerDraggable(player, playerData);
        
        player.addEventListener('dblclick', () => this.editPlayer(playerData));
        
        return playerData;
    }
    
    makePlayerDraggable(element, playerData) {
        let isDragging = false;
        let startX, startY, initialX, initialY;
        
        element.addEventListener('mousedown', (e) => {
            isDragging = true;
            element.classList.add('dragging');
            
            startX = e.clientX;
            startY = e.clientY;
            initialX = playerData.x;
            initialY = playerData.y;
            
            e.preventDefault();
            e.stopPropagation(); // Empêche la propagation vers le pan du terrain
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaX = (e.clientX - startX) / this.scale;
            const deltaY = (e.clientY - startY) / this.scale;
            
            playerData.x = Math.max(20, Math.min(980, initialX + deltaX));
            playerData.y = Math.max(20, Math.min(630, initialY + deltaY));
            
            element.style.left = `${playerData.x - 20}px`;
            element.style.top = `${playerData.y - 20}px`;
            
            e.preventDefault();
            e.stopPropagation(); // Empêche la propagation vers le pan du terrain
        });
        
        document.addEventListener('mouseup', (e) => {
            if (isDragging) {
                isDragging = false;
                element.classList.remove('dragging');
                this.saveState();
                e.stopPropagation(); // Empêche la propagation vers le pan du terrain
            }
        });
    }
    
    setupEventListeners() {
        // Zoom et pan
        document.getElementById('zoomIn').addEventListener('click', () => this.zoom(1.2));
        document.getElementById('zoomOut').addEventListener('click', () => this.zoom(0.8));
        document.getElementById('resetZoom').addEventListener('click', () => this.resetView());
        
        // Outils de dessin
        document.getElementById('drawLine').addEventListener('click', () => this.setTool('line'));
        document.getElementById('drawArrow').addEventListener('click', () => this.setTool('arrow'));
        document.getElementById('drawZone').addEventListener('click', () => this.setTool('zone'));
        
        // Sélecteur de tactiques
        document.getElementById('tacticSelect').addEventListener('change', (e) => this.applyTactic(e.target.value));
        
        // Actions
        document.getElementById('clearAll').addEventListener('click', () => this.clearAll());
        document.getElementById('undo').addEventListener('click', () => this.undo());
        document.getElementById('redo').addEventListener('click', () => this.redo());
        document.getElementById('saveScheme').addEventListener('click', () => this.showSaveModal());
        document.getElementById('exportPNG').addEventListener('click', () => this.exportPNG());
        document.getElementById('loadScheme').addEventListener('click', () => this.loadScheme());
        
        // Ajout de joueurs
        document.getElementById('addPlayerA').addEventListener('click', () => this.addPlayer('A'));
        document.getElementById('addPlayerB').addEventListener('click', () => this.addPlayer('B'));
        
        // Pan du terrain
        this.fieldWrapper.addEventListener('mousedown', (e) => this.startPan(e));
        document.addEventListener('mousemove', (e) => this.pan(e));
        document.addEventListener('mouseup', () => this.stopPan());
        
        // Dessin
        this.setupDrawingEvents();
        
        // Modals
        this.setupModals();
        
        // Responsive
        window.addEventListener('resize', () => this.handleResize());
    }
    
    setupDrawingEvents() {
        let isDrawing = false;
        let startPoint = null;
        
        this.drawingLayer.addEventListener('mousedown', (e) => {
            if (!this.currentTool) return;
            
            isDrawing = true;
            const rect = this.drawingLayer.getBoundingClientRect();
            startPoint = {
                x: (e.clientX - rect.left) / this.scale,
                y: (e.clientY - rect.top) / this.scale
            };
            
            this.drawingLayer.classList.add('drawing');
        });
        
        this.drawingLayer.addEventListener('mousemove', (e) => {
            if (!isDrawing || !startPoint) return;
            
            const rect = this.drawingLayer.getBoundingClientRect();
            const currentPoint = {
                x: (e.clientX - rect.left) / this.scale,
                y: (e.clientY - rect.top) / this.scale
            };
            
            this.updatePreview(startPoint, currentPoint);
        });
        
        this.drawingLayer.addEventListener('mouseup', (e) => {
            if (!isDrawing || !startPoint) return;
            
            const rect = this.drawingLayer.getBoundingClientRect();
            const endPoint = {
                x: (e.clientX - rect.left) / this.scale,
                y: (e.clientY - rect.top) / this.scale
            };
            
            this.addDrawing(startPoint, endPoint);
            
            isDrawing = false;
            startPoint = null;
            this.drawingLayer.classList.remove('drawing');
            this.clearPreview();
        });
    }
    
    updatePreview(start, end) {
        this.clearPreview();
        
        const color = document.getElementById('lineColor').value;
        const preview = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        preview.id = 'preview';
        
        if (this.currentTool === 'line') {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', start.x);
            line.setAttribute('y1', start.y);
            line.setAttribute('x2', end.x);
            line.setAttribute('y2', end.y);
            line.setAttribute('stroke', color);
            line.setAttribute('stroke-width', '3');
            line.setAttribute('opacity', '0.7');
            preview.appendChild(line);
        } else if (this.currentTool === 'arrow') {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', start.x);
            line.setAttribute('y1', start.y);
            line.setAttribute('x2', end.x);
            line.setAttribute('y2', end.y);
            line.setAttribute('stroke', color);
            line.setAttribute('stroke-width', '3');
            line.setAttribute('marker-end', 'url(#arrowhead)');
            line.setAttribute('opacity', '0.7');
            preview.appendChild(line);
        } else if (this.currentTool === 'zone') {
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', Math.min(start.x, end.x));
            rect.setAttribute('y', Math.min(start.y, end.y));
            rect.setAttribute('width', Math.abs(end.x - start.x));
            rect.setAttribute('height', Math.abs(end.y - start.y));
            rect.setAttribute('fill', color);
            rect.setAttribute('fill-opacity', '0.2');
            rect.setAttribute('stroke', color);
            rect.setAttribute('stroke-width', '2');
            rect.setAttribute('opacity', '0.7');
            preview.appendChild(rect);
        }
        
        this.drawingLayer.appendChild(preview);
    }
    
    clearPreview() {
        const preview = document.getElementById('preview');
        if (preview) preview.remove();
    }
    
    addDrawing(start, end) {
        const color = document.getElementById('lineColor').value;
        const drawing = {
            type: this.currentTool,
            start: start,
            end: end,
            color: color,
            id: Date.now()
        };
        
        this.drawings.push(drawing);
        this.renderDrawing(drawing);
        this.saveState();
    }
    
    renderDrawing(drawing) {
        // Créer le marker seulement s'il n'existe pas et qu'on a besoin de flèches
        if (!this.drawingLayer.querySelector('#arrowhead') && drawing.type === 'arrow') {
            this.createArrowMarker();
        }
        
        const element = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        element.dataset.drawingId = drawing.id;
        
        if (drawing.type === 'line') {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', drawing.start.x);
            line.setAttribute('y1', drawing.start.y);
            line.setAttribute('x2', drawing.end.x);
            line.setAttribute('y2', drawing.end.y);
            line.setAttribute('stroke', drawing.color);
            line.setAttribute('stroke-width', '3');
            element.appendChild(line);
        } else if (drawing.type === 'arrow') {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', drawing.start.x);
            line.setAttribute('y1', drawing.start.y);
            line.setAttribute('x2', drawing.end.x);
            line.setAttribute('y2', drawing.end.y);
            line.setAttribute('stroke', drawing.color);
            line.setAttribute('stroke-width', '3');
            line.setAttribute('marker-end', 'url(#arrowhead)');
            element.appendChild(line);
        } else if (drawing.type === 'zone') {
            const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            rect.setAttribute('x', Math.min(drawing.start.x, drawing.end.x));
            rect.setAttribute('y', Math.min(drawing.start.y, drawing.end.y));
            rect.setAttribute('width', Math.abs(drawing.end.x - drawing.start.x));
            rect.setAttribute('height', Math.abs(drawing.end.y - drawing.start.y));
            rect.setAttribute('fill', drawing.color);
            rect.setAttribute('fill-opacity', '0.2');
            rect.setAttribute('stroke', drawing.color);
            rect.setAttribute('stroke-width', '2');
            element.appendChild(rect);
        }
        
        // Bouton de suppression
        element.addEventListener('dblclick', () => {
            this.removeDrawing(drawing.id);
        });
        
        this.drawingLayer.appendChild(element);
    }
    
    createArrowMarker() {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        
        marker.setAttribute('id', 'arrowhead');
        marker.setAttribute('markerWidth', '10');
        marker.setAttribute('markerHeight', '7');
        marker.setAttribute('refX', '9');
        marker.setAttribute('refY', '3.5');
        marker.setAttribute('orient', 'auto');
        
        path.setAttribute('d', 'M 0 0 L 10 3.5 L 0 7 z');
        path.setAttribute('fill', '#000');
        
        marker.appendChild(path);
        defs.appendChild(marker);
        this.drawingLayer.appendChild(defs);
    }
    
    removeDrawing(id) {
        this.drawings = this.drawings.filter(d => d.id !== id);
        const element = this.drawingLayer.querySelector(`[data-drawing-id="${id}"]`);
        if (element) element.remove();
        this.saveState();
    }
    
    setTool(tool) {
        // Désactiver l'outil précédent
        document.querySelectorAll('.tool-btn').forEach(btn => btn.classList.remove('active'));
        
        if (this.currentTool === tool) {
            this.currentTool = null;
            this.drawingLayer.style.pointerEvents = 'none';
        } else {
            this.currentTool = tool;
            this.drawingLayer.style.pointerEvents = 'all';
            document.getElementById(`draw${tool.charAt(0).toUpperCase() + tool.slice(1)}`).classList.add('active');
        }
    }
    
    zoom(factor) {
        this.scale *= factor;
        this.scale = Math.max(0.5, Math.min(3, this.scale));
        this.updateTransform();
    }
    
    resetView() {
        this.scale = 1;
        this.panX = 0;
        this.panY = 0;
        this.updateTransform();
    }
    
    startPan(e) {
        if (this.currentTool) return;
        // Ne pas activer le pan si on clique sur un joueur
        if (e.target.classList.contains('player')) return;
        this.isDragging = true;
        this.dragStart = { x: e.clientX - this.panX, y: e.clientY - this.panY };
    }
    
    pan(e) {
        if (!this.isDragging || this.currentTool) return;
        this.panX = e.clientX - this.dragStart.x;
        this.panY = e.clientY - this.dragStart.y;
        this.updateTransform();
    }
    
    stopPan() {
        this.isDragging = false;
    }
    
    updateTransform() {
        this.fieldWrapper.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.scale})`;
    }
    
    clearAll() {
        if (confirm('Êtes-vous sûr de vouloir tout effacer ?')) {
            this.drawings = [];
            this.drawingLayer.innerHTML = '';
            this.saveState();
        }
    }
    
    saveState() {
        const state = {
            players: this.players.map(p => ({
                id: p.id,
                team: p.team,
                number: p.number,
                name: p.name,
                position: p.position,
                x: p.x,
                y: p.y,
                color: p.color
            })),
            drawings: [...this.drawings], // Copie profonde des dessins
            timestamp: Date.now()
        };
        
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push(state);
        this.historyIndex++;
        
        if (this.history.length > 50) {
            this.history.shift();
            this.historyIndex--;
        }
    }
    
    loadState(state) {
        // Charger les joueurs
        this.players = [];
        this.playersContainer.innerHTML = '';
        
        state.players.forEach(playerData => {
            const player = document.createElement('div');
            player.className = `player team-${playerData.team.toLowerCase()}`;
            player.style.left = `${playerData.x - 20}px`;
            player.style.top = `${playerData.y - 20}px`;
            player.style.backgroundColor = playerData.color;
            player.textContent = playerData.number;
            player.dataset.team = playerData.team;
            player.dataset.id = playerData.id;
            
            const newPlayerData = { ...playerData, element: player };
            this.players.push(newPlayerData);
            this.playersContainer.appendChild(player);
            
            this.makePlayerDraggable(player, newPlayerData);
            player.addEventListener('dblclick', () => this.editPlayer(newPlayerData));
        });
        
        // Charger les dessins
        this.drawings = [...(state.drawings || [])]; // Copie avec fallback
        this.drawingLayer.innerHTML = '';
        
        // Recréer le marker pour les flèches
        if (this.drawings.length > 0) {
            this.createArrowMarker();
        }
        
        this.drawings.forEach(drawing => this.renderDrawing(drawing));
        
        this.updatePlayersList();
    }
    
    undo() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.loadState(this.history[this.historyIndex]);
        }
    }
    
    redo() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.loadState(this.history[this.historyIndex]);
        }
    }
    
    addPlayer(team) {
        const existingNumbers = this.players
            .filter(p => p.team === team)
            .map(p => p.number);
        
        let number = 1;
        while (existingNumbers.includes(number)) {
            number++;
        }
        
        const playerData = {
            x: team === 'A' ? 200 : 800,
            y: 325,
            number: number,
            name: `Joueur ${number}`,
            position: 'MID'
        };
        
        const newPlayer = this.createPlayer(playerData, team);
        this.updatePlayersList();
        this.editPlayer(newPlayer);
        this.saveState();
    }
    
    editPlayer(playerData) {
        this.selectedPlayer = playerData;
        
        document.getElementById('playerName').value = playerData.name;
        document.getElementById('playerNumber').value = playerData.number;
        document.getElementById('playerPosition').value = playerData.position;
        document.getElementById('playerColor').value = playerData.color;
        
        document.getElementById('playerModal').style.display = 'block';
    }
    
    updatePlayersList() {
        const teamAList = document.getElementById('teamA');
        const teamBList = document.getElementById('teamB');
        
        teamAList.innerHTML = '';
        teamBList.innerHTML = '';
        
        this.players.forEach(player => {
            const item = document.createElement('div');
            item.className = 'player-item';
            item.innerHTML = `
                <div class="player-info">
                    <div class="player-color" style="background-color: ${player.color}"></div>
                    <div>
                        <strong>#${player.number} ${player.name}</strong><br>
                        <small>${player.position}</small>
                    </div>
                </div>
            `;
            
            item.addEventListener('click', () => this.editPlayer(player));
            
            if (player.team === 'A') {
                teamAList.appendChild(item);
            } else {
                teamBList.appendChild(item);
            }
        });
    }
    
    setupModals() {
        // Modal joueur
        const playerModal = document.getElementById('playerModal');
        const saveModal = document.getElementById('saveModal');
        
        // Fermeture des modals
        document.querySelectorAll('.close').forEach(close => {
            close.addEventListener('click', (e) => {
                e.target.closest('.modal').style.display = 'none';
            });
        });
        
        // Formulaire joueur
        document.getElementById('playerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (this.selectedPlayer) {
                this.selectedPlayer.name = document.getElementById('playerName').value;
                this.selectedPlayer.number = parseInt(document.getElementById('playerNumber').value);
                this.selectedPlayer.position = document.getElementById('playerPosition').value;
                this.selectedPlayer.color = document.getElementById('playerColor').value;
                
                this.selectedPlayer.element.style.backgroundColor = this.selectedPlayer.color;
                this.selectedPlayer.element.textContent = this.selectedPlayer.number;
                
                this.updatePlayersList();
                this.saveState();
            }
            
            playerModal.style.display = 'none';
        });
        
        // Suppression joueur
        document.getElementById('deletePlayer').addEventListener('click', () => {
            if (this.selectedPlayer && confirm('Supprimer ce joueur ?')) {
                this.players = this.players.filter(p => p.id !== this.selectedPlayer.id);
                this.selectedPlayer.element.remove();
                this.updatePlayersList();
                this.saveState();
                playerModal.style.display = 'none';
            }
        });
        
        // Formulaire sauvegarde
        document.getElementById('saveForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveScheme();
            saveModal.style.display = 'none';
        });
    }
    
    showSaveModal() {
        document.getElementById('saveModal').style.display = 'block';
    }
    
    saveScheme() {
        const name = document.getElementById('schemeName').value;
        const description = document.getElementById('schemeDescription').value;
        
        const scheme = {
            id: Date.now(),
            name: name,
            description: description,
            date: new Date().toLocaleDateString(),
            state: this.history[this.historyIndex]
        };
        
        this.schemes.push(scheme);
        localStorage.setItem('footballSchemes', JSON.stringify(this.schemes));
        
        alert('Schéma sauvegardé avec succès !');
    }
    
    loadScheme() {
        if (this.schemes.length === 0) {
            alert('Aucun schéma sauvegardé');
            return;
        }
        
        const schemeList = this.schemes.map((scheme, index) => 
            `${index}: ${scheme.name} (${scheme.date})`
        ).join('\n');
        
        const choice = prompt('Choisissez un schéma à charger:\n' + schemeList);
        const index = parseInt(choice);
        
        if (index >= 0 && index < this.schemes.length) {
            this.loadState(this.schemes[index].state);
            this.saveState();
        }
    }
    
    exportPNG() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 1200;
        canvas.height = 800;
        
        // Dessiner le terrain
        ctx.drawImage(this.canvas, 0, 0);
        
        // Dessiner les joueurs
        this.players.forEach(player => {
            ctx.fillStyle = player.color;
            ctx.beginPath();
            ctx.arc(player.x, player.y, 20, 0, 2 * Math.PI);
            ctx.fill();
            
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.stroke();
            
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(player.number, player.x, player.y + 5);
        });
        
        // Télécharger
        const link = document.createElement('a');
        link.download = 'tactique_football.png';
        link.href = canvas.toDataURL();
        link.click();
    }
    
    getTacticPositions(tactic) {
        const tactics = {
            '442': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 250, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 470, number: 5, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 400, y: 180, number: 6, name: 'Milieu Droit', position: 'MID' },
                    { x: 400, y: 280, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 370, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 470, number: 9, name: 'Milieu Gauche', position: 'MID' },
                    { x: 550, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 550, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 750, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 470, number: 5, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 600, y: 180, number: 6, name: 'Milieu Gauche', position: 'MID' },
                    { x: 600, y: 280, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 370, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 470, number: 9, name: 'Milieu Droit', position: 'MID' },
                    { x: 450, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 450, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ]
            },
            '433': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 250, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 470, number: 5, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 400, y: 220, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 400, y: 325, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 430, number: 8, name: 'Milieu Défensif', position: 'MID' },
                    { x: 550, y: 180, number: 9, name: 'Ailier Droit', position: 'ATT' },
                    { x: 550, y: 325, number: 10, name: 'Avant-Centre', position: 'ATT' },
                    { x: 550, y: 470, number: 11, name: 'Ailier Gauche', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 750, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 470, number: 5, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 600, y: 220, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 600, y: 325, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 430, number: 8, name: 'Milieu Défensif', position: 'MID' },
                    { x: 450, y: 180, number: 9, name: 'Ailier Gauche', position: 'ATT' },
                    { x: 450, y: 325, number: 10, name: 'Avant-Centre', position: 'ATT' },
                    { x: 450, y: 470, number: 11, name: 'Ailier Droit', position: 'ATT' }
                ]
            },
            '352': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 380, y: 150, number: 5, name: 'Piston Droit', position: 'MID' },
                    { x: 400, y: 220, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 280, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 370, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 380, y: 500, number: 9, name: 'Piston Gauche', position: 'MID' },
                    { x: 550, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 550, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 620, y: 150, number: 5, name: 'Piston Gauche', position: 'MID' },
                    { x: 600, y: 220, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 280, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 370, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 620, y: 500, number: 9, name: 'Piston Droit', position: 'MID' },
                    { x: 450, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 450, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ]
            },
            '4231': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 250, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 470, number: 5, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 380, y: 280, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 380, y: 370, number: 7, name: 'Milieu Défensif', position: 'MID' },
                    { x: 480, y: 180, number: 8, name: 'Milieu Offensif', position: 'MID' },
                    { x: 480, y: 325, number: 9, name: 'Meneur de Jeu', position: 'MID' },
                    { x: 480, y: 470, number: 10, name: 'Milieu Offensif', position: 'MID' },
                    { x: 550, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 750, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 470, number: 5, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 620, y: 280, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 620, y: 370, number: 7, name: 'Milieu Défensif', position: 'MID' },
                    { x: 520, y: 180, number: 8, name: 'Milieu Offensif', position: 'MID' },
                    { x: 520, y: 325, number: 9, name: 'Meneur de Jeu', position: 'MID' },
                    { x: 520, y: 470, number: 10, name: 'Milieu Offensif', position: 'MID' },
                    { x: 450, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ]
            },
            '541': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 220, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 220, y: 250, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 325, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 400, number: 5, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 470, number: 6, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 380, y: 180, number: 7, name: 'Milieu Droit', position: 'MID' },
                    { x: 400, y: 280, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 370, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 380, y: 470, number: 10, name: 'Milieu Gauche', position: 'MID' },
                    { x: 550, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 780, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 780, y: 250, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 325, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 400, number: 5, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 470, number: 6, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 620, y: 180, number: 7, name: 'Milieu Gauche', position: 'MID' },
                    { x: 600, y: 280, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 370, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 620, y: 470, number: 10, name: 'Milieu Droit', position: 'MID' },
                    { x: 450, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ]
            },
            '343': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 380, y: 150, number: 5, name: 'Piston Droit', position: 'MID' },
                    { x: 400, y: 250, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 400, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 380, y: 500, number: 8, name: 'Piston Gauche', position: 'MID' },
                    { x: 550, y: 180, number: 9, name: 'Ailier Droit', position: 'ATT' },
                    { x: 550, y: 325, number: 10, name: 'Avant-Centre', position: 'ATT' },
                    { x: 550, y: 470, number: 11, name: 'Ailier Gauche', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 620, y: 150, number: 5, name: 'Piston Gauche', position: 'MID' },
                    { x: 600, y: 250, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 400, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 620, y: 500, number: 8, name: 'Piston Droit', position: 'MID' },
                    { x: 450, y: 180, number: 9, name: 'Ailier Gauche', position: 'ATT' },
                    { x: 450, y: 325, number: 10, name: 'Avant-Centre', position: 'ATT' },
                    { x: 450, y: 470, number: 11, name: 'Ailier Droit', position: 'ATT' }
                ]
            },
            '532': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 220, y: 200, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 220, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 325, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 370, number: 5, name: 'Défenseur Central', position: 'DEF' },
                    { x: 220, y: 450, number: 6, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 400, y: 220, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 325, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 430, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 550, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 550, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 780, y: 200, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 780, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 325, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 370, number: 5, name: 'Défenseur Central', position: 'DEF' },
                    { x: 780, y: 450, number: 6, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 600, y: 220, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 325, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 430, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 450, y: 280, number: 10, name: 'Attaquant', position: 'ATT' },
                    { x: 450, y: 370, number: 11, name: 'Attaquant', position: 'ATT' }
                ]
            },
            '4141': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 250, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 470, number: 5, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 380, y: 325, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 480, y: 180, number: 7, name: 'Milieu Droit', position: 'MID' },
                    { x: 480, y: 280, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 480, y: 370, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 480, y: 470, number: 10, name: 'Milieu Gauche', position: 'MID' },
                    { x: 550, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 750, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 470, number: 5, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 620, y: 325, number: 6, name: 'Milieu Défensif', position: 'MID' },
                    { x: 520, y: 180, number: 7, name: 'Milieu Gauche', position: 'MID' },
                    { x: 520, y: 280, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 520, y: 370, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 520, y: 470, number: 10, name: 'Milieu Droit', position: 'MID' },
                    { x: 450, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ]
            },
            '451': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 180, number: 2, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 250, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 470, number: 5, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 380, y: 150, number: 6, name: 'Milieu Droit', position: 'MID' },
                    { x: 400, y: 220, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 325, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 430, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 380, y: 500, number: 10, name: 'Milieu Gauche', position: 'MID' },
                    { x: 550, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 180, number: 2, name: 'Défenseur Gauche', position: 'DEF' },
                    { x: 750, y: 280, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 370, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 470, number: 5, name: 'Défenseur Droit', position: 'DEF' },
                    { x: 620, y: 150, number: 6, name: 'Milieu Gauche', position: 'MID' },
                    { x: 600, y: 220, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 325, number: 8, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 430, number: 9, name: 'Milieu Central', position: 'MID' },
                    { x: 620, y: 500, number: 10, name: 'Milieu Droit', position: 'MID' },
                    { x: 450, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ]
            },
            '3421': {
                teamA: [
                    { x: 150, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 250, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 250, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 380, y: 150, number: 5, name: 'Piston Droit', position: 'MID' },
                    { x: 400, y: 250, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 400, y: 400, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 380, y: 500, number: 8, name: 'Piston Gauche', position: 'MID' },
                    { x: 500, y: 250, number: 9, name: 'Meneur Offensif', position: 'MID' },
                    { x: 500, y: 400, number: 10, name: 'Meneur Offensif', position: 'MID' },
                    { x: 550, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ],
                teamB: [
                    { x: 850, y: 325, number: 1, name: 'Gardien', position: 'GK' },
                    { x: 750, y: 220, number: 2, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 325, number: 3, name: 'Défenseur Central', position: 'DEF' },
                    { x: 750, y: 430, number: 4, name: 'Défenseur Central', position: 'DEF' },
                    { x: 620, y: 150, number: 5, name: 'Piston Gauche', position: 'MID' },
                    { x: 600, y: 250, number: 6, name: 'Milieu Central', position: 'MID' },
                    { x: 600, y: 400, number: 7, name: 'Milieu Central', position: 'MID' },
                    { x: 620, y: 500, number: 8, name: 'Piston Droit', position: 'MID' },
                    { x: 500, y: 250, number: 9, name: 'Meneur Offensif', position: 'MID' },
                    { x: 500, y: 400, number: 10, name: 'Meneur Offensif', position: 'MID' },
                    { x: 450, y: 325, number: 11, name: 'Avant-Centre', position: 'ATT' }
                ]
            }
        };

        if (!tactics[tactic]) {
            return this.getTacticPositions('442'); // Par défaut 4-4-2
        }

        return tactics[tactic];
    }

    applyTactic(tactic) {
        if (!tactic) return;
        
        const positions = this.getTacticPositions(tactic);
        
        // Réinitialiser les joueurs existants
        this.players = [];
        this.playersContainer.innerHTML = '';
        
        // Créer les joueurs avec les nouvelles positions
        positions.teamA.forEach(pos => this.createPlayer(pos, 'A'));
        positions.teamB.forEach(pos => this.createPlayer(pos, 'B'));
        
        this.updatePlayersList();
        this.saveState();
        
        // Animation de déploiement
        this.players.forEach((player, index) => {
            setTimeout(() => {
                player.element.style.opacity = '0';
                player.element.style.transform = 'scale(0.5)';
                setTimeout(() => {
                    player.element.style.transition = 'all 0.5s ease';
                    player.element.style.opacity = '1';
                    player.element.style.transform = 'scale(1)';
                }, 50);
            }, index * 50);
        });
    }

    handleResize() {
        // Gérer le responsive
        if (window.innerWidth <= 768) {
            this.resetView();
        }
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    new FootballTactics();
});
