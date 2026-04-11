# Projet Phi-3 Chat App (Basé sur Ollama)

Une application de messagerie (chat) interactive intégrant le modèle de langage **Phi-3**, propulsé par l'outil local **Ollama**.

Cette version du projet utilise Ollama comme moteur pour faire tourner le modèle, ce qui rend l'API de notre backend très légère :
1. **Un Backend (FastAPI)** qui reçoit les requêtes du frontend et les transmet à Ollama.
2. **Un Frontend** (HTML/CSS/JS) offrant une interface utilisateur élégante pour discuter avec l'IA.

---

## 📢 Note Importante Alternative

> **ℹ️ Si vous avez besoin de démarrer le projet SANS Ollama (en utilisant directement les librairies de Hugging Face / Transformers localement), veuillez consulter la branche `version-transformers` du dépôt (tapez `git checkout version-transformers`).**

---

## 📂 Structure du projet

```text
phi3-chat-app/
├── backend/
│   ├── main.py            # Code source de l'API (FastAPI communicant avec l'API Ollama)
│   └── requirements.txt   # Dépendances Python nécessaires (fastapi, uvicorn, requests, pydantic)
└── frontend/
    ├── index.html         # Page principale de l'interface
    ├── style.css          # Styles personnalisés
    └── script.js          # Logique d'affichage et appels à l'API
```

---

## 🚀 Utilisation (Étape par Étape)

### Étape 1 : Installation et Démarrage de Ollama

Puisque ce projet utilise l'outil Ollama en arrière-plan, il faut l'installer :
1. Téléchargez et installez Ollama depuis [le site officiel ollama.com](https://ollama.com/).
2. Lancez l'application Ollama.
3. Ouvrez un terminal et téléchargez/démarrez le modèle **Phi-3** :
   ```bash
   ollama pull phi3
   ```
   (Laissez le modèle en tâche de fond continuer de tourner, ou vérifiez qu'Ollama est bien actif dans votre barre des tâches).

### Étape 2 : Configuration du Backend

Le backend sert de "pont" entre le frontend et Ollama. Voici comment le démarrer :

1. Ouvrez un terminal (ex: PowerShell ou invite de commande).
2. Déplacez-vous dans le dossier `backend` :
   ```bash
   cd chemin/vers/phi3-chat-app/backend
   ```
3. *(Optionnel mais recommandé)* Créez et activez un environnement virtuel Python :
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
Le serveur Backend va démarrer sur **http://localhost:8000** et est prêt à relayer vos messages à Ollama.

### Étape 3 : Démarrage du Frontend

Vous pouvez lancer l'interface web via plusieurs méthodes :

**Méthode avec un serveur Python de base** :
1. Dans un autre terminal, déplacez-vous dans le dossier `frontend` :
   ```bash
   cd chemin/vers/phi3-chat-app/frontend
   ```
2. Instancierez un petit serveur web :
   ```bash
   python -m http.server 3000
   ```
3. Ouvrez votre navigateur sur l'adresse : **http://localhost:3000**

**Méthode Alternative (avec VSCode)** :
1. Faites un clic droit sur le fichier `index.html` situé dans le dossier `frontend` depuis l'interface de Visual Studio Code.
2. Sélectionnez **"Open with Live Server"**. Le navigateur s'ouvrira de lui-même.

### Étape 4 : Débutez le Chat 💬!

Sur la page web que vous venez d'ouvrir, tapez un message dans le champ de saisie en bas et appuyez sur la touche Entrée. L'application transmettra le message au backend, qui lui, interrogera Ollama !

---

## 🛠️ Dépannage

- **Erreur de connexion (500) avec Ollama :** 
  Assurez-vous qu'Ollama fonctionne bien sur votre ordinateur. Vous pouvez tester si Ollama répond en ouvrant l'adresse `http://localhost:11434` dans votre navigateur (cela devrait afficher un message basique "Ollama is running").
- **Le frontend bloque / Failed to Fetch :** 
  Vérifiez que votre backend (`uvicorn main:app`) tourne toujours et n'a pas affiché de message d'erreur rouge dans son terminal.
