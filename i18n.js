/**
 * Portfolio — i18n (EN / FR)
 * Lightweight translation layer using data-i18n attributes.
 * data-i18n-href swaps a link target per language (e.g. the CV PDF).
 */

(function () {
  'use strict';

  const translations = {
    en: {
      // Nav index
      'nav.top': 'Top',
      'nav.exp': 'Experience',
      'nav.work': 'Work',
      'nav.approach': 'Approach',
      'nav.lessons': 'Lessons',
      'nav.me': 'Me',

      // Landing
      'landing.greeting': "Hi, I'm",
      'landing.tagline': 'I build robust systems for the web and verify them rigorously.',
      'landing.sub': 'Functional tester focused on test automation (Playwright, Selenium). I also build my own systems in Python and TypeScript.',
      'landing.cv': "Download CV (English)",
      'landing.cvfile': 'AbdelkrimElayachi.pdf',
      'landing.cvaltfile': "AbdelkrimElayachi-FR.pdf",
      'landing.cvalt': "Also available in French",

      // Shared
      'link.code': 'Code',

      // Section: Experience
      'exp.title': 'Experience',
      'exp.involys.role': 'Functional Tester & Test Automation',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'June 2024 – Present',
      'exp.involys.desc': "Functional testing and test automation across Involys's ERP products, for the Moroccan public sector and real estate. On Vectis (clients include CNSS, CIH Bank and Banque Centrale Populaire) I built the regression suite for the new version and made the older Selenium IDE suites reliable. For the new Stock modules I built the Playwright + TypeScript suite from scratch and worked on migration scripts and performance testing. IAM, a real-estate management product, and Dyam, a project for Dyar Al Madina, are both built on Praxis, Involys's base product: I built the Selenium WebDriver suite for IAM, test and automate on Dyam, and stabilised the older Praxis suites. I also write the functional documentation and the documentation of the automated tests. Defects, branches and pull requests in Azure DevOps.",
      'exp.albri.role': "WordPress Web Developer (Internship)",
      'exp.albri.company': "ALBRI WEB",
      'exp.albri.period': "July 2023 – September 2023",
      'exp.albri.desc': "Responsive websites with WordPress (custom themes and plugin integration), HTML, CSS and JavaScript. I also improved load times, cross-browser consistency and SEO, and fixed interface bugs in production.",

      // Section: Work
      'work.title': 'Featured Projects',
      'work.subtitle': 'Two disciplines — the systems I build, and the quality work that keeps software honest.',
      'work.filter.dev': 'Developer',
      'work.filter.qa': 'QA',

      // Cyber Copilot
      'cc.label.problem': 'The Problem',
      'cc.problem': 'SOC analysts drown in Wazuh alerts. Triaging each one means pivoting by hand across alert history, past investigations, and asset records — slow, repetitive, and easy to get wrong under volume.',
      'cc.label.thinking': 'The Thinking',
      'cc.thinking': 'Give an autonomous agent the same read-only tools an analyst uses and let it run the triage loop: read the alert, decide what context it needs, call a tool, read the result, repeat — until it reaches a verdict, with every step recorded for a human to audit.',
      'cc.label.built': 'The Architecture',
      'cc.built': 'A Python/FastAPI backend polls the Wazuh Indexer on an interval; a policy engine decides which alerts open an investigation; each one is handed to an agentic tool-calling loop over MySQL and OpenSearch. The LLM layer is provider-agnostic — any OpenAI-compatible endpoint or a local Ollama model, switched with one env variable. A Vue 3 + Pinia dashboard surfaces verdicts, evidence, and the full action timeline.',
      'cc.label.tradeoffs': 'Design Tradeoffs',
      'cc.tradeoffs': "The AI is deliberately walled off from all user-identifying data — every tool query excludes it — so analyst attribution can't bias a verdict. Hard budgets on steps, tool-result size, and total conversation cap cost and stop indecisive loops; any failure still records an ERROR verdict, so nothing hangs at IN_PROGRESS.",
      'cc.label.change': 'Technical Debt & Iteration',
      'cc.change': 'Token-based authentication is now in place. Next: a way to cancel a running investigation, then extend the tool architecture additively — Suricata, CloudTrail, threat-intel enrichment — as new tool classes rather than a redesign of the loop.',

      // MoroccoGeo
      'mg.context': '— team of 2, ISGA',
      'mg.link.live': 'Live dashboard',
      'mg.label.problem': 'The Problem',
      'mg.problem': 'Drought and water data for Morocco is spread across satellite products and official statistics, in different formats, grids and time steps — hard to compare province by province.',
      'mg.label.thinking': 'The Thinking',
      'mg.thinking': 'One warehouse at province level — all 75 provinces, monthly, from 1981 to today — built only from open data, with the same numbers in Power BI and on a public website anyone can open.',
      'mg.label.built': 'The Architecture',
      'mg.built': 'SSIS and Python download, clean and load rainfall, drought (SPI), vegetation, dam water surface and crop data (CHIRPS, Open-Meteo, MODIS, JRC/Sentinel-2, FAOSTAT, HCP) into a SQL Server staging database, then a star-schema warehouse. An SSAS Tabular model holds the DAX measures behind the Power BI reports and a monthly PDF bulletin; SQL Server Agent runs the whole chain every month.',
      'mg.label.quality': 'Data Quality',
      'mg.quality': "Each SQL step has its own test script. The public dashboard's data files are exported from the warehouse and checked against SQL before they are published to GitHub Pages.",
      'mg.label.team': 'Context',
      'mg.team': 'Microsoft BI school project at ISGA (2026–2027), built as a team of two with Othmane El Khassouani.',
      'mf.context': "— research project, team of 2, ISGA",
      'mf.label.problem': "The Problem",
      'mf.problem': "Recommendation systems learn from ratings, but some ratings are wrong: a misclick, a joke, someone else using the account. A standard matrix factorization model takes those errors as seriously as the real ratings.",
      'mf.label.thinking': "The Thinking",
      'mf.thinking': "Change only one thing, the loss function, so the comparison is fair. The Huber loss limits how much a single bad rating can pull the model. We tested one threshold for everyone, then one threshold per user.",
      'mf.label.built': "The Experiment",
      'mf.built': "Five models compared on MovieLens 1M, with up to 20% of the training ratings replaced by random ones. Time-based split, settings chosen on validation data only, five random seeds, unit tests with pytest and a Streamlit demo.",
      'mf.label.results': "What We Found",
      'mf.results': "With 20% noise, the standard model loses 26% of its ranking quality (NDCG@10); with the Huber loss it loses 10%, and 8% with a threshold per user. The honest part: the per-user threshold adds little, and simple methods such as popularity still rank better overall.",
      'mf.label.team': "Context",
      'mf.team': "Research project at ISGA (December 2026), built as a team of two with Othmane El Khassouani.",
      'fl.context': '— in closed testing on Google Play',
      'fl.label.problem': 'The Problem',
      'fl.problem': 'Phone blockers are easy to switch off the moment you want to scroll: one tap in Settings, or uninstall, and the focus session is over.',
      'fl.label.thinking': 'The Thinking',
      'fl.thinking': 'Make ending a lock cost real effort. You choose the price before you start: wait until the timer ends, or solve a set number of math questions to unlock early.',
      'fl.label.built': 'The Architecture',
      'fl.built': 'A native Android app in Kotlin with Jetpack Compose. An Accessibility service watches which app comes to the front and shows the lock screen when it should be blocked; during a lock it also blocks Settings, app stores and the uninstall screen. The lock session is saved, so it survives a restart. Daily time limits per app can be set, and optional usage access sorts the app list by most-used apps, without storing or sending anything.',
      'fl.label.release': 'Release',
      'fl.release': 'Translated into 10 languages, including Arabic. Signed, minified release builds, store listings, screenshots and a privacy policy are ready; the app is in Google Play closed testing before production.',
      'fl.label.limits': 'Known Limits',
      'fl.limits': 'No ordinary app is fully unbreakable: Safe Mode, ADB or a factory reset can still get around it. Only a device-owner app could close those gaps.',

      // Vectis Stock — Playwright
      'vs.label.product': 'The Product',
      'vs.product': 'The Stock module of Vectis, an ERP for the Moroccan public sector. Its modern screens run on Angular/PrimeNG, while older ASP.NET pages still load inside an iframe.',
      'vs.label.built': 'What I Built',
      'vs.built': "The module's automated non-regression suite, from scratch, in Playwright and TypeScript with a Page Object Model. More than 400 tests cover 30+ reference-data screens end to end: create, edit, delete, required fields, duplicates, records still in use, filters, CSV/Excel/PDF export and Excel import. Tests also check that a record created on a new screen shows up on the matching legacy screen.",
      'vs.label.parallel': 'Built for Parallel Runs',
      'vs.parallel': 'Login happens once in a setup project and every worker reuses the saved session. Each spec creates and cleans up its own data, so specs are independent and replayable. The full suite runs in under 30 minutes in parallel.',
      'vs.label.reliability': 'Reliability',
      'vs.reliability': "Assertions on the app's exact toast messages, waits on real UI state instead of fixed delays, and stable selectors. Tests that hit a known defect are marked as expected failures, so a fix shows up right away.",
      'vs.label.found': 'Defects Found',
      'vs.found': 'Import validation gaps, exports that ignore filters, and records not synced to the legacy screens — reported in Azure DevOps with reproduction steps.',

      // Vectis — Selenium suites
      'vsel.label.generations': 'Three Generations of Tests',
      'vsel.generations': 'Vectis has legacy Selenium IDE suites, originally written by non-technical staff and run headless with selenese-runner; Selenium WebDriver tests for newer products such as IAM; and Playwright for the newest modules. I work across all three.',
      'vsel.label.flows': 'Business Flows Covered',
      'vsel.flows': 'Calls for tender (preparation, publication, bid opening, evaluation, award), public contracts and purchase orders, commitment, payment order and settlement, multi-year budgets and transfers, cash advance funds and approval workflows.',
      'vsel.label.stability': 'Stabilisation',
      'vsel.stability': 'Made the legacy scripts reliable enough for CI: explicit synchronisation instead of fixed waits, dynamic data generated with executeScript, locators made robust after UI changes, and workarounds for known bugs linked to their tickets.',
      'vsel.label.verify': 'Verification',
      'vsel.verify': 'About 60 verification scripts check the data produced at each step: amounts, statuses, field rules, blocking messages and attachments.',
      'vsel.label.beyond': 'Beyond the UI',
      'vsel.beyond': 'Scripts that generate large data sets (products, inventory movements, warehouses, period closing) for performance tests, and SQL checks on Oracle and SQL Server.',

      // Section: Approach
      'approach.title': 'Technical Philosophy',
      'approach.good': 'Core Strengths',
      'approach.good.1': 'System verification and identifying edge-case failure modes',
      'approach.good.2': 'Designing responsive, real-time event-driven architectures',
      'approach.good.3': 'Implementing clean, maintainable APIs with clear separation of concerns',
      'approach.good.4': 'Developing automation tooling to eliminate repetitive manual processes',
      'approach.avoid': 'Design Constraints',
      'approach.avoid.1': 'Over-engineering solutions for speculative future requirements',
      'approach.avoid.2': 'Premature abstraction — favoring duplication over the wrong abstraction',
      'approach.avoid.3': 'Integrating heavy frameworks for lightweight, focused problems',
      'approach.avoid.4': 'Brittle tests that mirror implementation details rather than behavior',
      'approach.philosophy.title': 'The Engineering Mindset',
      'approach.philosophy': "I believe in building systems that are simple to understand and difficult to break. My approach is iterative: ship a stable core, verify with tests, and refactor only when the architecture begins to impede progress. Code is a liability; every line must justify its existence through utility and maintainability.",
      'approach.tools': 'Technology Stack',

      // Section: Lessons
      'lessons.title': "Lessons From Real Projects",
      'lessons.l1.context': "Playwright · Vectis Stock",
      'lessons.l1.title': "Parallelism is a data-design problem, not a runner setting",
      'lessons.l1.text': "Turning on 3 workers is one line of config. Making it safe is the real work: every worker hits the same backend, so a duplicate-check test using a fixed name passes alone and fails in parallel, and a \"record still in use\" test breaks if another spec deletes its record. Each spec in the Stock suite owns its data (unique per run, created and cleaned up by the spec itself) and the login state is built once and shared read-only. That ownership model, not the worker count, is what keeps 400+ tests under 30 minutes and replayable in any order.",
      'lessons.l2.context': "Playwright · defect tracking",
      'lessons.l2.title': "An expected failure is a tripwire; a skip is a blind spot",
      'lessons.l2.text': "Skipping a test that hits a known bug hides two things: whether the bug is still there, and any new regression on the same path. Marking it as an expected failure, linked to its ticket, keeps the test running and asserting that the bug exists. When a developer fixes it, the test unexpectedly passes and the run flags it, so the annotation gets removed and the fix is confirmed. The list of expected failures becomes a living inventory of open defects that the suite verifies on every run.",
      'lessons.l3.context': "Selenium IDE · inherited suites",
      'lessons.l3.title': "Stabilising legacy tests is triage, not a rewrite",
      'lessons.l3.text': "The old Selenium IDE suites were written by non-technical staff, and rewriting them all was never an option. Each red run gets classified first: timing (replaced fixed waits with explicit synchronisation), data (values generated at run time with executeScript), locator drift after a UI change, or a real product bug. Only the last one is a product finding; the other three are test debt, and known-bug workarounds are linked to their tickets so they can be removed later. Making every script runnable alone or in the suite removed the hidden ordering that made failures impossible to reproduce.",
      'lessons.l4.context': "Cyber Copilot · AI agents",
      'lessons.l4.title': "Design an agent like a distributed job: bounded, observable, always terminating",
      'lessons.l4.text': "An LLM tool-calling loop fails in ways normal code does not: it can loop, ask for huge results, or stop mid-way. Cyber Copilot treats each investigation as a state machine with hard budgets on steps, tool-result size and conversation length; any error ends in an explicit ERROR verdict, so nothing is left in IN_PROGRESS. Every tool call and piece of evidence is stored, which makes a wrong verdict debuggable after the fact. Privacy is enforced the same way: the tools never return user-identifying data, because a rule in a prompt is a request, while a missing column is a guarantee.",
      'lessons.l5.context': "MoroccoGeo · data quality",
      'lessons.l5.title': "When one number lives in four layers, reconcile every boundary",
      'lessons.l5.text': "The same drought figure exists in SQL, in an SSAS DAX measure, in Power BI and in the public website's data files, and each layer can drift silently: a filter context in DAX, a rounding in an export. So the checks sit at the boundaries, not at the end: SQL test scripts for each load step, a 13-check script reconciling the SSAS model against SQL, and an export check that the web data matches the warehouse before anything is published. A dashboard is only as trustworthy as the weakest hand-off behind it.",

      // Section: Personal
      'personal.title': 'Professional Context',
      'personal.tools.title': 'Productivity Stack',
      'personal.tools.text': "Neovim and tmux in the terminal, VS Code when I want an IDE, Obsidian for notes, and Linux for everything. I value minimalist tools that give deep visibility into system behavior without unnecessary friction.",
      'personal.focus.title': 'Continuous Learning',
      'personal.focus.text': 'Pursuing a State Engineering Degree in Computer Science at ISGA (weekend program, expected 2027). Going deeper into architecture patterns and system design.',
      'personal.certs.title': 'Certifications',
      'personal.certs.note': "Each title opens its verification page on Coursera or Credly.",
      'personal.path.title': 'Timeline',
      'personal.timeline.1': 'Started the Digital Development diploma at ISTA',
      'personal.timeline.3': 'Earned the Digital Development diploma',
      'personal.timeline.4': 'Started as a Functional Tester at Involys',
      'personal.timeline.5': "Earned the Bachelor's degree at IGA",
      'personal.timeline.6': 'Engineering degree at ISGA (in progress, expected 2027)',

      // Footer
      'footer.note': 'Architected with vanilla HTML, CSS, and JavaScript. Performance and simplicity by design.',
    },

    fr: {
      // Nav index
      'nav.top': 'Haut',
      'nav.exp': 'Expérience',
      'nav.work': 'Projets',
      'nav.approach': 'Approche',
      'nav.lessons': 'Leçons',
      'nav.me': 'Moi',

      // Landing
      'landing.greeting': 'Salut, je suis',
      'landing.tagline': 'Je construis des systèmes robustes pour le web et je les vérifie rigoureusement.',
      'landing.sub': 'Testeur fonctionnel orienté automatisation des tests (Playwright, Selenium). Je conçois aussi mes propres systèmes en Python et TypeScript.',
      'landing.cv': "Télécharger le CV (français)",
      'landing.cvfile': 'AbdelkrimElayachi-FR.pdf',
      'landing.cvaltfile': "AbdelkrimElayachi.pdf",
      'landing.cvalt': "Aussi disponible en anglais",

      // Shared
      'link.code': 'Code',

      // Section: Experience
      'exp.title': 'Expérience',
      'exp.involys.role': 'Testeur fonctionnel et automatisation',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'Juin 2024 – Présent',
      'exp.involys.desc': "Tests fonctionnels et automatisation sur les ERP d'Involys, pour le secteur public marocain et l'immobilier. Sur Vectis (clients : CNSS, CIH Bank, Banque Centrale Populaire…), j'ai créé la suite de non-régression de la nouvelle version et fiabilisé les anciennes suites Selenium IDE. Pour les nouveaux modules Stock, j'ai créé de zéro la suite Playwright + TypeScript et participé aux scripts de migration et aux tests de performance. IAM, un produit de gestion immobilière, et Dyam, un projet pour Dyar Al Madina, sont basés sur Praxis, le produit standard d'Involys : j'ai créé la suite Selenium WebDriver d'IAM, je teste et j'automatise sur Dyam, et j'ai fiabilisé les anciennes suites de Praxis. Je rédige aussi la documentation fonctionnelle et celle des tests automatisés. Anomalies, branches et Pull Requests sous Azure DevOps.",
      'exp.albri.role': "Développeur web WordPress (stage)",
      'exp.albri.company': "ALBRI WEB",
      'exp.albri.period': "Juillet 2023 – Septembre 2023",
      'exp.albri.desc': "Sites responsive sous WordPress (thèmes sur mesure et intégration de plugins), en HTML, CSS et JavaScript. J'ai aussi amélioré les temps de chargement, la compatibilité entre navigateurs et le référencement, et corrigé des bugs d'interface en production.",

      // Section: Work
      'work.title': 'Projets Sélectionnés',
      'work.subtitle': 'Deux disciplines — les systèmes que je construis, et le travail qualité qui garde les logiciels fiables.',
      'work.filter.dev': 'Développeur',
      'work.filter.qa': 'QA',

      // Cyber Copilot
      'cc.label.problem': 'Le Problème',
      'cc.problem': "Les analystes SOC sont submergés d'alertes Wazuh. Trier chacune impose de croiser à la main l'historique des alertes, les investigations passées et les fiches d'actifs — lent, répétitif et source d'erreurs sous la charge.",
      'cc.label.thinking': 'La Réflexion',
      'cc.thinking': "Donner à un agent autonome les mêmes outils en lecture seule qu'un analyste, et le laisser exécuter la boucle de triage : lire l'alerte, décider du contexte nécessaire, appeler un outil, lire le résultat, recommencer — jusqu'à un verdict, chaque étape étant enregistrée pour audit humain.",
      'cc.label.built': "L'Architecture",
      'cc.built': "Un backend Python/FastAPI interroge l'Indexer Wazuh à intervalle régulier ; un moteur de politiques décide quelles alertes ouvrent une investigation ; chacune est confiée à une boucle agentique d'appels d'outils sur MySQL et OpenSearch. La couche LLM est agnostique — tout endpoint compatible OpenAI ou un modèle Ollama local, changé via une seule variable d'environnement. Un tableau de bord Vue 3 + Pinia expose les verdicts, les preuves et la chronologie complète des actions.",
      'cc.label.tradeoffs': 'Compromis de Design',
      'cc.tradeoffs': "L'IA est délibérément coupée de toute donnée identifiant les utilisateurs — chaque requête d'outil l'exclut — pour que l'attribution d'un analyste ne biaise pas un verdict. Des budgets stricts sur les étapes, la taille des résultats et la conversation totale limitent le coût et stoppent les boucles indécises ; tout échec enregistre malgré tout un verdict ERROR, donc rien ne reste bloqué en IN_PROGRESS.",
      'cc.label.change': 'Dette Technique & Itération',
      'cc.change': "L'authentification par token est en place. Ensuite : un moyen d'annuler une investigation en cours, puis étendre l'architecture d'outils de façon additive — Suricata, CloudTrail, enrichissement threat-intel — via de nouvelles classes d'outils plutôt qu'une refonte de la boucle.",

      // MoroccoGeo
      'mg.context': '— projet en binôme, ISGA',
      'mg.link.live': 'Site public',
      'mg.label.problem': 'Le Problème',
      'mg.problem': "Les données de sécheresse et d'eau au Maroc sont dispersées entre produits satellites et statistiques officielles, dans des formats, grilles et pas de temps différents — difficiles à comparer province par province.",
      'mg.label.thinking': 'La Réflexion',
      'mg.thinking': "Un entrepôt au niveau provincial — les 75 provinces, au mois, de 1981 à aujourd'hui — construit uniquement à partir de données ouvertes, avec les mêmes chiffres dans Power BI et sur un site public accessible à tous.",
      'mg.label.built': "L'Architecture",
      'mg.built': "SSIS et Python téléchargent, nettoient et chargent pluie, sécheresse (SPI), végétation, surface d'eau des barrages et récoltes (CHIRPS, Open-Meteo, MODIS, JRC/Sentinel-2, FAOSTAT, HCP) dans une base de staging SQL Server, puis un entrepôt en étoile. Un modèle SSAS Tabular porte les mesures DAX des rapports Power BI et d'un bulletin PDF mensuel ; SQL Server Agent exécute toute la chaîne chaque mois.",
      'mg.label.quality': 'Qualité des Données',
      'mg.quality': "Chaque étape SQL a son script de test. Les fichiers de données du site public sont exportés de l'entrepôt et contrôlés contre SQL avant d'être publiés sur GitHub Pages.",
      'mg.label.team': 'Contexte',
      'mg.team': 'Projet décisionnel Microsoft BI à l\'ISGA (2026–2027), réalisé en binôme avec Othmane El Khassouani.',
      'mf.context': "— projet de recherche en binôme, ISGA",
      'mf.label.problem': "Le Problème",
      'mf.problem': "Les systèmes de recommandation apprennent à partir de notes, mais certaines sont fausses : un clic par erreur, une blague, quelqu'un d'autre sur le compte. Un modèle classique de factorisation de matrices prend ces erreurs autant au sérieux que les vraies notes.",
      'mf.label.thinking': "La Réflexion",
      'mf.thinking': "Ne changer qu'une chose, la fonction de perte, pour que la comparaison soit juste. La perte de Huber limite l'influence d'une seule mauvaise note. Nous avons testé un seuil commun à tous, puis un seuil par utilisateur.",
      'mf.label.built': "L'Expérience",
      'mf.built': "Cinq modèles comparés sur MovieLens 1M, avec jusqu'à 20 % des notes d'entraînement remplacées au hasard. Découpage chronologique, réglages choisis uniquement sur les données de validation, cinq tirages aléatoires, tests unitaires avec pytest et démo Streamlit.",
      'mf.label.results': "Les Résultats",
      'mf.results': "Avec 20 % de bruit, le modèle classique perd 26 % de sa qualité de classement (NDCG@10) ; avec la perte de Huber il en perd 10 %, et 8 % avec un seuil par utilisateur. En toute honnêteté : le seuil par utilisateur apporte peu, et des méthodes simples comme la popularité classent encore mieux au total.",
      'mf.label.team': "Contexte",
      'mf.team': "Projet de recherche à l'ISGA (décembre 2026), réalisé en binôme avec Othmane El Khassouani.",
      'fl.context': '— en test fermé sur Google Play',
      'fl.label.problem': 'Le Problème',
      'fl.problem': "Les bloqueurs d'applications se désactivent dès qu'on a envie de scroller : un tour dans les Paramètres, ou une désinstallation, et la session de concentration est finie.",
      'fl.label.thinking': 'La Réflexion',
      'fl.thinking': 'Rendre la sortie coûteuse. On choisit le prix avant de commencer : attendre la fin du minuteur, ou résoudre un nombre de questions de calcul pour débloquer plus tôt.',
      'fl.label.built': "L'Architecture",
      'fl.built': "Application Android native en Kotlin avec Jetpack Compose. Un service d'accessibilité détecte l'application au premier plan et affiche l'écran de verrouillage si elle doit être bloquée ; pendant un verrouillage, il bloque aussi les Paramètres, les stores et l'écran de désinstallation. La session est enregistrée et survit à un redémarrage. On peut fixer des limites de temps quotidiennes par application, et l'accès optionnel aux statistiques d'usage trie la liste par applications les plus utilisées, sans rien stocker ni envoyer.",
      'fl.label.release': 'Publication',
      'fl.release': "Traduite en 10 langues, dont l'arabe. Builds de release signés et optimisés, fiches store, captures d'écran et politique de confidentialité prêts ; l'application est en test fermé sur Google Play avant la production.",
      'fl.label.limits': 'Limites Connues',
      'fl.limits': "Aucune application classique n'est totalement incontournable : le mode sans échec, ADB ou une réinitialisation permettent encore de la contourner. Seule une application « propriétaire de l'appareil » pourrait fermer ces failles.",

      // Vectis Stock — Playwright
      'vs.label.product': 'Le Produit',
      'vs.product': "Le module Stock de Vectis, ERP du secteur public marocain. Ses écrans récents tournent sous Angular/PrimeNG, tandis que d'anciennes pages ASP.NET se chargent encore dans une iframe.",
      'vs.label.built': "Ce que j'ai construit",
      'vs.built': "La suite de non-régression automatisée du module, from scratch, en Playwright et TypeScript avec un Page Object Model. Plus de 400 tests couvrent plus de 30 écrans de référentiel de bout en bout : création, modification, suppression, champs obligatoires, doublons, enregistrements utilisés, filtres, exports CSV/Excel/PDF et import Excel. Les tests vérifient aussi qu'un enregistrement créé sur un nouvel écran apparaît sur l'écran historique correspondant.",
      'vs.label.parallel': 'Conçue pour le parallèle',
      'vs.parallel': "La connexion se fait une fois dans un projet de setup et chaque worker réutilise la session enregistrée. Chaque spec crée et nettoie ses propres données : les specs sont indépendantes et rejouables. La suite complète s'exécute en moins de 30 minutes en parallèle.",
      'vs.label.reliability': 'Fiabilité',
      'vs.reliability': "Assertions sur les messages exacts de l'application (toasts), attentes sur l'état réel de l'interface au lieu de délais fixes, et sélecteurs stables. Les tests qui tombent sur un défaut connu sont marqués en échec attendu, pour qu'une correction se voie immédiatement.",
      'vs.label.found': 'Anomalies trouvées',
      'vs.found': "Validation des imports, exports qui ignorent les filtres, enregistrements non synchronisés vers les écrans historiques — déclarés sous Azure DevOps avec étapes de reproduction.",

      // Vectis — Selenium suites
      'vsel.label.generations': 'Trois générations de tests',
      'vsel.generations': "Vectis a des suites Selenium IDE historiques, écrites à l'origine par des profils non techniques et exécutées en headless avec Selenese Runner ; des tests Selenium WebDriver pour des produits plus récents comme IAM ; et Playwright pour les nouveaux modules. Je travaille sur les trois.",
      'vsel.label.flows': 'Flux métier couverts',
      'vsel.flows': "Appels d'offres (préparation, publication, ouverture des plis, évaluation, attribution), marchés publics et bons de commande, engagement, ordonnancement et règlement, budgets pluriannuels et virements, régies d'avances et workflows de validation.",
      'vsel.label.stability': 'Stabilisation',
      'vsel.stability': "Scripts historiques rendus assez fiables pour la CI : synchronisation explicite au lieu d'attentes fixes, données dynamiques générées avec executeScript, sélecteurs robustes après les évolutions de l'interface, et contournements des bugs connus liés à leurs tickets.",
      'vsel.label.verify': 'Vérification',
      'vsel.verify': 'Environ 60 scripts de vérification contrôlent les données produites à chaque étape : montants, statuts, règles de saisie, messages bloquants et pièces jointes.',
      'vsel.label.beyond': "Au-delà de l'interface",
      'vsel.beyond': 'Scripts de génération de gros volumes de données (articles, mouvements de stock, magasins, clôture de période) pour les tests de performance, et contrôles SQL sur Oracle et SQL Server.',

      // Section: Approach
      'approach.title': 'Philosophie Technique',
      'approach.good': 'Points Forts',
      'approach.good.1': 'Vérification de systèmes et identification de modes de défaillance critiques',
      'approach.good.2': 'Conception d\'architectures événementielles temps réel réactives',
      'approach.good.3': 'Implémentation d\'APIs propres avec une séparation claire des responsabilités',
      'approach.good.4': 'Développement d\'outils d\'automatisation pour éliminer les tâches manuelles',
      'approach.avoid': 'Contraintes de Design',
      'approach.avoid.1': 'Sur-ingénierie pour des besoins futurs spéculatifs',
      'approach.avoid.2': 'Abstraction prématurée — préférer la duplication à une mauvaise abstraction',
      'approach.avoid.3': 'Intégration de frameworks lourds pour des problèmes ciblés',
      'approach.avoid.4': 'Tests fragiles qui reflètent les détails d\'implémentation au lieu du comportement',
      'approach.philosophy.title': 'L\'Esprit Ingénieur',
      'approach.philosophy': "Je crois en la construction de systèmes simples à comprendre et difficiles à casser. Mon approche est itérative : livrer un cœur stable, vérifier avec des tests, et refactorer seulement quand l'architecture freine le progrès.",
      'approach.tools': 'Stack Technique',

      // Section: Lessons
      'lessons.title': "Leçons tirées de mes projets",
      'lessons.l1.context': "Playwright · Vectis Stock",
      'lessons.l1.title': "Le parallélisme est un problème de données, pas un réglage du runner",
      'lessons.l1.text': "Activer 3 workers tient en une ligne de configuration. Le rendre sûr est le vrai travail : tous les workers frappent le même backend, donc un test de doublon avec un nom fixe passe seul et échoue en parallèle, et un test « enregistrement utilisé » casse si une autre spec supprime sa donnée. Chaque spec de la suite Stock possède ses données (uniques par exécution, créées et nettoyées par la spec elle-même) et la session est construite une fois puis partagée en lecture seule. C'est ce modèle de propriété des données, pas le nombre de workers, qui garde plus de 400 tests sous les 30 minutes, rejouables dans n'importe quel ordre.",
      'lessons.l2.context': "Playwright · suivi des anomalies",
      'lessons.l2.title': "Un échec attendu est un détecteur ; un test ignoré est un angle mort",
      'lessons.l2.text': "Ignorer un test qui tombe sur un bug connu cache deux choses : si le bug existe encore, et toute nouvelle régression sur le même parcours. Le marquer en échec attendu, lié à son ticket, garde le test actif et vérifie que le bug est toujours là. Quand un développeur le corrige, le test passe de façon inattendue et l'exécution le signale : on retire l'annotation et la correction est confirmée. La liste des échecs attendus devient un inventaire vivant des anomalies ouvertes, vérifié à chaque exécution.",
      'lessons.l3.context': "Selenium IDE · suites héritées",
      'lessons.l3.title': "Stabiliser des tests hérités, c'est du triage, pas une réécriture",
      'lessons.l3.text': "Les anciennes suites Selenium IDE ont été écrites par des profils non techniques, et tout réécrire n'a jamais été une option. Chaque exécution en échec est d'abord classée : timing (attentes fixes remplacées par une synchronisation explicite), données (valeurs générées à l'exécution avec executeScript), sélecteurs cassés après une évolution de l'interface, ou vrai bug produit. Seul le dernier est un constat sur le produit ; les trois autres sont de la dette de test, et les contournements de bugs connus sont liés à leurs tickets pour pouvoir être retirés. Rendre chaque script exécutable seul ou dans la suite a supprimé l'ordre caché qui rendait les échecs impossibles à reproduire.",
      'lessons.l4.context': "Cyber Copilot · agents IA",
      'lessons.l4.title': "Concevoir un agent comme un job distribué : borné, observable, qui se termine toujours",
      'lessons.l4.text': "Une boucle d'appels d'outils pilotée par un LLM échoue autrement que du code classique : elle peut tourner en rond, demander des résultats énormes ou s'arrêter en cours de route. Cyber Copilot traite chaque investigation comme une machine à états avec des budgets stricts d'étapes, de taille des résultats et de longueur de conversation ; toute erreur aboutit à un verdict ERROR explicite, donc rien ne reste en IN_PROGRESS. Chaque appel d'outil et chaque preuve sont enregistrés, ce qui rend un mauvais verdict analysable après coup. La confidentialité suit la même logique : les outils ne renvoient jamais de données identifiantes, car une règle dans un prompt est une demande, alors qu'une colonne absente est une garantie.",
      'lessons.l5.context': "MoroccoGeo · qualité des données",
      'lessons.l5.title': "Quand un chiffre vit dans quatre couches, réconcilier chaque frontière",
      'lessons.l5.text': "Le même chiffre de sécheresse existe dans SQL, dans une mesure DAX SSAS, dans Power BI et dans les fichiers du site public, et chaque couche peut dériver sans bruit : un contexte de filtre en DAX, un arrondi dans un export. Les contrôles sont donc aux frontières, pas à la fin : des scripts de test SQL pour chaque étape de chargement, un script de 13 contrôles qui réconcilie le modèle SSAS avec SQL, et une vérification que les données du site correspondent à l'entrepôt avant toute publication. Un tableau de bord ne vaut que par le maillon le plus faible derrière lui.",

      // Section: Personal
      'personal.title': 'Contexte Professionnel',
      'personal.tools.title': 'Outils de Productivité',
      'personal.tools.text': "Neovim et tmux dans le terminal, VS Code quand je veux un IDE, Obsidian pour les notes, et Linux pour tout le reste. Je valorise les outils minimalistes qui donnent une visibilité profonde sur le système sans friction inutile.",
      'personal.focus.title': 'Apprentissage Continu',
      'personal.focus.text': "Diplôme d'Ingénieur d'État en Informatique en cours à l'ISGA (cours le week-end, fin prévue 2027). Approfondissement des patterns d'architecture et de la conception de systèmes.",
      'personal.certs.title': 'Certifications',
      'personal.certs.note': "Chaque titre ouvre sa page de vérification sur Coursera ou Credly.",
      'personal.path.title': 'Parcours',
      'personal.timeline.1': "Début du diplôme en Développement Digital à l'ISTA",
      'personal.timeline.3': 'Obtention du diplôme en Développement Digital',
      'personal.timeline.4': 'Débuts comme Testeur fonctionnel chez Involys',
      'personal.timeline.5': "Obtention de la Licence à l'IGA",
      'personal.timeline.6': "Diplôme d'ingénieur en cours à l'ISGA (fin prévue 2027)",

      // Footer
      'footer.note': 'Architecturé avec HTML, CSS et JS vanilla. Performance et simplicité par design.',
    },
  };

  // Elements with innerHTML (contain <code> tags)
  const htmlKeys = new Set([
  ]);

  function setLanguage(lang) {
    const strings = translations[lang];
    if (!strings) return;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (strings[key] !== undefined) {
        if (htmlKeys.has(key)) {
          el.innerHTML = strings[key];
        } else {
          el.textContent = strings[key];
        }
      }
    });

    // Swap per-language link targets (e.g. the CV PDF)
    document.querySelectorAll('[data-i18n-href]').forEach((el) => {
      const key = el.getAttribute('data-i18n-href');
      if (strings[key] !== undefined) {
        el.setAttribute('href', strings[key]);
      }
    });

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Update toggle active state
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Persist choice
    localStorage.setItem('portfolio-lang', lang);
  }

  // Init on DOM ready
  function init() {
    const saved = localStorage.getItem('portfolio-lang') || 'en';

    // Bind toggle buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
      });
    });

    // Apply saved language
    setLanguage(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
