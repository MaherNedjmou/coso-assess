# COSO Assess — Plateforme d’évaluation du contrôle interne

<p align="center">
  <img src="public/logo_name.png" alt="COSO Assess" width="260" />
</p>

<p align="center">
  <strong>Votre contrôle interne, enfin clair, mesurable et performant.</strong>
</p>

<p align="center">
  COSO Assess est une plateforme web conçue pour accompagner les entreprises dans l’évaluation, l’analyse et l’amélioration de leur dispositif de contrôle interne selon le référentiel COSO.
</p>

<p align="center">
  <a href="https://coso-assess.vercel.app">Application en ligne</a>
  ·
  <a href="https://github.com/MaherNedjmou/coso-assess">Dépôt GitHub</a>
</p>

---

## Présentation

Le contrôle interne joue un rôle essentiel dans la maîtrise des risques, la fiabilité du reporting et le respect des exigences de conformité. Pourtant, son évaluation peut être complexe lorsqu’elle repose sur des démarches dispersées ou difficiles à mesurer.

**COSO Assess** propose une démarche structurée et guidée pour évaluer les pratiques de contrôle interne, visualiser les résultats et identifier des pistes d’amélioration.

La plateforme s’appuie sur le référentiel COSO et présente ses cinq composantes :

1. Environnement de contrôle
2. Évaluation des risques
3. Activités de contrôle
4. Information et communication
5. Pilotage / supervision

> **Périmètre actuel :** la version présente du projet met en œuvre l’évaluation de la troisième composante — les activités de contrôle — à travers les principes 10, 11 et 12. Les autres composantes sont présentées dans l’interface, mais ne sont pas encore disponibles pour une évaluation.

## Fonctionnalités

### Évaluation guidée selon COSO

- Parcours d’évaluation organisé autour des principes 10, 11 et 12.
- Questionnaires structurés pour examiner les pratiques de contrôle interne.
- Trois modalités de réponse : **Oui**, **Partiellement** et **Non**.
- Navigation entre les composantes et les principes disponibles.

### Scoring et indicateurs de performance (KPIs)

- Calcul automatique du score global à partir des réponses.
- Calcul des scores par principe.
- Saisie et calcul d’indicateurs quantitatifs liés aux activités de contrôle.
- Suivi de plusieurs dimensions : couverture des contrôles, documentation des procédures, exécution, séparation des tâches, contrôles IT, sauvegardes et actions correctives.

### Recommandations et pistes d’amélioration

- Recommandations associées aux constats de l’évaluation.
- Mise en évidence des points à renforcer.
- Aide à l’identification d’actions correctives adaptées aux résultats.

### Consultation et export des résultats

- Synthèse des résultats de l’évaluation.
- Présentation des scores et des indicateurs.
- Possibilité d’imprimer ou d’exporter les résultats au format PDF.

### Espace entreprise

- Formulaire de demande d’accès pour les entreprises.
- Collecte des informations de l’entreprise et du responsable.
- Choix d’une formule d’abonnement et ajout d’une preuve de paiement dans le parcours de demande.

## Le référentiel COSO

Le cadre COSO est présenté à travers trois dimensions complémentaires :

| Dimension | Éléments |
|---|---|
| Objectifs | Opérations, reporting et conformité |
| Composantes | Environnement de contrôle, évaluation des risques, activités de contrôle, information et communication, supervision |
| Structure organisationnelle | Entité, division, unité opérationnelle et fonction |

La plateforme se concentre actuellement sur la **composante 3 : Activités de contrôle**, notamment :

- **Principe 10 :** Sélection et développement des activités de contrôle.
- **Principe 11 :** Sélection et développement des contrôles généraux relatifs aux technologies.
- **Principe 12 :** Déploiement des activités de contrôle par des politiques et des procédures.

## Démonstration

Une vidéo de présentation du parcours est disponible sur la page d’accueil de l’application :

[Voir COSO Assess en ligne](https://coso-assess.vercel.app)

La vidéo de démonstration est également disponible dans le dépôt : `public/coso_video.mp4`.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| [Next.js 16](https://nextjs.org/) | Framework React et routage |
| [React 19](https://react.dev/) | Interface utilisateur |
| [TypeScript](https://www.typescriptlang.org/) | Typage statique |
| [Tailwind CSS 4](https://tailwindcss.com/) | Mise en forme et interface responsive |
| [Zustand](https://zustand.docs.pmnd.rs/) | Gestion de l’état de l’évaluation |
| [Lucide React](https://lucide.dev/) | Icônes |
| [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) | Génération de documents PDF côté client |
| [Vercel](https://vercel.com/) | Hébergement et déploiement |

## Architecture du projet

```text
coso-assess/
├── app/
│   ├── (site)/
│   │   ├── login/                 # Connexion
│   │   ├── signup/                # Demande d'accès entreprise
│   │   └── page.tsx               # Page d'accueil
│   ├── (coso)/
│   │   └── coso/
│   │       ├── page.tsx           # Présentation des 5 composantes COSO
│   │       └── profile/            # Espace et résultats d'évaluation
│   ├── components/
│   │   ├── coso/                  # Composants de l'évaluation
│   │   └── landing/               # Sections du site vitrine
│   ├── data/
│   │   ├── c3.ts                  # Questionnaires des principes 10, 11 et 12
│   │   ├── c3Kpis.ts              # Définitions des indicateurs
│   │   └── c3-recommendations.ts # Recommandations liées à l'évaluation
│   ├── store/
│   │   ├── cosoStore.ts           # Réponses, KPIs et calcul des scores
│   │   └── useC3KPIStore.ts       # État des indicateurs
│   └── globals.css
├── public/
│   ├── coso_video.mp4
│   ├── cube.png
│   ├── hero_img.png
│   ├── logo_mini.png
│   └── logo_name.png
├── package.json
└── README.md
```

## Installation et lancement

### Prérequis

- [Node.js](https://nodejs.org/) compatible avec Next.js 16
- npm

### Installer le projet

```bash
git clone https://github.com/MaherNedjmou/coso-assess.git
cd coso-assess
npm install
```

### Lancer en développement

```bash
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Génère la version de production |
| `npm run start` | Lance le serveur de production |
| `npm run lint` | Exécute ESLint |

## Accès de démonstration et limites actuelles

Le dépôt contient une démonstration frontend. Certaines fonctionnalités ne sont pas encore reliées à un service backend :

- L'écran de connexion utilise actuellement un compte de test codé dans l'application : `test@gmail.com` / `test123`.
- Le formulaire d'inscription affiche une confirmation côté interface et journalise les données dans la console ; il ne crée pas de compte réel ni ne transmet une demande à un serveur.
- Les réponses et les KPIs de l'évaluation sont enregistrés dans le stockage local du navigateur (`localStorage`).
- Les cinq composantes du COSO sont visibles, mais seule la composante 3 est actuellement ouverte à l'évaluation.
- L'application ne doit pas être considérée comme un système de contrôle interne certifié, ni comme un avis d'audit ou une validation de conformité.

**Important :** utilisez uniquement des données fictives dans cette version de démonstration. N’y saisissez pas d’informations confidentielles, de données sensibles d’entreprise ou de documents réels.

## Déploiement

La plateforme est déployée sur Vercel :

**Application :** [https://coso-assess.vercel.app](https://coso-assess.vercel.app)

## Auteur

**Maher Nedjem Eddine Saad Azzem**

- GitHub : [@MaherNedjmou](https://github.com/MaherNedjmou)
- Portfolio : [maher-nedjmou.vercel.app](https://maher-nedjmou.vercel.app)
