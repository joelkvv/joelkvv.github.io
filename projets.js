/* =====================================================================
   VOS PROJETS, du plus récent au plus ancien.
   Pour en ajouter un, copiez un bloc { … } et changez son contenu.
   Un texte s'écrit ["français", "anglais"], ou "texte" s'il est identique.
   scene : les trois captures mises en avant (numéros dans la liste captures,
   en partant de 0 ; la première est la grande).
   demo et code (facultatifs) : les liens vers le site en ligne et le code source.
   droit (facultatif) : garde la petite capture du haut à droite.
   ===================================================================== */
const PROJETS = [
  {
    nom: "NetworkOW", niveau: "M1", couleur: "#1d6fa8", format: "mobile", dossier: "networkow",
    role: ["Développeur Android", "Android developer"],
    meta: ["Master 1, Kotlin, Android natif", "Master 1, Kotlin, native Android"],
    description: [
      "Une application Android pour dessiner le réseau de sa maison. On pose ses appareils sur le plan du logement, on les relie d’un glissement de doigt, puis on les renomme ou on change leur couleur. Elle fonctionne en français, en anglais et en mode sombre.",
      "An Android app to draw your home network. You place your devices on the floor plan, link them with a swipe, then rename or recolour them. It works in French, in English and in dark mode."],
    scene: [0, 1, 4],
    captures: [
      ["1-reseau", "Le réseau complet sur le plan", "The full network on the floor plan"],
      ["2-modifier-objet", "Renommer un appareil ou changer sa couleur", "Renaming or recolouring a device"],
      ["3-connexion", "Relier deux appareils en glissant", "Linking two devices with a swipe"],
      ["4-anglais", "La version anglaise", "The English version"],
      ["5-mode-sombre", "Le mode sombre", "Dark mode"]],
    fonctions: [["Application mobile native Android", "Native Android mobile application"], ["Représentation du plan du domicile", "Floor plan of the home"], ["Création et placement des éléments du réseau électronique", "Creation and placement of the electronic network elements"]],
    stack: ["Kotlin", ["Android natif", "Native Android"]],
    architecture: [["Conception de l’application et de ses écrans autour du plan du domicile", "Design of the app and its screens around the home floor plan"]],
  },
  {
    nom: ["Calculatrice", "Calculator"], niveau: "M1", couleur: "#f5a623", format: "mobile", dossier: "calculatrice",
    role: ["Développeur Android", "Android developer"],
    meta: ["Master 1, Android", "Master 1, Android"],
    description: [
      "Mon premier TP Android. La calculatrice garde l’opération complète sous les yeux, conserve l’historique et permet de repartir d’un ancien résultat. L’écran se réorganise quand on tourne le téléphone, et une division par zéro affiche une erreur au lieu de bloquer l’application.",
      "My first Android lab. The calculator keeps the whole operation in view, stores the history and lets you start again from an earlier result. The layout adapts when the phone is rotated, and dividing by zero shows an error instead of breaking the app."],
    scene: [0, 2, 4],
    captures: [
      ["1-calcul", "Le résultat et l’opération complète", "The result and the whole operation"],
      ["2-saisie", "La saisie d’une opération", "Typing an operation"],
      ["3-historique", "L’historique des calculs", "Calculation history"],
      ["4-paysage", "La disposition en paysage", "The landscape layout"],
      ["5-erreur", "La division par zéro", "Division by zero"]],
    fonctions: [["Opérations de base, modulo et changement de signe", "Basic operations, modulo and sign change"], ["Historique : toucher un calcul reprend son résultat", "History: tap an entry to reuse its result"], ["Copie du résultat", "Copy the result"], ["Affichage portrait et paysage", "Portrait and landscape layouts"], ["Gestion des erreurs de calcul", "Calculation error handling"]],
    stack: ["Android"],
    architecture: [["Une disposition d’écran dédiée à chaque orientation", "A dedicated screen layout for each orientation"], ["Un écran séparé pour l’historique", "A separate screen for the history"]],
  },
  {
    nom: "StageTrack", niveau: "AU", couleur: "#1e4fd8", format: "web", dossier: "stagetrack",
    demo: "https://stagetrack-6tl0.onrender.com", code: "https://github.com/joelkvv/stagetrack",
    role: ["Développeur full stack", "Full stack developer"],
    meta: ["Projet personnel, Java 17, Spring Boot 4, React 19", "Personal project, Java 17, Spring Boot 4, React 19"],
    description: [
      "Une application pour suivre ses candidatures de stage. Dès l’ouverture, elle indique les entreprises à relancer aujourd’hui. Chacun a son espace privé, et une démonstration déjà remplie permet de l’essayer sans créer de compte.",
      "An app to keep track of internship applications. As soon as it opens, it shows which companies to follow up with today. Everyone has a private space, and a pre-filled demo lets you try it without an account."],
    scene: [0, 1, 3], droit: true,
    captures: [
      ["1-suivi", "Les candidatures et les entreprises à relancer", "Applications and companies to follow up with"],
      ["2-candidature", "Modifier une candidature", "Editing an application"],
      ["3-accueil", "La connexion et l’essai sans compte", "Sign-in and account-free demo"],
      ["4-api", "La documentation de l’API", "The API documentation"],
      ["5-mode-sombre", "Le mode sombre", "Dark mode"],
      ["6-mobile", "La version mobile", "The mobile version"]],
    fonctions: [["Candidatures : ajout, modification, suppression, filtres et recherche", "Applications: add, edit, delete, filter and search"], ["Liste des entreprises à relancer", "List of companies to follow up with"], ["Statistiques : taux de réponse et envois par mois", "Statistics: response rate and applications per month"], ["Inscription et connexion, données privées pour chaque compte", "Sign-up and sign-in, private data for each account"], ["Démonstration sans compte, effacée après 24 heures", "Account-free demo, deleted after 24 hours"]],
    stack: ["Java 17", "Spring Boot 4, Spring Security (JWT), JPA", "PostgreSQL, Flyway", "React 19, TypeScript, Vite", "JUnit, Vitest", "Docker, GitHub Actions"],
    architecture: [["API REST Spring Boot documentée avec Swagger", "Spring Boot REST API documented with Swagger"], ["Accès protégé par jeton JWT : chacun ne lit que ses propres données", "Access protected by a JWT token: users only read their own data"], ["Schéma PostgreSQL versionné avec Flyway", "PostgreSQL schema versioned with Flyway"], ["25 tests automatisés, lancés à chaque envoi du code", "25 automated tests, run on every push"], ["Image Docker déployée sur Render, base hébergée chez Neon", "Docker image deployed on Render, database hosted on Neon"]],
  },
  {
    nom: ["Site vitrine web et CMS", "Showcase website and CMS"], niveau: "AU", couleur: "#0b66b2", format: "web", dossier: "site-cms",
    role: ["Développeur Web CMS", "Web CMS developer"],
    meta: "React 19, Next.js 16, TypeScript, Tailwind CSS",
    description: [
      "Le site d’un éditeur de logiciels de gestion ivoirien, avec son propre outil d’administration. L’équipe modifie elle-même les pages, les images et les témoignages, lit les demandes des visiteurs et y répond, sans toucher au code.",
      "The website of an Ivorian business software publisher, with its own admin tool. The team edits pages, images and testimonials, reads visitor requests and answers them, without touching the code."],
    scene: [0, 2, 3],
    captures: [
      ["1-accueil", "La page d’accueil", "The home page"],
      ["2-solutions", "Le catalogue des solutions", "The solutions catalogue"],
      ["3-tableau-de-bord", "Le tableau de bord d’administration", "The admin dashboard"],
      ["4-messages", "Les demandes reçues et leurs réponses", "Incoming requests and replies"],
      ["5-editeur-de-page", "L’éditeur de page", "The page editor"]],
    fonctions: [["Site complet pour un éditeur de logiciels ivoirien", "Complete website for an Ivorian software publisher"], ["Tableau de bord d’administration (CMS)", "Admin dashboard (CMS)"], ["Authentification JWT", "JWT authentication"], ["Import d’images par glisser-déposer", "Drag-and-drop image upload"], ["Contenu géré en JSON", "JSON-based content management"], ["Next.js 16, React 19 et Tailwind v4", "Next.js 16, React 19 and Tailwind v4"]],
    stack: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4", "JWT"],
    architecture: [["Authentification par jeton JWT pour l’administration", "JWT token authentication for the admin area"], ["Contenu du site géré en JSON depuis le CMS", "Site content managed in JSON from the CMS"], ["Import d’images par glisser-déposer", "Drag-and-drop image upload"], ["Compatibilité Next.js 16, React 19 et Tailwind v4 résolue", "Next.js 16, React 19 and Tailwind v4 compatibility worked out"]],
  },
  {
    nom: "Umed (MIAGE Health)", niveau: "L3", couleur: "#1b7a5a", format: "web", dossier: "umed",
    role: ["Développeur d’applications de gestion", "Business application developer"],
    meta: ["Licence 3, Java, JavaFX, MySQL", "Bachelor 3, Java, JavaFX, MySQL"],
    description: [
      "Un logiciel de bureau pour gérer une clinique : dossiers des patients, rendez-vous, comptes du personnel, facturation et paie. Chaque métier a son espace, du médecin au caissier. Derrière les écrans : 19 modules, plus de 40 tables et 61 tests automatisés.",
      "Desktop software to run a clinic: patient records, appointments, staff accounts, billing and payroll. Each role has its own space, from doctor to cashier. Behind the screens: 19 modules, 40+ tables and 61 automated tests."],
    scene: [1, 3, 5],
    captures: [
      ["1-connexion", "La connexion", "Sign-in"],
      ["2-tableau-de-bord", "Le tableau de bord de l’administrateur", "The administrator’s dashboard"],
      ["3-patients", "La liste des patients", "The patient list"],
      ["4-rendez-vous", "Le planning des rendez-vous", "The appointment schedule"],
      ["5-comptes", "Les comptes du personnel", "Staff accounts"],
      ["6-fiche-patient", "La fiche d’un patient", "A patient record"],
      ["7-nouveau-rendez-vous", "La prise de rendez-vous", "Booking an appointment"],
      ["8-nouveau-compte", "La création d’un compte", "Creating an account"],
      ["9-espace-medecin", "L’espace du médecin", "The doctor’s space"]],
    fonctions: [["19 modules métiers, 19 écrans JavaFX", "19 business modules, 19 JavaFX screens"], ["Base de données normalisée de plus de 40 tables", "Normalised database with 40+ tables"], ["Rémunération des médecins", "Physician remuneration"], ["RH et paie (SYSCOHADA, CNPS, IGR, CMP)", "HR and payroll (SYSCOHADA, CNPS, IGR, CMP)"], ["Comptabilité générale avec écritures comptables", "General accounting with journal entries"], ["Règles de facturation", "Billing rules"], ["Suite de 61 tests", "61-test suite"]],
    stack: ["Java", "JavaFX", "MySQL"],
    architecture: [["Conception : découpage en 19 modules métiers et base de plus de 40 tables", "Design: split into 19 business modules and a 40+ table database"], ["Base normalisée : structures relationnelles à la place des colonnes JSON", "Normalised database: relational structures instead of JSON columns"], ["Cadre légal ivoirien : SYSCOHADA, CNPS, IGR, CMP", "Ivorian legal framework: SYSCOHADA, CNPS, IGR, CMP"], ["Validation par tests automatisés", "Validation through automated tests"]],
  },
  {
    nom: "UsHub", niveau: "L3", couleur: "#c0762c", format: "web", dossier: "ushub",
    role: ["Développeur Fullstack", "Full stack developer"],
    meta: ["Licence 3, React, Node.js, Supabase", "Bachelor 3, React, Node.js, Supabase"],
    description: [
      "Une plateforme qui réunit associations, mutuelles et ONG. Chaque organisation y suit ses adhérents, ses cotisations, ses dons et ses aides, dans un espace isolé des autres. Les membres ont leur carte avec QR code, et une IA évalue les appels à projets qui leur correspondent.",
      "A platform for associations, mutual societies and NGOs. Each organisation tracks its members, dues, donations and aid in a space isolated from the others. Members get a card with a QR code, and an AI assesses which funding calls suit them."],
    scene: [0, 4, 6],
    captures: [
      ["01-accueil", "La page d’accueil", "The home page"],
      ["02-organisations", "L’annuaire des organisations", "The organisation directory"],
      ["03-tableau-de-bord", "Le tableau de bord d’une présidente d’association", "An association president’s dashboard"],
      ["04-adherents", "La liste des adhérents", "The member list"],
      ["05-finances", "Les finances de l’organisation", "The organisation’s finances"],
      ["07-analyse-ia", "L’analyse d’un appel à projets par l’IA", "AI analysis of a funding call"],
      ["08-carte-de-membre", "La carte de membre avec QR code", "The member card with QR code"],
      ["09-messagerie", "Les notifications et les discussions", "Notifications and discussions"],
      ["10-admin-plateforme", "L’administration de la plateforme", "Platform administration"]],
    fonctions: [["Architecture multi-mutuelles (une base, plusieurs organisations)", "Multi-mutuelle architecture (one database, several organisations)"], ["Schéma relationnel de 31 tables", "31-table relational schema"], ["Abonnements, rôles et permissions", "Subscriptions, roles and permissions"], ["Transactions financières et workflows d’assistance", "Financial transactions and assistance workflows"], ["Journaux d’audit", "Audit logs"], ["Script de migration depuis l’ancien schéma v1", "Migration script from the legacy v1 schema"]],
    stack: ["React", "Node.js", "JavaScript", "Supabase (PostgreSQL)"],
    architecture: [["Conception d’un schéma multi-mutuelles de 31 tables", "Design of a 31-table multi-mutuelle schema"], ["Multi-tenant : plusieurs mutuelles isolées dans une même application", "Multi-tenant: several mutuelles isolated in a single application"], ["Rôles et permissions par mutuelle", "Roles and permissions per mutuelle"], ["Workflows d’assistance et journaux d’audit", "Assistance workflows and audit logs"], ["Migration de données de la v1 vers la v2", "Data migration from v1 to v2"]],
  },
  {
    nom: "MeetSync", niveau: "L3", couleur: "#2563eb", format: "web", dossier: "meetsync",
    role: ["Développeur Java client-serveur", "Java client-server developer"],
    meta: ["Licence 3, Java, JavaFX", "Bachelor 3, Java, JavaFX"],
    description: [
      "Des réunions en direct sur une application de bureau. On demande la parole, l’animateur l’accorde, et l’on discute ou l’on vote à plusieurs en temps réel. Un serveur Java relie tous les participants, avec sa console pour suivre connexions et messages.",
      "Live meetings in a desktop application. You ask for the floor, the host grants it, and everyone chats or votes in real time. A Java server connects all participants, with a console to follow connections and messages."],
    scene: [2, 3, 4],
    captures: [
      ["1-connexion", "La connexion", "Sign-in"],
      ["2-reunions", "Les réunions disponibles", "Available meetings"],
      ["3-reunion-virtuelle", "Une réunion virtuelle et sa file de parole", "A virtual meeting and its speech queue"],
      ["4-vote", "Un vote en réunion démocratique", "A vote in a democratic meeting"],
      ["5-serveur", "La console du serveur", "The server console"],
      ["6-nouvelle-reunion", "La création d’une réunion", "Creating a meeting"],
      ["7-reunion-privee", "Une réunion privée", "A private meeting"],
      ["8-historique", "L’historique des réunions", "Meeting history"]],
    fonctions: [["Trois types de salles : privée, démocratique et virtuelle", "Three room types: private, democratic and virtual"], ["Synchronisation des participants en temps réel", "Real-time participant synchronisation"], ["File de prise de parole", "Speech queue"], ["Architecture réseau multi-handlers côté serveur", "Multi-handler network architecture on the server"], ["Écrans FXML unifiés dans un design system", "FXML screens unified in a design system"]],
    stack: ["Java", "JavaFX", "FXML", ["Client-serveur", "Client-server"]],
    architecture: [["Serveur multi-handlers avec liste thread-safe (CopyOnWriteArrayList)", "Multi-handler server with a thread-safe list (CopyOnWriteArrayList)"], ["Messages typés échangés entre client et serveur", "Typed messages exchanged between client and server"], ["Trois modes de réunion : privée, démocratique, virtuelle", "Three meeting modes: private, democratic, virtual"], ["Synchronisation temps réel des participants et de la parole", "Real-time synchronisation of participants and speech"], ["Écrans FXML regroupés dans un design system cohérent", "FXML screens grouped in a consistent design system"]],
  },
  {
    nom: "Air8", niveau: "L3", couleur: "#0053b3", format: "web", dossier: "air8",
    role: ["Développeur Web Fullstack", "Full stack web developer"],
    meta: ["Licence 3, React, Node.js, TypeScript, MySQL", "Bachelor 3, React, Node.js, TypeScript, MySQL"],
    description: [
      "Réserver un vol de bout en bout : recherche, comparaison des prix par jour, choix de la classe et du siège, paiement, puis billet électronique. Les compagnies suivent leurs ventes et leurs passagers, et un administrateur supervise l’ensemble.",
      "Booking a flight from start to finish: search, day-by-day price comparison, class and seat selection, payment, then an e-ticket. Airlines follow their sales and passengers, and an administrator oversees everything."],
    scene: [0, 1, 6],
    captures: [
      ["1-accueil", "La recherche d’un vol", "Searching for a flight"],
      ["2-vols-disponibles", "Les vols disponibles et les prix par jour", "Available flights and daily prices"],
      ["3-espace-client", "L’espace du voyageur", "The traveller’s space"],
      ["4-billet-electronique", "Le billet électronique", "The e-ticket"],
      ["5-tableau-de-bord-compagnie", "Le tableau de bord d’une compagnie", "An airline’s dashboard"],
      ["6-choix-de-la-classe", "Le choix de la classe", "Choosing a class"],
      ["7-choix-du-siege", "Le choix du siège", "Choosing a seat"],
      ["8-paiement", "Le paiement", "Payment"],
      ["9-administration", "Les statistiques de l’administrateur", "Administrator statistics"],
      ["10-gestion-des-vols", "La gestion des vols", "Flight management"]],
    fonctions: [["Recherche de vols par destination et par date", "Flight search by destination and date"], ["Réservation de billets en ligne", "Online ticket booking"], ["Espace voyageur pour suivre ses réservations", "Traveller area to follow bookings"], ["Gestion des vols côté administration", "Flight management on the admin side"]],
    stack: ["React", "Node.js", "MySQL", "JavaScript", "TypeScript"],
    architecture: [["Conception : modélisation de la base (vols, réservations, voyageurs)", "Design: database modelling (flights, bookings, travellers)"], ["Front-end React et back-end Node.js", "React front-end and Node.js back-end"], ["Base de données relationnelle MySQL", "MySQL relational database"], ["Espace voyageur séparé de l’administration", "Traveller area separated from the admin side"]],
  },
  {
    nom: ["Mini-ERP Logistique", "Logistics mini ERP"], niveau: "L2", couleur: "#e8931c", format: "web", dossier: "mini-erp",
    role: ["Développeur Web ERP", "Web ERP developer"],
    meta: ["Licence 2, PHP, JavaScript, MySQL", "Bachelor 2, PHP, JavaScript, MySQL"],
    description: [
      "De la commande à la livraison, dans un seul outil. Le client commande, paie et suit son transport étape par étape ; le chauffeur voit ses trajets et confirme ses livraisons ; l’entreprise pilote son activité et édite ses factures en PDF.",
      "From order to delivery in a single tool. Clients order, pay and follow their shipment step by step; drivers see their trips and confirm deliveries; the company runs its activity and issues PDF invoices."],
    scene: [0, 1, 3],
    captures: [
      ["1-accueil", "La page d’accueil", "The home page"],
      ["2-tableau-de-bord", "Le tableau de bord de l’entreprise", "The company dashboard"],
      ["3-espace-client", "Les commandes d’un client", "A client’s orders"],
      ["4-suivi-commande", "Le suivi d’une commande", "Tracking an order"],
      ["5-espace-chauffeur", "Les trajets d’un chauffeur", "A driver’s trips"]],
    fonctions: [["Gestion des articles et des stocks", "Item and stock management"], ["Commandes clients et fournisseurs", "Customer and supplier orders"], ["Suivi des livraisons", "Delivery tracking"], ["Tableau de bord de suivi de l’activité", "Activity dashboard"]],
    stack: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
    architecture: [["Conception : modélisation de la base (articles, stocks, commandes, livraisons)", "Design: database modelling (items, stock, orders, deliveries)"], ["Architecture web client-serveur : pages PHP et base MySQL", "Client-server web architecture: PHP pages and MySQL database"], ["Tableau de bord alimenté par des requêtes SQL", "Dashboard fed by SQL queries"]],
  },
  {
    nom: "La Bibliotech", niveau: "L2", couleur: "#3498db", format: "web", dossier: "bibliotech",
    role: ["Développeur Web PHP", "PHP web developer"],
    meta: ["Licence 2, PHP, JavaScript, MySQL", "Bachelor 2, PHP, JavaScript, MySQL"],
    description: [
      "La bibliothèque universitaire en ligne. Étudiants et professeurs cherchent un livre, le réservent et suivent leurs prêts. Les demandes des professeurs passent en priorité, et un système de points encourage à rendre les livres à temps. Les bibliothécaires gèrent le reste.",
      "The university library online. Students and teachers find a book, reserve it and follow their loans. Teachers’ requests come first, and a points system encourages returning books on time. Librarians manage the rest."],
    scene: [1, 2, 4],
    captures: [
      ["1-accueil", "La page d’accueil", "The home page"],
      ["2-catalogue", "Le catalogue des livres", "The book catalogue"],
      ["3-tableau-de-bord", "Le tableau de bord du bibliothécaire", "The librarian’s dashboard"],
      ["4-reservations", "Le traitement des réservations", "Processing reservations"],
      ["5-espace-etudiant", "L’espace étudiant", "The student space"],
      ["6-espace-professeur", "L’espace professeur", "The teacher space"],
      ["7-gestion-des-livres", "La gestion des livres", "Book management"],
      ["8-suivi-des-retours", "Le suivi des retours et des pénalités", "Returns and penalties"],
      ["9-gestion-des-utilisateurs", "La gestion des utilisateurs", "User management"]],
    fonctions: [["Catalogue des ouvrages avec recherche", "Book catalogue with search"], ["Gestion des emprunts, retours et réservations", "Loan, return and reservation management"], ["Gestion des usagers (étudiants, enseignants)", "User management (students, teachers)"], ["Suivi des retards", "Overdue tracking"]],
    stack: ["HTML", "CSS", "PHP", "JavaScript", "MySQL"],
    architecture: [["Conception : modélisation de la base de données (ouvrages, usagers, emprunts)", "Design: database modelling (books, users, loans)"], ["Architecture web client-serveur : pages PHP et base MySQL", "Client-server web architecture: PHP pages and MySQL database"], ["Interface web en HTML, CSS et JavaScript", "Web interface in HTML, CSS and JavaScript"]],
  },
];

/* Le petit dessin animé propre à chaque projet (dans l'ordre de la liste) */
const SIGNES = [
  // réseau : les appareils se relient
  `<path data-a="trait" pathLength="1" d="M20 60L110 30 200 70M400 40L500 74 580 24"/><circle data-a="pop" cx="20" cy="60" r="11"/><circle data-a="pop" class="v" cx="110" cy="30" r="14"/><circle data-a="pop" cx="580" cy="24" r="11"/><circle data-a="pop" class="v" cx="500" cy="74" r="14"/>`,
  // calculatrice : les touches sautent
  `<g data-a="pop"><rect class="s" x="6" y="30" width="56" height="56" rx="14"/><path class="clair" d="M22 58h24M34 46v24"/></g><g data-a="pop"><rect class="s" x="538" y="44" width="56" height="56" rx="14"/><path class="clair" d="M555 61l22 22M577 61l-22 22"/></g><g data-a="pop"><rect class="v" x="534" y="320" width="56" height="56" rx="14"/><path class="clair" d="M550 341h24M550 355h24"/></g>`,
  // candidatures : la lettre part, puis chaque étape avance jusqu’à la réponse
  `<g data-a="pop"><rect x="6" y="6" width="62" height="42" rx="6"/><path class="clair" d="M12 13l25 19 25-19"/></g><path data-a="trait" pathLength="1" d="M350 386H570"/><circle data-a="pop" cx="350" cy="386" r="12"/><circle data-a="pop" class="v" cx="422" cy="386" r="12"/><circle data-a="pop" class="s" cx="494" cy="386" r="12"/><g data-a="pop"><circle cx="570" cy="386" r="21"/><path class="clair" d="M560 387l7 7 13-15"/></g>`,
  // site : le curseur arrive
  `<path data-a="recule" class="curseur" d="M430 180l22 74 18-28 33-5z"/>`,
  // clinique : l'électrocardiogramme
  `<path data-a="trait" pathLength="1" class="gros" d="M0 400H180L202 372 226 412 252 346 280 408 294 400H600"/>`,
  // associations : les membres se rejoignent
  `<path data-a="trait" pathLength="1" d="M460 22H580"/><circle data-a="pop" cx="460" cy="22" r="15"/><circle data-a="pop" class="v" cx="520" cy="22" r="15"/><circle data-a="pop" class="s" cx="580" cy="22" r="15"/>`,
  // réunion : quelqu'un prend la parole
  `<circle data-a="pop" cx="556" cy="44" r="16"/><circle data-a="pop" class="anneau" cx="556" cy="44" r="28"/><circle data-a="pop" class="anneau" cx="556" cy="44" r="41" opacity=".5"/>`,
  // avion : il suit sa route
  `<path data-a="trait" pathLength="1" id="vol" d="M10 120C130 -20 440 -30 592 90"/><g class="avion" transform="translate(300 5)"><path d="M34 0L-26-26-14 0-26 26z"/></g>`,
  // logistique : le camion roule
  `<path data-a="trait" pathLength="1" d="M0 408H600"/><g data-a="camion"><rect x="230" y="346" width="78" height="50"/><path class="s" d="M312 364h26l18 18v14h-44z"/><circle class="v" cx="254" cy="398" r="11"/><circle class="v" cx="334" cy="398" r="11"/></g>`,
  // bibliothèque : les livres se rangent
  `<rect data-a="monte" x="470" y="336" width="20" height="74"/><rect data-a="monte" class="v" x="494" y="322" width="26" height="88"/><rect data-a="monte" class="s" x="524" y="344" width="18" height="66"/><rect data-a="monte" x="546" y="330" width="30" height="80"/><path data-a="trait" pathLength="1" d="M450 411H600"/>`,
];
