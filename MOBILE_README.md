# 📱 OhCoach Mobile - Application Sportive avec Messagerie

Une application mobile native pour Android avec messagerie en temps réel, gestion d'équipes sportives et tableau tactique.

## 🎯 Fonctionnalités

### ✅ Messagerie en Temps Réel (Style WhatsApp)
- Chat de groupe et conversations privées
- Indicateur "en train d'écrire"
- Historique des messages
- Notifications de nouveaux messages
- Recherche de conversations

### ⚽ Gestion d'Équipes Sportives
- Création et gestion d'équipes
- Liste des joueurs avec numéros et positions
- Calendrier des matchs
- Statistiques d'équipe
- Présence des joueurs

### 🎨 Tableau Tactique Interactif
- Terrain de football réaliste
- Placement de joueurs
- Déplacement et numérotation des joueurs
- Sauvegarde des tactiques

### 👤 Profil Utilisateur
- Gestion du profil
- Paramètres de notifications
- Mode sombre
- Déconnexion sécurisée

## 📋 Prérequis

- Node.js >= 16.x
- npm ou yarn
- Compte Expo (gratuit)
- Android Studio (pour émulateur) ou appareil Android physique

## 🚀 Installation

### 1. Installer les dépendances

```bash
# Copier le package.json mobile
cp package-mobile.json package.json

# Installer les dépendances
npm install

# Ou avec yarn
yarn install
```

### 2. Installer Expo CLI globalement

```bash
npm install -g expo-cli
# Ou
npm install -g eas-cli
```

### 3. Créer un compte Expo

```bash
expo login
# Suivre les instructions pour créer un compte
```

## 🏃 Démarrage en Développement

### Option 1 : Avec Expo Go (Plus simple)

```bash
npm start
# Ou
expo start
```

1. Scanner le QR code avec l'app **Expo Go** (disponible sur Google Play)
2. L'application se chargera sur votre téléphone

### Option 2 : Avec émulateur Android

```bash
npm run android
```

### Option 3 : Avec appareil physique (USB)

1. Activer le mode développeur sur votre Android
2. Activer le débogage USB
3. Connecter votre appareil
4. Lancer : `npm run android`

## 📦 Build pour Google Play

### Étape 1 : Configuration du projet

```bash
# Se connecter à EAS
eas login

# Initialiser EAS dans le projet
eas build:configure
```

### Étape 2 : Configurer app.json

Modifiez `app.json` :
- Changez le `slug` pour un nom unique
- Modifiez `android.package` pour votre identifiant unique (ex: com.votreentreprise.ohcoach)

### Étape 3 : Build APK pour test

```bash
# Build APK (pour tests internes)
eas build --platform android --profile preview
```

Cela créera un fichier `.apk` que vous pouvez installer directement sur Android.

### Étape 4 : Build AAB pour Google Play

```bash
# Build Android App Bundle (pour Google Play)
eas build --platform android --profile production
```

Cela créera un fichier `.aab` à uploader sur Google Play Console.

### Étape 5 : Publier sur Google Play

1. **Créer un compte Google Play Developer** (25$ unique)
   - Aller sur https://play.google.com/console
   - S'inscrire et payer les frais

2. **Créer une nouvelle application**
   - Nom : OhCoach
   - Langue par défaut : Français
   - Type : Application

3. **Uploader le fichier AAB**
   - Aller dans "Production" > "Créer une version"
   - Uploader le fichier `.aab` généré par EAS
   - Remplir les informations requises

4. **Remplir les informations obligatoires**
   - Description courte et longue
   - Captures d'écran (téléphone et tablette)
   - Icône de l'application
   - Bannière graphique
   - Catégorie : Sports
   - Contenu : Tous publics

5. **Soumettre pour révision**
   - Google examinera votre app (1-7 jours)
   - Une fois approuvée, elle sera sur Google Play !

## 🔧 Configuration du Backend

L'application nécessite un serveur backend pour la messagerie.

### Modifier l'URL du serveur

Dans les fichiers suivants, changez `http://localhost:5000` par l'URL de votre serveur :

- `mobile/screens/LoginScreen.js`
- `mobile/screens/RegisterScreen.js`
- `mobile/screens/ConversationsScreen.js`
- `mobile/screens/ChatScreen.js`

Exemple :
```javascript
const API_URL = 'https://votre-serveur.com';
const SOCKET_URL = 'https://votre-serveur.com';
```

## 📱 Tester l'application

### Tests manuels recommandés

1. **Authentification**
   - Inscription avec email/mot de passe
   - Connexion
   - Déconnexion

2. **Messagerie**
   - Créer une conversation
   - Envoyer des messages
   - Voir l'indicateur "en train d'écrire"

3. **Équipes**
   - Créer une équipe
   - Ajouter des joueurs
   - Voir les statistiques

4. **Tableau tactique**
   - Ajouter des joueurs sur le terrain
   - Déplacer les joueurs
   - Sauvegarder une tactique

## 🎨 Personnalisation

### Couleurs

Modifiez les couleurs dans chaque fichier de screen :
- Bleu principal : `#2563eb`
- Fond sombre : `#0f172a`
- Fond clair : `#1e293b`

### Icône et splash screen

Placez vos images dans le dossier `assets/` :
- `icon.png` : 1024x1024px
- `splash.png` : 1242x2436px
- `adaptive-icon.png` : 1024x1024px (Android)

## 🐛 Dépannage

### L'app ne démarre pas
```bash
# Nettoyer le cache
expo start -c
```

### Problèmes de build
```bash
# Vérifier les logs
eas build:list

# Voir les détails d'un build
eas build:view [BUILD_ID]
```

### Problèmes de connexion au serveur
- Vérifier que le serveur backend est lancé
- Vérifier l'URL dans les fichiers
- Vérifier les permissions réseau sur Android

## 📚 Documentation

- [Documentation Expo](https://docs.expo.dev/)
- [Documentation React Native](https://reactnative.dev/)
- [Documentation EAS Build](https://docs.expo.dev/build/introduction/)
- [Guide Google Play](https://support.google.com/googleplay/android-developer)

## 🔐 Sécurité

### Avant de publier en production :

1. ✅ Changer toutes les clés secrètes dans `.env`
2. ✅ Utiliser HTTPS pour le serveur
3. ✅ Activer l'authentification JWT
4. ✅ Valider toutes les entrées utilisateur
5. ✅ Ajouter un rate limiting sur l'API
6. ✅ Chiffrer les données sensibles

## 📞 Support

Pour toute question ou problème :
- Email : support@ohcoach.com
- Documentation : [lien vers votre doc]

## 📄 Licence

© 2024 OhCoach. Tous droits réservés.
