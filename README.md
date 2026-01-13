# API UBO Chat

API de messagerie simple pour apprendre a utiliser Postman.

## Utilisation avec Postman

### 1. Tenter d'acceder a l'API (sans authentification)

- **Methode**: GET
- **URL**: `{BASE_URL}/`
- **Resultat**: Erreur 401 - Authentification requise

### 2. S'inscrire

- **Methode**: POST
- **URL**: `{BASE_URL}/signup?username=tonpseudo`
- **Resultat**: `{"userid": "123456"}`
- **Action**: Copie le userid recu!

### 3. Acceder a l'API (authentifie)

- **Methode**: GET
- **URL**: `{BASE_URL}/`
- **Headers**: `userid: ton-userid-copie`
- **Resultat**: Message de bienvenue

### 4. Consulter les messages

- **Methode**: GET
- **URL**: `{BASE_URL}/messages`
- **Headers**: `userid: ton-userid`
- **Resultat**: Liste de tous les messages

### 5. Poster un message

- **Methode**: POST
- **URL**: `{BASE_URL}/messages`
- **Headers**: `userid: ton-userid`
- **Body** (JSON): `{"text": "Mon super message"}`
- **Resultat**: Confirmation avec le message cree

### 6. Recuperer un message specifique

- **Methode**: GET
- **URL**: `{BASE_URL}/messages/0`
- **Headers**: `userid: ton-userid`
- **Resultat**: Le premier message

## Variables d'environnement Postman

Pour eviter de repeter le userid partout:

1. Creer un environnement dans Postman
2. Ajouter une variable `userid` avec ton code de session
3. Utiliser `{{userid}}` dans les headers

## Developpement local

```bash
npm install
npm start
```

L'API sera disponible sur http://localhost:3000


## Note importante

Les donnees sont stockees en memoire uniquement.
Au redemarrage du serveur, tous les utilisateurs et messages sont perdus!
