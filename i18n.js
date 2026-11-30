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
      'landing.cv': 'Download CV',
      'landing.cvfile': 'AbdelkrimElayachi.pdf',

      // Shared
      'link.code': 'Code',

      // Section: Experience
      'exp.title': 'Experience',
      'exp.involys.role': 'Functional Tester & Test Automation',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'June 2024 – Present',
      'exp.involys.desc': "Functional testing and test automation on Vectis, an ERP for the Moroccan public sector (budget, procurement, public contracts, accounting, inventory). I built the Stock module's Playwright + TypeScript suite from scratch, write Selenium WebDriver tests for newer modules such as IAM, and keep the legacy Selenium IDE suites stable in CI. Defects, branches and pull requests in Azure DevOps.",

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

      // Vectis Stock — Playwright
      'vs.label.product': 'The Product',
      'vs.product': 'The Stock module of Vectis, an ERP for the Moroccan public sector. Its modern screens run on Angular/PrimeNG, while older ASP.NET pages still load inside an iframe.',
      'vs.label.built': 'What I Built',
      'vs.built': "The module's automated non-regression suite, from scratch, in Playwright and TypeScript with a Page Object Model. About 180 tests cover 10 reference-data screens end to end: create, edit, delete, required fields, duplicates, records still in use, filters, CSV/Excel/PDF export and Excel import. Tests also check that a record created on a new screen shows up on the matching legacy screen.",
      'vs.label.parallel': 'Built for Parallel Runs',
      'vs.parallel': 'Login happens once in a setup project and every worker reuses the saved session. Each spec creates and cleans up its own data, so specs are independent and replayable. The full suite runs in about 20 minutes on 3 workers.',
      'vs.label.reliability': 'Reliability',
      'vs.reliability': "Assertions on the app's exact toast messages, waits on real UI state instead of fixed delays, and stable selectors. Tests that hit a known defect are marked as expected failures, so a fix shows up right away.",
      'vs.label.found': 'Defects Found',
      'vs.found': 'Import validation gaps, exports that ignore filters, and records not synced to the legacy screens — reported in Azure DevOps with reproduction steps.',

      // Vectis — Selenium suites
      'vsel.label.generations': 'Three Generations of Tests',
      'vsel.generations': 'Vectis has legacy Selenium IDE suites, originally written by non-technical staff and run headless with selenese-runner; Selenium WebDriver tests for newer modules such as IAM; and Playwright for the newest modules. I work across all three.',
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
      'lessons.title': 'Lessons in Engineering',
      'lessons.deleted.title': 'State Recovery & Version Control',
      'lessons.deleted.text': "Early in my journey, I learned the hard way that 'local' is a single point of failure. After losing work due to a lack of remotes, I adopted a strict 'push-early, push-often' workflow. Backups and git remotes are not optional; they are fundamental to professional reliability.",
      'lessons.scope.title': 'Managing Complexity',
      'lessons.scope.text': "Building a large-scale e-learning prototype taught me about 'The Mythical Man-Month' and scope creep. I learned that the most critical engineering skill isn't building—it's knowing how to decompose complex problems into manageable, deliverable milestones.",
      'lessons.tests.title': 'Test Reliability vs. Speed',
      'lessons.tests.text': 'A fast test suite that yields false positives is worse than no suite at all. Stabilising inherited Selenium suites taught me to put deterministic data and proper synchronisation before raw speed, so CI results can actually be trusted.',

      // Section: Personal
      'personal.title': 'Professional Context',
      'personal.tools.title': 'Productivity Stack',
      'personal.tools.text': "Neovim and tmux in the terminal, VS Code when I want an IDE, Obsidian for notes, and Linux for everything. I value minimalist tools that give deep visibility into system behavior without unnecessary friction.",
      'personal.focus.title': 'Continuous Learning',
      'personal.focus.text': 'Pursuing a State Engineering Degree in Computer Science at ISGA (weekend program, expected 2027). Going deeper into architecture patterns and system design.',
      'personal.certs.title': 'Certifications',
      'personal.certs.text': 'Meta (Coursera): Version Control · Programming with JavaScript · Introduction to Front-End Development. Google (Coursera): Crash Course on Python · Configuration Management and the Cloud · Introduction to Git and GitHub. Atlassian (Coursera): Agile with Atlassian Jira. Microsoft Office Specialist: Word 2016.',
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
      'landing.cv': 'Télécharger le CV',
      'landing.cvfile': 'AbdelkrimElayachi-FR.pdf',

      // Shared
      'link.code': 'Code',

      // Section: Experience
      'exp.title': 'Expérience',
      'exp.involys.role': 'Testeur fonctionnel et automatisation',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'Juin 2024 – Présent',
      'exp.involys.desc': "Tests fonctionnels et automatisation des tests sur Vectis, ERP du secteur public marocain (budget, achats, marchés publics, comptabilité, stock). J'ai créé from scratch la suite Playwright + TypeScript du module Stock, j'écris des tests Selenium WebDriver pour les modules plus récents comme IAM, et je stabilise les suites Selenium IDE historiques pour la CI. Anomalies, branches et Pull Requests sous Azure DevOps.",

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

      // Vectis Stock — Playwright
      'vs.label.product': 'Le Produit',
      'vs.product': "Le module Stock de Vectis, ERP du secteur public marocain. Ses écrans récents tournent sous Angular/PrimeNG, tandis que d'anciennes pages ASP.NET se chargent encore dans une iframe.",
      'vs.label.built': "Ce que j'ai construit",
      'vs.built': "La suite de non-régression automatisée du module, from scratch, en Playwright et TypeScript avec un Page Object Model. Environ 180 tests couvrent 10 écrans de référentiel de bout en bout : création, modification, suppression, champs obligatoires, doublons, enregistrements utilisés, filtres, exports CSV/Excel/PDF et import Excel. Les tests vérifient aussi qu'un enregistrement créé sur un nouvel écran apparaît sur l'écran historique correspondant.",
      'vs.label.parallel': 'Conçue pour le parallèle',
      'vs.parallel': "La connexion se fait une fois dans un projet de setup et chaque worker réutilise la session enregistrée. Chaque spec crée et nettoie ses propres données : les specs sont indépendantes et rejouables. La suite complète s'exécute en environ 20 minutes sur 3 workers.",
      'vs.label.reliability': 'Fiabilité',
      'vs.reliability': "Assertions sur les messages exacts de l'application (toasts), attentes sur l'état réel de l'interface au lieu de délais fixes, et sélecteurs stables. Les tests qui tombent sur un défaut connu sont marqués en échec attendu, pour qu'une correction se voie immédiatement.",
      'vs.label.found': 'Anomalies trouvées',
      'vs.found': "Validation des imports, exports qui ignorent les filtres, enregistrements non synchronisés vers les écrans historiques — déclarés sous Azure DevOps avec étapes de reproduction.",

      // Vectis — Selenium suites
      'vsel.label.generations': 'Trois générations de tests',
      'vsel.generations': "Vectis a des suites Selenium IDE historiques, écrites à l'origine par des profils non techniques et exécutées en headless avec Selenese Runner ; des tests Selenium WebDriver pour les modules plus récents comme IAM ; et Playwright pour les plus récents. Je travaille sur les trois.",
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
      'lessons.title': 'Leçons d\'Ingénierie',
      'lessons.deleted.title': 'Récupération d\'État & Git',
      'lessons.deleted.text': "J'ai appris que le 'local' est un point de défaillance unique. Depuis, j'adopte un workflow strict de push fréquent. Les backups et remotes sont fondamentaux pour la fiabilité professionnelle.",
      'lessons.scope.title': 'Gestion de la Complexité',
      'lessons.scope.text': "La construction d'un large prototype m'a appris la gestion du scope. La compétence technique la plus critique n'est pas de construire, mais de savoir décomposer des problèmes complexes.",
      'lessons.tests.title': 'Fiabilité vs Vitesse des Tests',
      'lessons.tests.text': "Une suite de tests rapide mais instable est pire que rien. Stabiliser des suites Selenium héritées m'a appris à faire passer des données déterministes et une bonne synchronisation avant la vitesse, pour que les résultats de la CI soient dignes de confiance.",

      // Section: Personal
      'personal.title': 'Contexte Professionnel',
      'personal.tools.title': 'Outils de Productivité',
      'personal.tools.text': "Neovim et tmux dans le terminal, VS Code quand je veux un IDE, Obsidian pour les notes, et Linux pour tout le reste. Je valorise les outils minimalistes qui donnent une visibilité profonde sur le système sans friction inutile.",
      'personal.focus.title': 'Apprentissage Continu',
      'personal.focus.text': "Diplôme d'Ingénieur d'État en Informatique en cours à l'ISGA (cours le week-end, fin prévue 2027). Approfondissement des patterns d'architecture et de la conception de systèmes.",
      'personal.certs.title': 'Certifications',
      'personal.certs.text': 'Meta (Coursera) : Version Control · Programming with JavaScript · Introduction to Front-End Development. Google (Coursera) : Crash Course on Python · Configuration Management and the Cloud · Introduction to Git and GitHub. Atlassian (Coursera) : Agile with Atlassian Jira. Microsoft Office Specialist : Word 2016.',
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
    'lessons.deleted.text',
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
