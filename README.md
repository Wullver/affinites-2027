# Affinités 2027

Un questionnaire en oui / non / sans avis pour voir avec quels candidats à la présidentielle 2027 on est le plus souvent d'accord, et sur quels sujets. L'appli ne dit pas pour qui voter.

**Ouvrir l'appli :** https://wullver.github.io/affinites-2027/
## Installer sur le téléphone

- **iPhone** : ouvrir le lien dans Safari → Partager → « Sur l'écran d'accueil ».
- **Android** : ouvrir le lien dans Chrome → menu ⋮ → « Installer l'application ».

**Voir un exemple de résultats (réponses au hasard, rien n'est enregistré) :** https://wullver.github.io/affinites-2027/?demo

## Comment c'est rangé

| Fichier | Rôle |
| --- | --- |
| `index.html` | L'appli entière : questionnaire, calcul et résultats. |
| `questions.json` | Les thèmes et les questions, avec leur explication. |
| `candidats.json` | Les candidats et leur position sur chaque question. |
| `sw.js` | Le mode hors ligne. |
| `manifest.webmanifest`, `icon*` | Le nom et l'icône quand l'appli est installée. |

Les réponses de chacun restent dans son navigateur. Rien n'est envoyé nulle part.

## Ajouter ou modifier une question (`questions.json`)

```json
{
  "id": "eco-smic",
  "theme": "eco",
  "texte": "Faut-il augmenter le SMIC plus vite que l'inflation ?",
  "sujet": "la hausse du SMIC",
  "change": "Ce que la mesure changerait concrètement (facultatif).",
  "pour": "Le meilleur argument pour.",
  "contre": "Le meilleur argument contre.",
  "details": "Exemples d'autres pays, chiffres (facultatif)."
}
```

- `theme` : un des `id` de la liste `themes` en haut du fichier.
- `sujet` : le sujet en quelques mots, utilisé dans les phrases du résumé (« vous êtes d'accord sur la hausse du SMIC »).
- Ne jamais réutiliser ni changer l'`id` d'une question existante : les réponses déjà données y sont rattachées.
- Une nouvelle question apparaît chez ceux qui ont commencé, à la fin de leur questionnaire.

## Renseigner un candidat (`candidats.json`)

```json
{
  "id": "nom-du-candidat",
  "nom": "Prénom Nom",
  "etiquette": "Parti",
  "resume": "Une phrase neutre sur ses grandes orientations, affichée sur l'accueil.",
  "avatar": "avatars/nom-du-candidat.svg",
  "positions": { "eco-smic": "oui", "fis-isf": "non" },
  "sources": { "eco-smic": "https://lien-vers-le-programme", "fis-isf": "https://..." }
}
```

- `positions` : `"oui"` ou `"non"` pour chaque question où le candidat a pris position. Une question absente veut dire « pas de position » : elle ne compte pas dans son score et apparaît dans le bloc gris.
- `sources` : un lien vers le programme ou la déclaration officielle pour chaque position.
- `avatar` (facultatif) : une image dans le dossier `avatars/`. Sans avatar, la pastille affiche les initiales. Après avoir modifié une image, changer le champ `version` en haut du fichier pour que les navigateurs la rechargent.
- La couleur de la pastille de chaque candidat dépend seulement de sa place dans le fichier, pas de son parti. Sur l'accueil, les candidats sont classés par ordre alphabétique de nom.

## Résumé par thème

Pour chaque candidat, « Voir le résumé » donne une phrase d'ensemble puis un paragraphe par thème, du plus proche au plus éloigné, selon la part de réponses identiques : très proches (80 % et plus), plutôt proches (60 %), partagés, plutôt éloignés (40 % et moins), très éloignés (20 % et moins). « Plus de détails » montre ensuite chaque question, ta réponse face à celle du programme.

## Calcul du score

Pour chaque candidat : nombre de questions où la personne et le candidat ont répondu pareil, divisé par le nombre de questions où le candidat a pris position et où la personne a répondu oui ou non. Le nombre de questions utilisées est affiché à côté du score.

Pour l'instant, les candidats sont **inventés** (Jean Bon, Sarah Croche…), avec des positions générées selon un profil politique, pour montrer le rendu final. Ils seront remplacés par les vrais candidats et leurs positions sourcées.
