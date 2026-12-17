# COSO Assess — Internal Control Assessment Platform

<p align="center">
  <img src="public/logo_name.png" alt="COSO Assess" width="260" />
</p>

<p align="center">
  <strong>Your Internal Control, Clear, Measurable, and Effective.</strong>
</p>

<p align="center">
  COSO Assess is a web platform designed to help organizations evaluate, analyze, and improve their internal control systems based on the COSO framework.
</p>

---

## Overview

Internal control plays a key role in managing risks, ensuring reliable reporting, and meeting compliance requirements. However, assessing an internal control system can be complex when processes are fragmented or difficult to measure.

**COSO Assess** provides a structured, guided approach to evaluating internal control practices, visualizing assessment results, and identifying areas for improvement.

The platform is based on the COSO framework and introduces its five components:

1. Control Environment
2. Risk Assessment
3. Control Activities
4. Information and Communication
5. Monitoring Activities

> **Current scope:** The current version implements the assessment of the third component — Control Activities — through Principles 10, 11, and 12. The other components are presented in the interface but are not yet available for assessment.

## Features

### Guided COSO Assessment

- Assessment workflow organized around Principles 10, 11, and 12.
- Structured questionnaires to evaluate internal control practices.
- Three answer options: **Yes**, **Partially**, and **No**.
- Navigation across the available COSO components and principles.

### Scoring and Key Performance Indicators (KPIs)

- Automatic calculation of the overall assessment score based on submitted answers.
- Individual scores for each principle.
- Entry and calculation of quantitative indicators related to control activities.
- Monitoring of several dimensions, including control coverage, procedure documentation, execution, segregation of duties, IT controls, backups, and corrective actions.

### Recommendations and Improvement Opportunities

- Recommendations associated with assessment findings.
- Identification of areas that need improvement.
- Support for defining corrective actions based on assessment results.

### Results and PDF Export

- Assessment results summary.
- Clear presentation of scores and performance indicators.
- Ability to print or export assessment results as PDF.

### Organization Access

- Access request form for organizations.
- Collection of organization and representative information.
- Subscription plan selection and payment-proof upload within the request flow.

## The COSO Framework

The COSO framework is presented through three interconnected dimensions:

| Dimension | Elements |
|---|---|
| Objectives | Operations, Reporting, and Compliance |
| Components | Control Environment, Risk Assessment, Control Activities, Information and Communication, and Monitoring Activities |
| Organizational Structure | Entity, Division, Operating Unit, and Function |

The platform currently focuses on **Component 3: Control Activities**, particularly:

- **Principle 10:** Selects and develops control activities.
- **Principle 11:** Selects and develops general controls over technology.
- **Principle 12:** Deploys control activities through policies and procedures.

## Technology Stack

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework and routing |
| [React 19](https://react.dev/) | User interface |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and responsive UI |
| [Zustand](https://zustand.docs.pmnd.rs/) | Assessment state management |
| [Lucide React](https://lucide.dev/) | Interface icons |
| [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) | Client-side PDF generation |
| [Vercel](https://vercel.com/) | Hosting and deployment |

## Project Structure

```text
coso-assess/
├── app/
│   ├── (site)/
│   │   ├── login/                 # Login page
│   │   ├── signup/                # Organization access request
│   │   └── page.tsx               # Landing page
│   ├── (coso)/
│   │   └── coso/
│   │       ├── page.tsx           # Overview of the five COSO components
│   │       └── profile/           # Assessment workspace and results
│   ├── components/
│   │   ├── coso/                  # Assessment components
│   │   └── landing/               # Landing page sections
│   ├── data/
│   │   ├── c3.ts                  # Questionnaires for Principles 10, 11, and 12
│   │   ├── c3Kpis.ts              # KPI definitions
│   │   └── c3-recommendations.ts # Assessment recommendations
│   ├── store/
│   │   ├── cosoStore.ts           # Answers, KPIs, and score calculations
│   │   └── useC3KPIStore.ts       # KPI state management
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

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) compatible with Next.js 16
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/MaherNedjmou/coso-assess.git
cd coso-assess
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Demo Access and Current Limitations

This repository currently contains a frontend demonstration. Some features are not yet connected to a backend service:

- The login screen currently uses a hard-coded test account: `test@gmail.com` / `test123`.
- The signup form displays a frontend confirmation and logs submitted data to the browser console; it does not create a real account or send an access request to a server.
- Assessment answers and KPIs are stored in the browser's local storage (`localStorage`).
- All five COSO components are visible, but only Component 3 is currently available for assessment.
- The application should not be considered a certified internal control system, an audit opinion, or a formal compliance validation.

**Important:** Use fictional data only with this demonstration. Do not enter confidential information, sensitive business data, or real company documents.

## Deployment

The platform is deployed on Vercel:

**Live application:** [https://coso-assess.vercel.app](https://coso-assess.vercel.app)

## Author

**Maher Nedjem Eddine Saad Azzem**

- GitHub: [@MaherNedjmou](https://github.com/MaherNedjmou)
- Portfolio: [maher-nedjmou.vercel.app](https://maher-nedjmou.vercel.app)
