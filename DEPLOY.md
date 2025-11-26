# Guide de déploiement gratuit du portfolio

## 🚀 Option 1 : Vercel (RECOMMANDÉ - Le plus simple)

### Avantages :
- ✅ Gratuit à vie
- ✅ Déploiement en 2 minutes
- ✅ URL personnalisée (votre-nom.vercel.app)
- ✅ Déploiement automatique à chaque push sur GitHub
- ✅ SSL/HTTPS automatique
- ✅ Très rapide (CDN global)

### Étapes :

1. **Créer un compte GitHub** (si vous n'en avez pas)
   - Allez sur https://github.com
   - Créez un compte gratuit

2. **Mettre votre code sur GitHub**


   ```bash
   # Dans le terminal, à la racine de votre projet
   git init
   git add .
   git commit -m "Initial commit - Portfolio"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/portfolio.git
   git push -u origin main
   ```

3. **Créer un compte Vercel**
   - Allez sur https://vercel.com
   - Cliquez sur "Sign Up" et connectez-vous avec GitHub

4. **Déployer votre projet**
   - Cliquez sur "Add New Project"
   - Importez votre repository GitHub
   - Vercel détectera automatiquement que c'est un projet Vite
   - Cliquez sur "Deploy"
   - Attendez 1-2 minutes

5. **Votre site est en ligne !**
   - Vous recevrez une URL comme : `votre-portfolio.vercel.app`
   - Vous pouvez la personnaliser dans les paramètres

---

## 🌐 Option 2 : Netlify (Alternative excellente)

### Avantages :
- ✅ Gratuit à vie
- ✅ Très simple à utiliser
- ✅ Déploiement par drag & drop possible
- ✅ SSL/HTTPS automatique

### Étapes :

1. **Créer un compte Netlify**
   - Allez sur https://www.netlify.com
   - Créez un compte gratuit (avec GitHub)

2. **Déployer votre projet**
   - Option A : Via GitHub (recommandé)
     - Connectez votre repository GitHub
     - Netlify détectera automatiquement Vite
     - Cliquez sur "Deploy"
   
   - Option B : Par drag & drop
     - Dans le terminal : `npm run build`
     - Allez sur Netlify, glissez le dossier `dist` dans la zone de déploiement

3. **Votre site est en ligne !**
   - URL : `votre-portfolio.netlify.app`

---

## 📦 Option 3 : GitHub Pages (Gratuit mais plus complexe)

### Avantages :
- ✅ Gratuit à vie
- ✅ Hébergé par GitHub
- ✅ URL : `votre-username.github.io/portfolio`

### Étapes :

1. **Créer un fichier de configuration**
   - Créez un fichier `vite.config.js` avec :
   ```js
   export default {
     base: '/portfolio/' // ou '/' si vous utilisez un domaine personnalisé
   }
   ```

2. **Installer gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Ajouter un script dans package.json**
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```

4. **Déployer**
   ```bash
   npm run deploy
   ```

---

## 🔗 Ajouter le lien sur LinkedIn

Une fois votre site en ligne :

1. **Allez sur votre profil LinkedIn**
2. **Cliquez sur "Modifier le profil"**
3. **Dans la section "Informations de contact"**
   - Ajoutez votre site web
   - Mettez l'URL : `https://votre-portfolio.vercel.app` (ou votre URL)
4. **Sauvegardez**

Les visiteurs pourront cliquer directement sur le lien et voir votre portfolio !

---

## 💡 Recommandation finale

**Je recommande Vercel** car :
- C'est le plus rapide à configurer (2 minutes)
- Interface très simple
- Déploiement automatique à chaque modification
- Performance excellente
- Parfait pour React/Vite

---

## 🛠️ Commandes utiles

```bash
# Tester le build localement avant de déployer
npm run build
npm run preview

# Vérifier que tout fonctionne
# Ouvrez http://localhost:4173 après npm run preview
```

---

## ❓ Problèmes courants

**Le site ne se charge pas ?**
- Vérifiez que `npm run build` fonctionne sans erreur
- Vérifiez la console du navigateur pour les erreurs

**Les images ne s'affichent pas ?**
- Vérifiez que tous les fichiers dans `public/` sont bien présents
- Vérifiez les chemins des images (doivent commencer par `/`)

**Le CV ne se télécharge pas ?**
- Vérifiez que `cv_Mohamed.png` est dans le dossier `public/`

