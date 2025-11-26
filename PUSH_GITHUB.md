# Guide pour pousser votre code sur GitHub

## 🔐 Problème d'authentification

L'erreur HTTP 400 indique un problème d'authentification avec GitHub. Voici plusieurs solutions :

---

## ✅ Solution 1 : Utiliser GitHub Desktop (LE PLUS SIMPLE)

1. **Téléchargez GitHub Desktop** : https://desktop.github.com/
2. **Installez et connectez-vous** avec votre compte GitHub
3. **Ajoutez votre repository** :
   - File → Add Local Repository
   - Sélectionnez le dossier `/Users/redaelhajjaji/Documents/portfolio`
4. **Publiez le repository** :
   - Cliquez sur "Publish repository"
   - Cochez "Keep this code private" si vous voulez (ou laissez décoché pour public)
   - Cliquez sur "Publish repository"

---

## ✅ Solution 2 : Utiliser un Personal Access Token (Recommandé)

1. **Créer un token GitHub** :
   - Allez sur https://github.com/settings/tokens
   - Cliquez sur "Generate new token" → "Generate new token (classic)"
   - Donnez-lui un nom : "Portfolio Push"
   - Cochez la case `repo` (accès complet aux repositories)
   - Cliquez sur "Generate token"
   - **COPIEZ LE TOKEN** (vous ne le reverrez plus !)

2. **Mettre à jour le remote avec le token** :
   ```bash
   cd /Users/redaelhajjaji/Documents/portfolio
   git remote set-url origin https://VOTRE_TOKEN@github.com/Redahj03/Portfolio_Mohamed.git
   ```

3. **Pousser le code** :
   ```bash
   git push -u origin main
   ```

---

## ✅ Solution 3 : Utiliser SSH (Plus sécurisé)

1. **Générer une clé SSH** (si vous n'en avez pas) :
   ```bash
   ssh-keygen -t ed25519 -C "votre-email@example.com"
   # Appuyez sur Entrée pour accepter l'emplacement par défaut
   # Entrez un mot de passe (ou laissez vide)
   ```

2. **Ajouter la clé à GitHub** :
   ```bash
   # Copier la clé publique
   cat ~/.ssh/id_ed25519.pub
   # Copiez tout le contenu affiché
   ```
   - Allez sur https://github.com/settings/keys
   - Cliquez sur "New SSH key"
   - Collez la clé et sauvegardez

3. **Changer le remote en SSH** :
   ```bash
   cd /Users/redaelhajjaji/Documents/portfolio
   git remote set-url origin git@github.com:Redahj03/Portfolio_Mohamed.git
   ```

4. **Pousser le code** :
   ```bash
   git push -u origin main
   ```

---

## ✅ Solution 4 : Uploader via l'interface web GitHub

Si les solutions précédentes ne fonctionnent pas :

1. **Allez sur** https://github.com/Redahj03/Portfolio_Mohamed
2. **Cliquez sur "uploading an existing file"**
3. **Glissez tous les fichiers** de votre dossier `portfolio` (sauf `node_modules` et `.git`)
4. **Ajoutez un message de commit** : "Initial commit - Portfolio"
5. **Cliquez sur "Commit changes"**

⚠️ **Note** : Cette méthode ne conserve pas l'historique Git, mais ça fonctionne !

---

## 🚀 Après avoir poussé le code

Une fois votre code sur GitHub, vous pouvez déployer sur Vercel :

1. Allez sur https://vercel.com
2. Connectez-vous avec GitHub
3. Cliquez sur "Add New Project"
4. Importez `Redahj03/Portfolio_Mohamed`
5. Cliquez sur "Deploy"
6. Votre site sera en ligne en 1-2 minutes !

---

## 📝 Commandes utiles

```bash
# Vérifier l'état
git status

# Voir les fichiers suivis
git ls-files

# Voir l'historique
git log --oneline

# Vérifier le remote
git remote -v
```

