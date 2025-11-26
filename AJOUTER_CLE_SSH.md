# 🔑 Ajouter votre clé SSH à GitHub

## Votre clé SSH publique

Votre clé SSH est déjà générée. Voici votre clé publique :

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIEgA3ktlJFSMicmad1ficZjRXGex7EUmYNhURllDMhBM reda.ehj@gmail.com
```

## 📝 Étapes pour l'ajouter à GitHub

1. **Copiez la clé ci-dessus** (tout le texte)

2. **Allez sur GitHub** :
   - Ouvrez : https://github.com/settings/keys
   - Ou : GitHub → Settings → SSH and GPG keys

3. **Ajoutez la clé** :
   - Cliquez sur **"New SSH key"** (ou "Add SSH key")
   - **Title** : `Mac Portfolio` (ou un nom de votre choix)
   - **Key type** : Authentication Key
   - **Key** : Collez la clé que vous avez copiée
   - Cliquez sur **"Add SSH key"**

4. **Vérifiez** :
   - GitHub vous demandera peut-être votre mot de passe
   - La clé apparaîtra dans la liste

5. **Testez** :
   ```bash
   ssh -T git@github.com
   ```
   Vous devriez voir : "Hi Redahj03! You've successfully authenticated..."

6. **Poussez le code** :
   ```bash
   cd /Users/redaelhajjaji/Documents/portfolio
   git push -u origin main
   ```

## ✅ Après avoir ajouté la clé

Une fois la clé ajoutée, dites-moi et je pousserai automatiquement votre code sur GitHub !

