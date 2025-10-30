# 📱 Guide Complet : Publier OhCoach sur Google Play

Guide pas-à-pas pour publier votre application sur Google Play Store.

## ⏱️ Temps estimé : 2-3 heures

---

## 📋 Checklist avant de commencer

- [ ] Compte Google (Gmail)
- [ ] 25$ USD pour les frais d'inscription Google Play Developer
- [ ] Carte de crédit/débit valide
- [ ] Application testée et fonctionnelle
- [ ] Captures d'écran de l'application
- [ ] Icône de l'application (1024x1024px)
- [ ] Description de l'application rédigée

---

## 🎯 Étape 1 : Créer un compte Google Play Developer

### 1.1 S'inscrire

1. Aller sur https://play.google.com/console/signup
2. Se connecter avec votre compte Google
3. Accepter l'accord de distribution
4. Payer les frais d'inscription (25$ USD, paiement unique)

### 1.2 Informations du compte

Remplir :
- Type de compte : **Individuel** ou **Organisation**
- Nom du développeur (visible sur Google Play)
- Email de contact
- Site web (optionnel)
- Numéro de téléphone

**⏰ Temps de validation : 1-2 jours**

---

## 🔨 Étape 2 : Préparer l'application

### 2.1 Configurer le projet

```bash
cd /chemin/vers/OhCoach

# Vérifier app.json
```

Dans `app.json`, assurez-vous d'avoir :

```json
{
  "expo": {
    "name": "OhCoach",
    "slug": "ohcoach",
    "version": "1.0.0",
    "android": {
      "package": "com.votrenom.ohcoach",  // ⚠️ Changez ici
      "versionCode": 1,
      "permissions": [
        "INTERNET",
        "CAMERA",
        "READ_EXTERNAL_STORAGE",
        "WRITE_EXTERNAL_STORAGE"
      ]
    }
  }
}
```

### 2.2 Créer les assets requis

#### Icône de l'application (obligatoire)
- Taille : 1024x1024px
- Format : PNG
- Fond : Opaque (pas transparent)
- Emplacement : `assets/icon.png`

#### Bannière (feature graphic)
- Taille : 1024x500px
- Format : PNG ou JPG
- Texte lisible, pas de bordure

#### Captures d'écran
Minimum **2 captures**, maximum **8** :
- **Téléphone** : 1080x1920px ou 1080x2340px
- **Tablette 7"** : 1200x1920px
- Format : PNG ou JPG (24-bit)

**💡 Astuce** : Utilisez un émulateur Android pour prendre les captures

---

## 🏗️ Étape 3 : Build l'application

### 3.1 Installer EAS CLI

```bash
npm install -g eas-cli

# Se connecter
eas login
```

### 3.2 Configurer EAS

```bash
# Initialiser EAS dans le projet
eas build:configure
```

Cela créera `eas.json` avec les profils de build.

### 3.3 Build pour production

```bash
# Build Android App Bundle (.aab)
eas build --platform android --profile production
```

**Options pendant le build :**
1. Generate a new Android Keystore? → **Yes**
2. Attendre la fin du build (15-30 minutes)

### 3.4 Télécharger le fichier AAB

Une fois le build terminé :
```bash
# Lister les builds
eas build:list

# Télécharger le fichier
# Le lien de téléchargement sera affiché dans la console
```

Vous aurez un fichier : `ohcoach-[version].aab`

---

## 🚀 Étape 4 : Créer l'application sur Google Play Console

### 4.1 Créer une nouvelle app

1. Aller sur https://play.google.com/console
2. Cliquer sur **"Créer une application"**
3. Remplir :
   - **Nom** : OhCoach
   - **Langue par défaut** : Français (France)
   - **Type** : Application ou jeu → **Application**
   - **Gratuite ou payante** : **Gratuite**
4. Accepter les déclarations
5. Cliquer sur **"Créer l'application"**

### 4.2 Remplir la fiche du Play Store

#### A. Fiche du Play Store

1. **Aller dans** : Présence sur le Play Store → Fiche principale

2. **Description courte** (80 caractères max) :
```
App sportive avec messagerie en temps réel et tableau tactique
```

3. **Description complète** (4000 caractères max) :
```
OhCoach - L'application tout-en-un pour les équipes sportives

🏆 FONCTIONNALITÉS PRINCIPALES

📱 MESSAGERIE EN TEMPS RÉEL
• Chat de groupe style WhatsApp
• Conversations privées avec les joueurs
• Indicateur "en train d'écrire"
• Notifications instantanées

⚽ GESTION D'ÉQUIPES
• Créez et gérez plusieurs équipes
• Liste complète des joueurs
• Suivi des présences
• Calendrier des matchs
• Statistiques détaillées

🎨 TABLEAU TACTIQUE INTERACTIF
• Terrain de football réaliste
• Positionnement des joueurs
• Sauvegarde de vos tactiques
• Parfait pour préparer les matchs

👥 POUR QUI ?
• Entraîneurs sportifs
• Coachs d'équipes
• Responsables de clubs
• Parents d'équipes jeunes

🔒 SÉCURISÉ ET PRIVÉ
• Connexion sécurisée
• Données chiffrées
• Contrôle des accès

Téléchargez OhCoach et améliorez la communication avec votre équipe !
```

4. **Captures d'écran**
   - Uploader 2-8 captures pour téléphone
   - (Optionnel) 2-8 captures pour tablette 7"

5. **Icône de l'application**
   - Uploader votre `icon.png` (512x512px min)

6. **Bannière graphique**
   - Uploader votre feature graphic (1024x500px)

7. **Catégorie d'application**
   - Type : **Sports**
   - Sous-catégorie : Sport d'équipe

8. **Coordonnées**
   - Email : support@ohcoach.com (ou votre email)
   - Site web : (optionnel)
   - Numéro de téléphone : (optionnel)

9. **Enregistrer**

#### B. Classification du contenu

1. **Aller dans** : Politique → Classification du contenu
2. Répondre au questionnaire :
   - Type d'app : Communication
   - Public cible : 3 ans et plus
   - Contenu violent : Non
   - Contenu sexuel : Non
   - Etc.
3. **Enregistrer et soumettre**

#### C. Public cible et contenu

1. **Aller dans** : Politique → Public cible et contenu
2. **Groupe d'âge** : Sélectionner "13 ans et plus"
3. **Contenu pour enfants** : Non
4. **Enregistrer**

#### D. Données de sécurité

1. **Aller dans** : Politique → Données de sécurité
2. **Données collectées** :
   - Email (optionnel)
   - Nom (optionnel)
   - Messages (pour la messagerie)
3. **Chiffrement** : Oui (en transit)
4. **Partage de données** : Non
5. **Enregistrer**

---

## 📦 Étape 5 : Créer une version de production

### 5.1 Aller dans Production

1. **Menu** : Production → Versions
2. Cliquer sur **"Créer une version"**
3. Sélectionner **"App bundle"**

### 5.2 Uploader l'AAB

1. Cliquer sur **"Importer"**
2. Sélectionner votre fichier `ohcoach-[version].aab`
3. Attendre l'upload (quelques minutes)

### 5.3 Notes de version

Ajouter les notes de version en français :

```
Version 1.0.0 - Première version

✨ Nouveautés
• Messagerie en temps réel style WhatsApp
• Gestion complète d'équipes sportives
• Tableau tactique interactif
• Profil utilisateur personnalisable

Cette version initiale vous permet de communiquer efficacement avec votre équipe et de préparer vos tactiques.
```

### 5.4 Nom de la version

- **Nom** : 1.0.0 (initial release)

### 5.5 Examiner et déployer

1. Cliquer sur **"Examiner la version"**
2. Vérifier que tout est OK
3. Cliquer sur **"Commencer le déploiement en production"**

---

## ⏳ Étape 6 : Examen par Google

### Durée : 1 à 7 jours

Google va examiner votre application pour vérifier :
- ✅ Conformité aux règles du Play Store
- ✅ Sécurité
- ✅ Fonctionnement correct
- ✅ Contenu approprié

### Statut de la révision

Vous recevrez un email et pouvez suivre sur la console :
- **En cours d'examen** : Google teste l'app
- **Approuvée** : Félicitations ! 🎉
- **Rejetée** : Corriger les problèmes mentionnés

---

## ✅ Étape 7 : Publication réussie !

### Une fois approuvée :

1. **L'app apparaît sur Google Play** sous 24-48h
2. **Cherchez** : "OhCoach" sur Google Play
3. **Partagez** : Le lien de votre app avec votre équipe

### Lien de votre app :
```
https://play.google.com/store/apps/details?id=com.votrenom.ohcoach
```

---

## 🔄 Mises à jour futures

### Pour publier une mise à jour :

1. **Incrémenter les versions** dans `app.json` :
```json
{
  "version": "1.1.0",  // Version affichée
  "android": {
    "versionCode": 2    // Incrémenter +1
  }
}
```

2. **Build nouvelle version** :
```bash
eas build --platform android --profile production
```

3. **Créer nouvelle version** dans Google Play Console

4. **Uploader le nouveau AAB**

5. **Ajouter notes de version**

6. **Déployer**

---

## 📊 Après publication

### Analytics

Google Play Console vous donne :
- 📈 Nombre de téléchargements
- ⭐ Notes et avis des utilisateurs
- 📉 Taux de désinstallation
- 🐛 Rapports de crash
- 💰 (Si app payante) Revenus

### Promotion

1. **Partager le lien** sur les réseaux sociaux
2. **Email** à vos utilisateurs potentiels
3. **Site web** avec badge Google Play
4. **QR code** pour installation rapide

### Badge Google Play

Code HTML pour votre site :
```html
<a href="https://play.google.com/store/apps/details?id=com.votrenom.ohcoach">
  <img alt="Disponible sur Google Play"
       src="https://play.google.com/intl/en_us/badges/static/images/badges/fr_badge_web_generic.png"
       height="80"/>
</a>
```

---

## 🆘 Problèmes courants

### App rejetée

**Raison** : Politique de confidentialité manquante
**Solution** : Ajouter une page de politique de confidentialité

**Raison** : Permissions non justifiées
**Solution** : Retirer les permissions inutiles de `app.json`

**Raison** : Contenu inapproprié
**Solution** : Revoir le contenu de l'app

### Build échoue

```bash
# Voir les logs détaillés
eas build:view [BUILD_ID]

# Nettoyer et rebuild
rm -rf node_modules
npm install
eas build --platform android --profile production
```

### Keystore perdu

⚠️ **IMPORTANT** : Sauvegardez votre keystore !

EAS le garde pour vous, mais notez votre identifiant de projet :
```bash
eas whoami
eas credentials
```

---

## 📝 Checklist finale

Avant de soumettre, vérifiez :

- [ ] App testée sur plusieurs appareils
- [ ] Pas de bugs critiques
- [ ] Toutes les fonctionnalités marchent
- [ ] Description complète et claire
- [ ] Captures d'écran de qualité
- [ ] Icône professionnelle
- [ ] Politique de confidentialité (si collecte de données)
- [ ] Email de contact valide
- [ ] Classification du contenu remplie
- [ ] Public cible défini
- [ ] Notes de version rédigées

---

## 🎉 Félicitations !

Votre application OhCoach est maintenant sur Google Play ! 🚀

Pour toute question : support@ohcoach.com
