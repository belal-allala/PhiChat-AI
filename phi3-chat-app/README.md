# Projet Phi-3 Chat App

Une application de messagerie (chat) interactive intégrant le modèle génératif d'intelligence artificielle **Microsoft Phi-3-mini-4k-instruct**.

Ce projet est découpé en deux parties principales :
1. **Un Backend (FastAPI)** qui héberge et exécute localement le modèle Phi-3 en utilisant la librairie Hugging Face `transformers`.
2. **Un Frontend** (HTML/CSS/JS) offrant une interface utilisateur élégante pour communiquer avec l'IA.

---

## 📂 Structure du projet

```text
phi3-chat-app/
├── backend/
│   ├── main.py            # Code source de l'API (FastAPI + modèle IA)
│   └── requirements.txt   # Dépendances Python nécessaires (FastAPI, torch, transformers, etc.)
└── frontend/
    ├── index.html         # Page principale de l'interface
    ├── style.css          # Styles personnalisés
    └── script.js          # Logique d'affichage et appels à l'API
```

---

## 🚀 Utilisation (Étape par Étape)

### Étape 1 : Prérequis

Assurez-vous d'avoir installé sur votre machine :
- Python 3.9+ (ou version plus récente).
- Optionnel : Un éditeur de code tel que VSCode équipé de l'extension *Live Server*.

> **⚠️ NOTE IMPORTANTE SUR LE MODÈLE**: Le modèle Phi-3 n'est pas inclus directement dans le code source de ce projet. Lors du **tout premier démarrage** du backend, le modèle sera automatiquement téléchargé depuis les serveurs d'Hugging Face (environ plusieurs Go). Prévoyez une bonne connexion internet et un peu de patience. Les lancements ultérieurs seront instantanés car le modèle sera mis en cache sur votre ordinateur !

### Étape 2 : Configuration du Backend

Le backend se charge de faire fonctionner l'Intelligence Artificielle. Voici comment le démarrer :

1. Ouvrez un terminal (ex: PowerShell ou l'invite de commande).
2. Déplacez-vous dans le dossier `backend` du projet :
   ```bash
   cd chemin/vers/phi3-chat-app/backend
   ```
3. *(Optionnel mais recommandé)* Créez un environnement virtuel Python pour ne pas polluer votre système :
   ```bash
   python -m venv venv
   # Pour activer l'environnement virtuel sous Windows :
   venv\Scripts\activate
   ```
4. Installez toutes les dépendances requises :
   ```bash
   pip install -r requirements.txt
   ```
5. Lancez le serveur FastAPI :
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```
Le serveur va démarrer sur **http://localhost:8000**. Le modèle commencera son chargement (et éventuellement son téléchargement si c'est la première fois). Attendez le message de succès dans la console (`✅ Modèle chargé en RAM...`).

### Étape 3 : Démarrage du Frontend

Maintenant que le cerveau (le backend) fonctionne, vous pouvez lancer l'interface utilisateur. Vous pouvez ouvrir un deuxième onglet sur votre terminal ou lancer l'interface via d'autres méthodes :

**Méthode la plus simple** (Serveur Python intégré) :
1. Déplacez-vous dans le dossier `frontend` :
   ```bash
   cd chemin/vers/phi3-chat-app/frontend
   ```
2. Instancierez un petit serveur web :
   ```bash
   python -m http.server 3000
   ```
3. Ouvrez votre navigateur internet sur l'adresse : **http://localhost:3000**

**Alternatif (avec VSCode)** :
1. Faites un clic droit sur le fichier `index.html` situé dans le dossier `frontend`.
2. Sélectionnez **"Open with Live Server"**. Le navigateur s'ouvrira tout seul.

### Étape 4 : Débutez le Chat 💬!

Sur la page web que vous venez d'ouvrir, tapez un message dans le champ de saisie en bas et appuyez sur la touche Entrée. L'IA Phi-3 traitera votre demande et vous répondra après quelques secondes de réflexion !

---

## 🛠️ Dépannage

- **Erreur de connexion ("Failed to fetch" ou similaire côté frontend) :** 
  Vérifiez que le backend (`uvicorn`) est bien allumé dans votre terminal et tourne bien sur le port `8000`.
- **Mémoire insuffisante :** 
  Si l'application plante au lancement du backend de manière subite, il se peut que votre appareil manque de mémoire RAM ou de mémoire vidéo (VRAM) pour faire tourner le modèle. Les processus gourmands en arrière-plan devront être fermés.
