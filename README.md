# Major CPGE · Anglais Scientifique

Application web complète, **100 % hors-ligne** et fidèle au pixel près pour majorer en anglais aux concours CPGE scientifiques (**X-ENS, Mines-Ponts, Centrale-Supélec, CCINP, BCPST**).

## Lancer comme une vraie application

Après avoir téléchargé et décompressé ce dossier (`Code → Download ZIP`) :

- **Windows** : double-cliquez sur **`Lancer-App-Windows.bat`** → ouvre Major CPGE directement dans une **fenêtre d’application dédiée** (sans barre d’adresse ni onglets, comme une vraie appli de bureau).
- **macOS** : double-cliquez sur **`Lancer-App-Mac.command`** → lance l’application (et sur Safari, vous pouvez cliquer sur *Fichier → Ajouter au Dock* pour avoir l’icône dans votre Dock).
- **Linux** : lancez **`./Lancer-App-Linux.sh`**.
- **Via Node.js (optionnel)** : `npm start` démarre l’application et active l’installation **PWA** (bouton **« Installer l’app »** directement dans la barre du haut).
- **Accès direct universel** : un simple double-clic sur **`index.html`** fonctionne aussi immédiatement, **100 % hors-ligne** et avec tout le design complet (`css/tailwind.css` et `css/design-system.css` sont compilés localement, sans aucune dépendance externe).

## Architecture du dossier

```text
major-anglais-cpge/
├── index.html                 # Shell applicatif PWA
├── manifest.webmanifest       # Manifeste d'application installable (PWA)
├── sw.js                      # Service Worker hors-ligne
├── css/
│   ├── tailwind.css           # Feuille Tailwind compilée localement (zéro CDN)
│   └── design-system.css      # Palette éditoriale claire & mode sombre
├── js/
│   ├── data.js                # Base pédagogique CPGE complète
│   └── app.js                 # Moteur interactif, quiz, correcteurs & sauvegarde
├── icons/                     # Icônes d'application (SVG + PNG 180/192/512)
├── server.js                  # Serveur local zéro dépendance
├── package.json               # Script `npm start`
├── Lancer-App-Windows.bat     # Lanceur fenêtre d'application Windows
├── Lancer-App-Mac.command     # Lanceur fenêtre d'application macOS
└── Lancer-App-Linux.sh        # Lanceur fenêtre d'application Linux
```

## Contenu pédagogique inclus

- **Vocabulaire C1/C2** : 16 thématiques CPGE · 208 expressions avec exemples, notes jury et prononciation britannique.
- **Quizlet** : 4 modes (*Flashcards 3D*, *QCM adaptatif*, *Dictée*, *Chrono Match*).
- **Thème FR → EN** : 20 sujets de concours (80 phrases, 155 segments disséqués) + détecteur de 32 gallicismes.
- **Compréhension écrite** : 20 articles de presse (120 questions : QCM, vocabulaire, inférence, TFNG avec surlignage de paragraphe, synthèse anti-lifting).
- **Résumés / Précis** : 32 exercices calibrés avec compteur de mots strict, détecteur anti-lifting, contrôle de neutralité et modèles 20/20.
- **Rédaction & Essai** : Accroches, méthode A-C-P-A, studio d’introduction guidé, upgrades Franglais → C2, PEEL et banque d’expressions C2.
- **Mode clair & Mode sombre** : bascule directe depuis la barre du haut + export/import de progression `.json` dans **Bilan**.
