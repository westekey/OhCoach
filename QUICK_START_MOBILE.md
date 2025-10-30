# 🚀 Démarrage Rapide - OhCoach Mobile

## Installation en 5 minutes

### 1️⃣ Installer les dépendances

```bash
# Aller dans le dossier du projet
cd OhCoach

# Copier le package.json mobile
cp package-mobile.json package.json

# Installer
npm install
```

### 2️⃣ Installer Expo CLI

```bash
npm install -g expo-cli
```

### 3️⃣ Lancer l'application

```bash
npm start
```

### 4️⃣ Tester sur votre téléphone

1. **Télécharger Expo Go** sur votre Android
   - Google Play : https://play.google.com/store/apps/details?id=host.exp.exponent

2. **Scanner le QR code** affiché dans le terminal

3. **Attendre le chargement** (30 secondes - 1 minute)

4. **Voilà !** L'app est lancée sur votre téléphone 🎉

---

## 📱 Fonctionnalités disponibles

### ✅ Ce qui marche déjà :

- ✅ Écrans de connexion/inscription
- ✅ Navigation entre les onglets
- ✅ Interface de messagerie (UI complète)
- ✅ Liste des équipes
- ✅ Détails d'équipe avec joueurs/matchs/stats
- ✅ Tableau tactique interactif
- ✅ Profil utilisateur

### ⚠️ Ce qui nécessite un serveur backend :

- ⚠️ Authentification réelle (login/register)
- ⚠️ Messages en temps réel
- ⚠️ Synchronisation des données

---

## 🔧 Configuration du serveur

### Option 1 : Serveur local (développement)

1. **Démarrer le serveur Flask** (dans un autre terminal) :
```bash
python app.py
```

2. **Trouver l'IP de votre ordinateur** :
```bash
# Sur Mac/Linux
ifconfig | grep "inet "

# Sur Windows
ipconfig
```

3. **Modifier les URLs** dans les fichiers :
   - `mobile/screens/LoginScreen.js`
   - `mobile/screens/RegisterScreen.js`
   - `mobile/screens/ConversationsScreen.js`
   - `mobile/screens/ChatScreen.js`

Remplacer :
```javascript
const API_URL = 'http://localhost:5000';
```

Par (exemple avec IP 192.168.1.100) :
```javascript
const API_URL = 'http://192.168.1.100:5000';
```

### Option 2 : Serveur en ligne (production)

Déployer votre backend sur :
- **Heroku** (gratuit)
- **Railway** (gratuit)
- **Render** (gratuit)
- **DigitalOcean** (payant)

Puis mettre l'URL dans les fichiers :
```javascript
const API_URL = 'https://votre-app.herokuapp.com';
```

---

## 🎨 Personnalisation rapide

### Changer les couleurs

Dans chaque fichier de screen, modifier :
```javascript
const styles = StyleSheet.create({
  // Couleur principale
  backgroundColor: '#2563eb',  // ← Changez ici

  // Couleur de fond
  container: {
    backgroundColor: '#0f172a',  // ← Et ici
  },
});
```

### Changer le nom de l'app

Dans `app.json` :
```json
{
  "expo": {
    "name": "VotreNom",  // ← Changez ici
    "slug": "votrenom",  // ← Et ici
  }
}
```

---

## 🐛 Problèmes courants

### Erreur "Metro Bundler error"

```bash
# Nettoyer le cache
expo start -c
```

### Erreur "Unable to resolve module"

```bash
# Réinstaller les dépendances
rm -rf node_modules
npm install
```

### L'app ne charge pas sur le téléphone

1. Vérifier que le téléphone et l'ordinateur sont sur le **même Wi-Fi**
2. Désactiver les VPN
3. Autoriser Expo dans le pare-feu

### Problème avec les icônes

```bash
# Réinstaller react-native-vector-icons
npm uninstall react-native-vector-icons
npm install react-native-vector-icons
```

---

## 📚 Documentation complète

- **Installation complète** : Voir `MOBILE_README.md`
- **Publication Google Play** : Voir `GOOGLE_PLAY_GUIDE.md`

---

## 💡 Prochaines étapes

1. ✅ Tester l'app sur votre téléphone
2. 📝 Configurer le serveur backend
3. 🎨 Personnaliser les couleurs et textes
4. 📸 Prendre des captures d'écran
5. 🚀 Builder pour Google Play (voir GOOGLE_PLAY_GUIDE.md)

---

## 🆘 Besoin d'aide ?

### Ressources utiles :
- Documentation Expo : https://docs.expo.dev/
- Forum Expo : https://forums.expo.dev/
- Discord Expo : https://chat.expo.dev/

### Questions fréquentes :

**Q : Combien coûte la publication sur Google Play ?**
R : 25$ USD (paiement unique, à vie)

**Q : Combien de temps prend l'examen par Google ?**
R : 1 à 7 jours en moyenne

**Q : L'app marchera sur iPhone ?**
R : Oui, mais il faut build pour iOS séparément (Apple Developer 99$/an)

**Q : Puis-je tester sans compte développeur ?**
R : Oui ! Utilisez Expo Go (gratuit)

---

## 🎉 C'est tout !

Votre app mobile sportive est prête à être testée !

**Bon développement ! ⚽📱**
