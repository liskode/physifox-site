# Site Physifox — mode d'emploi

Le site tient sur une seule page, plus une page « Informations légales ». Le programme Astro transforme vos textes en page web, puis GitHub Pages la met en ligne à l'adresse **cours.physifox.fr**. Il n'y a ni base de données, ni mot de passe, ni mise à jour à faire.

> La FoxBox (foxbox.physifox.fr) est un projet séparé. Ce site n'y touche jamais.

## Où se trouve quoi ?

| Je veux modifier… | Fichier |
| --- | --- |
| Le tarif, la mention « tarif de lancement », le n° SAP, la zone… | `src/config.ts` |
| La colonne « Qui suis-je » | `src/content/accueil/1-qui-suis-je.md` |
| La colonne « Fonctionnement » | `src/content/accueil/2-fonctionnement.md` |
| La colonne « Combien ça coûte » | `src/content/accueil/3-combien-ca-coute.md` |
| Le titre et le sous-titre en haut | `src/pages/index.astro` (lignes « h1 » et « chapeau ») |
| Mentions légales, CGV, confidentialité | `src/content/legal/informations-legales.md` |

## Modifier un texte

Ouvrez le fichier `.md`. Gardez la partie entre les `---` en haut, et écrivez normalement en dessous :
- `**mot**` met un mot en gras ;
- une ligne vide crée un nouveau paragraphe.

Dans les fichiers `.md`, ces codes sont remplacés automatiquement par les valeurs de `src/config.ts` : `{{tarif}}`, `{{tarif_apres_credit}}`, `{{sap}}`, `{{telephone}}`, `{{email}}`, `{{adresse}}`, `{{siret}}`, `{{mediateur}}`, `{{hebergeur}}`.

## Changer le tarif ou le numéro SAP

Dans `src/config.ts` :

```
tarifHoraire: 38,                               ← prix facturé de l'heure
mentionTarif: 'Tarif de lancement 2026-2027',   ← '' pour ne rien afficher
numeroSAP: '',                                  ← par ex. 'SAP803497478'
```

Le prix affiché (après crédit d'impôt), les CGV et le pied de page se mettent à jour automatiquement.

## Téléphone et e-mail

Ils ne sont jamais écrits en clair, ni dans la page, ni dans ce dépôt, pour que les robots ne les récupèrent pas. Dans `src/config.ts`, ils figurent sous forme codée (`telephoneCode`, `emailCode`). Pour les changer, le plus simple est de demander à Claude. Sinon, dans le Terminal : `npm run coder -- "07 00 00 00 00"`, puis copiez le résultat.

## Images

- **Photo** : `src/assets/photo-etienne.jpg` (déjà en place).
- **Capture de la FoxBox** (colonne Fonctionnement) : déposez `src/assets/capture-foxbox.png`. Elle apparaît automatiquement.
- **Logo SAP** (pied de page) : déposez `src/assets/logo-sap.png`. Il apparaît automatiquement.
- **Logo du site** : `src/assets/logo-physifox.png`.

## Publier une modification

Sur github.com, ouvrez le fichier, cliquez sur le crayon ✏️, faites la modification, puis « Commit changes ». GitHub remet le site en ligne tout seul en une ou deux minutes (onglet « Actions » pour suivre). En cas d'erreur (un guillemet oublié, par exemple), l'ancienne version reste en ligne.

## Prévisualiser sur votre Mac (facultatif)

Installez Node.js (version LTS) depuis https://nodejs.org. Ensuite, dans le Terminal, depuis le dossier du site : `npm install` (une seule fois), puis `npm run dev`. Ouvrez http://localhost:4321.

## Volontairement absent

Il n'y a aucun cookie (donc pas de bandeau cookies), pas de formulaire (le contact se fait par téléphone, SMS ou e-mail) et pas d'avis inventés.
