/**
 * Portfolio — i18n (EN / FR)
 * Lightweight translation layer using data-i18n attributes.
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
      'landing.sub': 'Software Engineer & Quality Enthusiast — Focused on building reliable, real-time applications and scalable architectures.',
      'landing.cv': 'Download CV',

      // Section: Experience
      'exp.title': 'Experience',
      'exp.involys.role': 'Tester',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'July 2024 – Present',
      'exp.involys.desc': 'Tested the ERP Vectis module — manual functional and regression testing, plus automated test execution with Selenium. Reported and documented defects in Jira and followed them through the defect lifecycle with the development team.',
      'exp.albri.role': 'Web Developer Intern',
      'exp.albri.company': 'ALBRI WEB',
      'exp.albri.period': 'July 2023 – Sept 2023',
      'exp.albri.desc': 'Developed responsive themes and integrated custom plugins. Focused on performance optimization, SEO, and cross-browser compatibility to deliver high-quality web experiences.',

      // Section: Work
      'work.title': 'Featured Projects',
      'work.subtitle': 'Two disciplines, one engineer — product builds, and the quality work that keeps them honest.',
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
      'cc.change': 'Next: authentication and a way to cancel a running investigation. After that, extend the tool architecture additively — Suricata, CloudTrail, threat-intel enrichment — as new tool classes rather than a redesign of the loop.',

      // Vectis — QA (INVOLYS)
      'vectis.label.product': 'The Product',
      'vectis.product': "Vectis is INVOLYS's ERP suite — a large, module-heavy business platform where a regression in one module can quietly break workflows in another.",
      'vectis.label.challenge': 'Testing Challenge',
      'vectis.challenge': "A broad functional surface, frequent releases, and deep data dependencies between modules — manual regression alone couldn't keep pace with the release cadence.",
      'vectis.label.did': 'What I Did',
      'vectis.did': 'Ran functional and regression testing for assigned modules: writing and executing test cases, reproducing and documenting defects in Jira, and following them through the defect lifecycle with the development team.',
      'vectis.label.automation': 'Automation',
      'vectis.automation': 'Contributed to a Selenium regression suite for the highest-risk flows, which reduced repetitive manual regression work and freed time for exploratory testing.',
      'vectis.label.impact': 'Impact',
      'vectis.impact': 'A faster, more trustworthy regression signal on every release, and earlier defect detection — before changes reached UAT.',

      // Praxis — QA (INVOLYS)
      'praxis.label.product': 'The Product',
      'praxis.product': 'Praxis is another INVOLYS business application I test alongside Vectis, with its own release stream and user workflows.',
      'praxis.label.challenge': 'Testing Challenge',
      'praxis.challenge': 'Validating new features and change requests against existing behaviour without a full automated safety net, under tight release windows.',
      'praxis.label.did': 'What I Did',
      'praxis.did': "Ran functional testing on new features and change requests, executed regression passes on each build, and validated API behaviour with Postman where the UI didn't tell the whole story.",
      'praxis.label.approach': 'Approach',
      'praxis.approach': 'Risk-based prioritisation — depth where regression is most likely or most costly — paired with clear, reproducible defect reports to keep the feedback loop with developers short.',
      'praxis.label.impact': 'Impact',
      'praxis.impact': 'Consistent release validation and fewer defects escaping to production.',

      // fingerWorkout
      'fw.label.problem': 'The Problem',
      'fw.problem': "Typing practice tools are often static and lack engagement. Solo exercises offer no real-time feedback or competitive pressure to drive improvement.",
      'fw.label.thinking': 'The Thinking',
      'fw.thinking': 'Engineered a real-time multiplayer environment to gamify practice. By using WebSockets for live state synchronization, we create a high-stakes, low-latency competitive loop.',
      'fw.label.built': 'The Architecture',
      'fw.built': "Built with a Vue.js frontend and Node/Express backend. Integrated Socket.io for bi-directional communication, Redis for session caching, and Wikipedia API for dynamic content generation. JWT ensures secure authentication.",
      'fw.label.tradeoffs': 'Design Tradeoffs',
      'fw.tradeoffs': 'Prioritized Redis for volatile session data to ensure sub-millisecond latency. Opted for Socket.io over raw WebSockets to leverage built-in heartbeats and automatic reconnection logic, balancing bundle size for developer velocity.',
      'fw.label.change': 'Technical Debt & Iteration',
      'fw.change': "Plan to implement more robust state recovery for socket interruptions and migrate to a distributed Redis pub/sub model to support horizontal scaling across multiple server instances.",

      // YouTube Stream Downloader
      'yt.label.problem': 'The Challenge',
      'yt.problem': 'Native high-definition streams on YouTube are served as separate tracks. Standard downloaders often compromise quality or bundle invasive trackers.',
      'yt.label.thinking': 'The Logic',
      'yt.thinking': 'Leveraged Python to independently fetch the highest-bitrate video and audio streams. By orchestrating FFmpeg as a processing engine, I can merge them without transcoding loss.',
      'yt.label.built': 'What I Built',
      'yt.built': 'A lightweight desktop utility using Python and FFmpeg. Implemented a clean pywebview interface to keep the application footprint minimal while providing professional-grade output.',
      'yt.label.tradeoffs': 'Tradeoffs',
      'yt.tradeoffs': 'Switched to pytubefix for better reliability against YouTube signature changes. Chose a desktop wrapper over a web service to eliminate server-side bandwidth costs and protect user privacy.',
      'yt.label.change': 'Future Roadmap',
      'yt.change': "Integrating a multi-threaded download queue and implementing a more granular progress indicator by parsing FFmpeg's stderr output in real-time.",

      // YouTube Auto-Pauser
      'yp.label': 'Optimization',
      'yp.text': "A browser extension built with vanilla JavaScript. Focuses on resource management by automatically pausing media streams when tab visibility changes, reducing CPU/Memory overhead during multi-tab workflows.",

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
      'lessons.tests.text': 'A fast test suite that yields false positives is worse than no suite at all. I learned to prioritize deterministic test environments and proper synchronization over raw execution speed, ensuring that CI/CD signals are actually trustworthy.',

      // Section: Personal
      'personal.title': 'Professional Context',
      'personal.tools.title': 'Productivity Stack',
      'personal.tools.text': "Neovim and tmux in the terminal, VS Code when I want an IDE, Obsidian for notes, and Linux for everything. I value minimalist tools that give deep visibility into system behavior without unnecessary friction.",
      'personal.focus.title': 'Continuous Learning',
      'personal.focus.text': "Currently pursuing a Computer Science Engineering degree. Focusing on advanced algorithm design, distributed systems, and architectural patterns to build more resilient software.",
      'personal.certs.title': 'Certifications',
      'personal.certs.text': 'Agile with Atlassian Jira · Programming with JavaScript (Meta) · Version Control (Meta) · Introduction to Python (Google).',
      'personal.path.title': 'Timeline',
      'personal.timeline.1': 'Started the Digital Development diploma at ISTA',
      'personal.timeline.2': 'Web development internship at Albri Web',
      'personal.timeline.3': 'Earned the Digital Development diploma',
      'personal.timeline.4': 'Started working as a Tester at Involys',
      'personal.timeline.5': "Earned the Bachelor's degree at IGA",
      'personal.timeline.6': 'Studying the Engineering cycle at ISGA',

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
      'landing.sub': 'Ingénieur Logiciel & Passionné de Qualité — Focus sur la construction d\'applications fiables et d\'architectures scalables.',
      'landing.cv': 'Télécharger le CV',

      // Section: Experience
      'exp.title': 'Expérience',
      'exp.involys.role': 'Testeur',
      'exp.involys.company': 'INVOLYS',
      'exp.involys.period': 'Juillet 2024 – Présent',
      'exp.involys.desc': 'Test du module ERP Vectis — tests fonctionnels et de régression manuels, ainsi que l\'exécution de tests automatisés avec Selenium. Signalement et documentation des anomalies dans Jira, et suivi du cycle de vie des défauts avec l\'équipe de développement.',
      'exp.albri.role': 'Stagiaire Développeur Web',
      'exp.albri.company': 'ALBRI WEB',
      'exp.albri.period': 'Juillet 2023 – Sept 2023',
      'exp.albri.desc': 'Développement de thèmes responsives et intégration de plugins personnalisés. Focus sur l\'optimisation des performances, le SEO et la compatibilité multi-navigateurs.',

      // Section: Work
      'work.title': 'Projets Sélectionnés',
      'work.subtitle': 'Deux disciplines, un seul ingénieur — les produits que je construis, et le travail qualité qui les garde fiables.',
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
      'cc.change': "Ensuite : l'authentification et un moyen d'annuler une investigation en cours. Puis étendre l'architecture d'outils de façon additive — Suricata, CloudTrail, enrichissement threat-intel — via de nouvelles classes d'outils plutôt qu'une refonte de la boucle.",

      // Vectis — QA (INVOLYS)
      'vectis.label.product': 'Le Produit',
      'vectis.product': "Vectis est la suite ERP d'INVOLYS — une plateforme métier vaste et riche en modules, où une régression dans un module peut discrètement casser les flux d'un autre.",
      'vectis.label.challenge': 'Défi de Test',
      'vectis.challenge': "Une large surface fonctionnelle, des livraisons fréquentes et de fortes dépendances de données entre modules — la régression manuelle seule ne pouvait pas suivre le rythme des livraisons.",
      'vectis.label.did': "Ce que j'ai fait",
      'vectis.did': "Tests fonctionnels et de régression sur les modules assignés : rédaction et exécution des cas de test, reproduction et documentation des anomalies dans Jira, et suivi du cycle de vie des défauts avec l'équipe de développement.",
      'vectis.label.automation': 'Automatisation',
      'vectis.automation': "Participation à une suite de régression Selenium pour les flux les plus à risque, ce qui a réduit le travail de régression manuel répétitif et libéré du temps pour les tests exploratoires.",
      'vectis.label.impact': 'Impact',
      'vectis.impact': "Un signal de régression plus rapide et plus fiable à chaque livraison, et une détection des défauts plus précoce — avant que les changements n'atteignent l'UAT.",

      // Praxis — QA (INVOLYS)
      'praxis.label.product': 'Le Produit',
      'praxis.product': "Praxis est une autre application métier d'INVOLYS que je teste aux côtés de Vectis, avec son propre flux de livraison et ses propres parcours utilisateurs.",
      'praxis.label.challenge': 'Défi de Test',
      'praxis.challenge': "Valider les nouvelles fonctionnalités et les demandes de changement par rapport au comportement existant, sans filet automatisé complet, dans des fenêtres de livraison serrées.",
      'praxis.label.did': "Ce que j'ai fait",
      'praxis.did': "Tests fonctionnels sur les nouvelles fonctionnalités et les demandes de changement, passes de régression à chaque build, et validation du comportement des API avec Postman quand l'interface ne disait pas tout.",
      'praxis.label.approach': 'Approche',
      'praxis.approach': "Priorisation basée sur le risque — de la profondeur là où la régression est la plus probable ou la plus coûteuse — associée à des rapports d'anomalies clairs et reproductibles pour garder une boucle de retour courte avec les développeurs.",
      'praxis.label.impact': 'Impact',
      'praxis.impact': 'Une validation de livraison constante et moins de défauts échappant vers la production.',

      // fingerWorkout
      'fw.label.problem': 'Le Problème',
      'fw.problem': 'Les outils de dactylographie sont souvent statiques. Les exercices en solo manquent de feedback en temps réel et de pression compétitive pour stimuler l\'amélioration.',
      'fw.label.thinking': 'La Réflexion',
      'fw.thinking': 'Conception d\'un environnement multijoueur temps réel pour ludifier l\'apprentissage. Utilisation de WebSockets pour la synchronisation d\'état en direct.',
      'fw.label.built': 'L\'Architecture',
      'fw.built': 'Frontend Vue.js et backend Node/Express. Intégration de Socket.io pour la communication bidirectionnelle, Redis pour le cache de session et API Wikipédia pour le contenu dynamique. JWT pour l\'authentification.',
      'fw.label.tradeoffs': 'Compromis de Design',
      'fw.tradeoffs': 'Priorité à Redis pour les données volatiles afin de garantir une latence infra-milliseconde. Choix de Socket.io pour la reconnexion automatique intégrée, équilibrant poids et vélocité.',
      'fw.label.change': 'Dette Technique & Itération',
      'fw.change': 'Projet d\'implémenter une récupération d\'état plus robuste et de migrer vers un modèle Redis pub/sub distribué pour supporter le scaling horizontal.',

      // YouTube Stream Downloader
      'yt.label.problem': 'Le Défi',
      'yt.problem': 'Les flux HD sur YouTube sont servis séparément. Les téléchargeurs standards compromettent souvent la qualité ou incluent des trackers invasifs.',
      'yt.label.thinking': 'La Logique',
      'yt.thinking': 'Utilisation de Python pour récupérer indépendamment les flux audio et vidéo. Orchestration de FFmpeg comme moteur de traitement pour fusionner sans perte.',
      'yt.label.built': 'Ce que j\'ai construit',
      'yt.built': 'Utilitaire de bureau léger en Python et FFmpeg. Interface pywebview minimaliste offrant un résultat de qualité professionnelle.',
      'yt.label.tradeoffs': 'Compromis',
      'yt.tradeoffs': 'Passage à pytubefix pour une meilleure fiabilité. Choix d\'une application de bureau pour éliminer les coûts de bande passante serveur et protéger la vie privée.',
      'yt.label.change': 'Roadmap Future',
      'yt.change': 'Intégration d\'une file de téléchargement multi-threadée et indicateur de progression granulaire via le parsing de la sortie FFmpeg.',

      // YouTube Auto-Pauser
      'yp.label': 'Optimisation',
      'yp.text': 'Extension multi-navigateur en JS vanilla. Gestion des ressources en mettant en pause les flux média selon la visibilité de l\'onglet, réduisant la charge CPU/Mémoire.',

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
      'lessons.tests.text': 'Une suite de tests rapide mais instable est pire que rien. J\'ai appris à prioriser des environnements déterministes pour garantir que les signaux CI/CD soient dignes de confiance.',

      // Section: Personal
      'personal.title': 'Contexte Professionnel',
      'personal.tools.title': 'Outils de Productivité',
      'personal.tools.text': "Neovim et tmux dans le terminal, VS Code quand je veux un IDE, Obsidian pour les notes, et Linux pour tout le reste. Je valorise les outils minimalistes qui donnent une visibilité profonde sur le système sans friction inutile.",
      'personal.focus.title': 'Apprentissage Continu',
      'personal.focus.text': "Actuellement en cycle d'ingénieur en informatique. Focus sur les algorithmes avancés, les systèmes distribués et les patterns architecturaux.",
      'personal.certs.title': 'Certifications',
      'personal.certs.text': 'Agile avec Atlassian Jira · Programmation JS (Meta) · Version Control (Git) · Introduction à Python (Google).',
      'personal.path.title': 'Parcours',
      'personal.timeline.1': "Début du diplôme en Développement Digital à l'ISTA",
      'personal.timeline.2': 'Stage en développement web chez Albri Web',
      'personal.timeline.3': 'Obtention du diplôme en Développement Digital',
      'personal.timeline.4': 'Débuts comme Testeur chez Involys',
      'personal.timeline.5': "Obtention de la Licence à l'IGA",
      'personal.timeline.6': "Cycle d'ingénieur en cours à l'ISGA",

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
