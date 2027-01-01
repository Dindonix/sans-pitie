# Bad Friends

Jeu de cartes de soirée, à jouer sur un seul téléphone qui tourne. En français et en anglais, avec des points ou, en mode festif, des gorgées. Un seul code, en React Native et TypeScript, pour :

- la **web app**, installable et jouable hors ligne : <https://dindonix.github.io/sans-pitie/> ;
- des **apps iOS et Android**, à publier plus tard sur les stores.

## Démarrer

Prérequis : Node 22 ou plus.

```bash
npm install
npm run web
```

`npm start` affiche un QR code pour ouvrir le jeu sur un téléphone avec Expo Go.

Vérifications : `npm test`, `npm run lint`, `npm run typecheck`, `npm run build:web`.

## Organisation

```
src/
├── data/cards/       les cartes, un fichier par type, en français et en anglais
├── game/             règles du jeu, sans React : tirage, tours, règles en cours, sauvegarde
├── i18n/             textes de l'interface, en français et en anglais
├── types/            types partagés
├── hooks/            chrono, bombe, tirage au sort, glissement, animations
├── utils/            stockage, langue de l'appareil, sons et vibrations
├── components/
│   ├── atoms/        Button, Icon, IconButton, Switch, TextField, Title
│   ├── molecules/    AlertOverlay, AnswerReveal, Bomb, CardStack, Countdown, EndedRule,
│   │                 LanguageSwitch, OutcomeList, PlayerField, RandomPicker, RuleItem,
│   │                 SecretReader, SettingRow, Toast
│   ├── organisms/    Dialog, GameCard, GameFooter, GuidePanel, Header, HomeDeck, HomeMenu,
│   │                 OptionsPanel, PlayersForm, RulesPanel
│   └── templates/    GameLayout, MenuLayout
└── pages/            HomePage, SetupPage, GamePage
tests/
```

Chaque composant a son dossier, avec ses styles à côté.

## Ajouter une carte

Les cartes sont dans [`src/data/cards`](./src/data/cards), un fichier par type. L'ordre est libre ; seul l'`id` doit être unique et ne plus changer, car les parties enregistrées s'en servent.

```ts
{
  id: 'le-bras-de-fer',
  kind: 'duel',
  fr: {
    title: 'Le bras de fer',
    text: '{A} contre {B}, bras de fer de la main faible.',
    outcomes: ['Le perdant prend {2g}', 'Le gagnant distribue {2g}'],
  },
  en: {
    title: 'Arm wrestling',
    text: '{A} against {B}, arm wrestling with your weaker hand.',
    outcomes: ['The loser takes {2g}', 'The winner gives out {2g}'],
  },
}
```

`{A}` et `{B}` deviennent deux joueurs, `{2g}` devient « 2 points », ou « 2 gorgées » en mode festif. Chaque conséquence dit qui prend ou distribue. Les tests le vérifient, et comparent les deux langues.

## Choix techniques

- **Atomic design** : les atomes ne connaissent pas le jeu, les molécules les assemblent, les organismes forment les zones de l'écran et le template les place. Seules les pages modifient la partie.
- **Jeu séparé de l'affichage** : `src/game` ne contient que des fonctions qui prennent une partie et en renvoient une nouvelle. Le hasard leur est passé en paramètre, donc les tests sont reproductibles.
- **Joueurs et cartes par identifiant** : une partie ne contient aucun texte. Renommer un joueur ou corriger une carte met tout à jour.
- **Règles en cours calculées, jamais enregistrées** : changer une carte ou retirer un joueur fait disparaître sa règle.
- **Hors ligne** : Workbox liste les fichiers à chaque build. Il n'y a plus de numéro de cache à changer.
- **Langues** : celle de l'appareil au premier lancement, puis celle choisie dans le menu ou les options. Le français sert de référence, et TypeScript signale tout texte manquant en anglais.
- **Sons** : générés par le navigateur sur le web, qui bloque les fichiers audio lancés longtemps après un appui ; fichiers de `assets/sounds` sur iOS et Android.
- **Première version** : ses joueurs, ses réglages, le numéro de la carte et les cartes déjà vues sont repris. La règle en cours ne l'est pas.

## Mise en ligne

Chaque push sur `main` lance les vérifications, puis publie la web app sur GitHub Pages. Dans les réglages du dépôt, **Pages > Build and deployment > Source** doit être sur **GitHub Actions**.

## Vers les stores

Il restera à choisir les identifiants de l'app (`ios.bundleIdentifier` et `android.package` dans `app.json`), à créer les comptes Apple Developer et Google Play, puis à lancer `npx eas-cli@latest build`. Un jeu qui parle d'alcool est soumis à des règles d'âge et de contenu sur les deux stores : à vérifier avant l'envoi.
