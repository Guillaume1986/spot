// ============================================================
//  data.js — Profils par défaut (Charles 1re année, Clara 3e année)
//  Le matériel est dans contenu.js (1re) et contenu-clara.js (3e).
//  Les plans ci-dessous reproduisent les plans d'étude reçus.
//  Tout se modifie ensuite dans la zone Parent.
// ============================================================

const PARENT_PIN = "1234";

const BASE_SETTINGS = {
  voice: true,
  voiceName: "",     // vide = Spot choisit la meilleure voix française disponible
  pitch: 1.5,        // hauteur : 1 = normale, 2 = très aiguë (jeune robot)
  rate: 1.05,        // vitesse : 1 = normale
  bips: true,        // petits bips de robot avant que Spot parle
  pointsPerTask: 10,
};

// Accessoires que Spot gagne en montant de niveau (1 niveau = 100 points)
// slot : l'endroit où Spot le porte. Un seul accessoire par endroit ; l'enfant choisit
// dans sa garde-robe (écran Trophées). Sans choix, Spot porte le plus récent.
const SPOT_UNLOCKS = [
  { level: 1, id: "base", name: "Spot est prêt !", emoji: "🤖" },
  { level: 2, id: "antenne", name: "Antenne turbo", emoji: "📡" },
  { level: 3, id: "casquette", name: "Casquette rouge", emoji: "🧢", slot: "tete" },
  { level: 4, id: "soleil", name: "Lunettes de soleil", emoji: "🕶️", slot: "yeux" },
  { level: 5, id: "cape", name: "Cape de super-héros", emoji: "🦸", slot: "dos" },
  { level: 6, id: "fusee", name: "Réacteurs à fusée", emoji: "🚀", slot: "pieds" },
  { level: 7, id: "couronne", name: "Couronne dorée", emoji: "👑", slot: "tete" },
  { level: 8, id: "noeud", name: "Nœud papillon", emoji: "🎀", slot: "cou" },
  { level: 9, id: "musique", name: "Casque de musique", emoji: "🎧", slot: "oreilles" },
  { level: 10, id: "ailes", name: "Ailes de robot", emoji: "🪽", slot: "dos" },
  { level: 11, id: "magicien", name: "Chapeau de magicien", emoji: "🎩", slot: "tete" },
  { level: 12, id: "chien", name: "Bip, le chien-robot", emoji: "🐶", slot: "ami" },
  { level: 13, id: "planche", name: "Planche volante", emoji: "🛹", slot: "pieds" },
  { level: 14, id: "etoiles", name: "Pluie d'étoiles", emoji: "✨", slot: "effet" },
  { level: 15, id: "dore", name: "Spot tout en or", emoji: "🏅", slot: "peinture" },
  // À partir d'ici, les récompenses sont plus espacées : 300, puis 400 points entre chacune
  { level: 18, id: "souliers", name: "Souliers magiques", emoji: "👟", slot: "souliers" },
  { level: 21, id: "echarpe", name: "Écharpe douillette", emoji: "🧣", slot: "cou" },
  { level: 24, id: "cheval", name: "Cheval robot", emoji: "🐴", slot: "monture" },
  { level: 27, id: "baguette", name: "Baguette magique", emoji: "🪄", slot: "main" },
  { level: 30, id: "auto", name: "Auto de course", emoji: "🚗", slot: "monture" },
  { level: 34, id: "arcenciel", name: "Arc-en-ciel", emoji: "🌈", slot: "effet" },
  { level: 38, id: "astronaute", name: "Casque d'astronaute", emoji: "🪐", slot: "tete" },
  { level: 42, id: "chat", name: "Pixel, le chat-robot", emoji: "🐱", slot: "ami" },
  { level: 46, id: "galaxie", name: "Spot galaxie", emoji: "🌌", slot: "peinture" },
  { level: 50, id: "dragon", name: "Dragon robot", emoji: "🐉", slot: "monture" },
  // Accessoires spéciaux : gagnés avec une médaille, pas avec un niveau
  { medal: "halloween", id: "citrouille", name: "Chapeau citrouille", emoji: "🎃", slot: "tete" },
];
const SPOT_SLOTS = { tete: "Sur la tête", yeux: "Sur les yeux", oreilles: "Sur les oreilles", cou: "Au cou", dos: "Dans le dos", main: "Dans la main", souliers: "Les souliers", pieds: "Pour voler", monture: "Pour voyager", ami: "Un ami", effet: "Effet magique", peinture: "Peinture" };

// Médailles : gagnées en accomplissant des exploits. Chacune donne des points bonus.
const MEDAL_BONUS = 20;
const MEDAILLES = [
  { id: "premiere", emoji: "🚀", name: "Décollage", desc: "Réussir sa première mission" },
  { id: "m10", emoji: "🥉", name: "10 missions", desc: "Réussir 10 missions" },
  { id: "m25", emoji: "🥈", name: "25 missions", desc: "Réussir 25 missions" },
  { id: "m50", emoji: "🥇", name: "50 missions", desc: "Réussir 50 missions" },
  { id: "m100", emoji: "💯", name: "100 missions", desc: "Réussir 100 missions" },
  { id: "etoiles10", emoji: "🌟", name: "Chasseur d'étoiles", nameF: "Chasseuse d'étoiles", desc: "Gagner 3 étoiles dans 10 missions" },
  { id: "journee", emoji: "✅", name: "Journée complète", desc: "Finir toutes les missions d'une journée" },
  { id: "journees5", emoji: "🗓️", name: "5 journées complètes", desc: "Finir 5 journées au complet" },
  { id: "dimanche", emoji: "🌞", name: "Super dimanche", desc: "Finir toute la grande journée du dimanche" },
  { id: "serie3", emoji: "🔥", name: "3 jours de suite", desc: "Faire au moins une mission 3 jours de suite" },
  { id: "serie7", emoji: "☄️", name: "7 jours de suite", desc: "Faire au moins une mission 7 jours de suite" },
  { id: "eclair", emoji: "⚡", name: "Éclair", desc: "Battre un record de vitesse" },
  { id: "halloween", emoji: "🎃", name: "Mission d'Halloween", desc: "Réussir une mission pendant la semaine d'Halloween · débloque le chapeau citrouille" },
];

// Phrases de Spot
// {masculin|féminin} : Spot choisit selon le profil (réglage « Spot lui parle au… »)
const SPOT_LINES = {
  hello: [
    "Salut {name} ! {Prêt|Prête} pour nos missions du jour ?",
    "Bip bip ! {name}, mes circuits sont chauds. On commence ?",
    "Bonjour {name} ! J'ai hâte de voir ce que tu vas apprendre aujourd'hui.",
  ],
  allDone: [
    "WOUAH {name} ! Toutes les missions sont réussies ! Tu es {un champion|une championne} !",
    "Mission accomplie ! Mes circuits dansent de joie, {name} !",
  ],
  nothingToday: ["Pas de mission aujourd'hui, {name}. Repose tes neurones !"],
  correct: ["Bravo !", "Exact !", "Super !", "Tu es {fort|forte} !", "Bip bip, c'est ça !", "Génial !"],
  wrong: ["Presque ! Essaie encore.", "Hum, pas tout à fait. Réessaie !", "Mes capteurs disent : encore un essai !"],
  encourage: ["Tu peux le faire !", "Je crois en toi !", "Concentre-toi, {champion|championne} !"],
  taskDone: ["Mission réussie ! {points} points de plus !", "Excellent travail ! {points} points de plus !"],
};

let _n = 0;
const T = (obj) => Object.assign({ id: "d_" + (++_n) }, obj);
const copy = (o) => JSON.parse(JSON.stringify(o));
// Organisation de la semaine : le dimanche, grande journée de devoirs avec tout le contenu
// de la semaine qui vient ; du lundi au vendredi, des missions de révision.
const rev = (o, extra = {}) => Object.assign(copy(o), { title: "Révision : " + o.title }, extra);

// ------------------------------------------------------------
//  CHARLES — 1re année (plan d'étude semaine 14, 7 décembre)
//  Dimanche : tout le plan (pages des cahiers comprises). Lundi à vendredi : petits livres + révisions.
//  Le calendrier de l'avent de lecture continue tous les jours de décembre (samedi compris).
// ------------------------------------------------------------
function buildCharles() {
  const LIVRES = { type: "lecture", subject: "Français", emoji: "📗", title: "Petits livres (reliure verte)",
    instructions: "Je lis, avec l'aide de mon parent, les petits livres qui sont dans mon sac de lecture. Mon parent signe la section « Signatures » de ma reliure verte.", minutes: 10 };
  const AVENT = { type: "tache", subject: "Français", emoji: "🎄", title: "Le défi du jour de mon calendrier de l'avent de lecture",
    instructions: "J'ouvre la case du jour de mon calendrier de l'avent de lecture et je relève le défi avec mon parent." };
  const TEMPETE = { type: "tempete", subject: "Français", emoji: "🌪️", title: "Tempête de sons", rose: TEMPETE_DEFAUT.rose, bleu: TEMPETE_DEFAUT.bleu, jaune: TEMPETE_DEFAUT.jaune };
  const GRILLE59 = { type: "grille", subject: "Maths", emoji: "🔢", title: "Les nombres de 0 à 59 : les 6 premières rangées de la grille (cahier blanc p. 2)", max: 59, count: 8 };
  const EQUIV = { type: "calcul", subject: "Maths", emoji: "🟰", title: "Les expressions équivalentes (Numérik p. 10)", op: "equiv", min: 2, max: 10, count: 8 };
  const SON_C = { type: "son", subject: "Français", emoji: "🔊", title: "Le son c", son: "c" };
  const SON_K = { type: "son", subject: "Français", emoji: "🔊", title: "Le son k", son: "k" };
  const SON_QU = { type: "son", subject: "Français", emoji: "🔊", title: "Le son qu", son: "qu" };
  const CALLI_H = { type: "calligraphie", subject: "Français", emoji: "✍️", title: "Calligraphie : la lettre h (page 23)", lettre: "h" };
  const CALLI_X = { type: "calligraphie", subject: "Français", emoji: "✍️", title: "Calligraphie : la lettre x (page 26)", lettre: "x" };
  // Pas de mots-étiquettes dans ce plan ; on garde une petite révision le jeudi
  const ETIQ_TOUS = { type: "etiquettes", subject: "Français", emoji: "🏷️", title: "Tous mes mots-étiquettes (12 mots, surtout ceux à pratiquer)",
    groupe: "A à H", words: Object.values(ETIQUETTES).flat(), count: 12 };

  const plan = {
    lundi: [T(copy(LIVRES)), T(copy(AVENT)), T(rev(SON_C)), T(rev(EQUIV)), T(rev(GRILLE59))],
    mardi: [T(copy(LIVRES)), T(copy(AVENT)), T(rev(SON_K)), T(rev(TEMPETE))],
    mercredi: [T(copy(LIVRES)), T(copy(AVENT)), T(rev(SON_QU)), T(rev(EQUIV)), T(rev(GRILLE59))],
    jeudi: [T(copy(LIVRES)), T(copy(AVENT)), T(rev(SON_C)), T(rev(TEMPETE)), T(copy(ETIQ_TOUS))],
    vendredi: [T(copy(LIVRES)), T(copy(AVENT)), T(rev(EQUIV)),
      T({ type: "tache", subject: "Organisation", emoji: "🎒", title: "Préparer mon sac pour lundi", instructions: "Je mets dans mon sac mes livres de bibliothèque, mon sac de lecture et ma reliure verte signée, mon cartable Maison et ma boîte à lunch." })],
    samedi: [T(copy(AVENT))],
    dimanche: [T(copy(LIVRES)), T(copy(AVENT)), T(copy(SON_C)), T(copy(SON_K)), T(copy(SON_QU)), T(copy(TEMPETE)),
      T(copy(CALLI_H)), T(copy(CALLI_X)), T(copy(EQUIV)), T(copy(GRILLE59))],
  };
  const library = [
    copy(LIVRES), copy(AVENT), copy(TEMPETE), copy(GRILLE59), copy(EQUIV), copy(ETIQ_TOUS),
    { type: "calcul", subject: "Maths", emoji: "⚖️", title: "Les nombres de 0 à 50 : plus petit, plus grand (Numérik p. 13)", op: "comparer", min: 0, max: 50, count: 8 },
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Je reconnais les nombres de 0 à 59 (cahier blanc p. 8)", max: 59, count: 8 },
    Object.assign({ type: "quiz" }, copy(QUIZ_SOLIDES_FACES)),
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Les nombres de 0 à 49 : les 5 premières rangées de la grille (cahier blanc p. 2)", max: 49, count: 8 },
    Object.assign({ type: "quiz" }, copy(QUIZ_LIGNES_FIGURES)),
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Je reconnais les nombres de 0 à 49 (cahier blanc p. 7)", max: 49, count: 8 },
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Les nombres de 0 à 39 : les 4 premières rangées de la grille (cahier blanc p. 2)", max: 39, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "➕", title: "L'addition (Numérik p. 9)", op: "+", min: 0, max: 5, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "➖", title: "La soustraction (Numérik p. 9)", op: "-", min: 0, max: 10, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "👟", title: "Dénombrer avec des groupes de 2 (Numérik p. 9)", op: "groupes2", min: 0, max: 20, count: 8 },
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Les nombres de 0 à 29 : les 3 premières rangées de la grille (cahier blanc p. 2)", max: 29, count: 8 },
    { type: "etiquettes", subject: "Français", emoji: "🏷️", title: "Mots-étiquettes G (page 8)", groupe: "G", words: ETIQUETTES.G },
    { type: "etiquettes", subject: "Français", emoji: "🏷️", title: "Mots-étiquettes F (page 8)", groupe: "F", words: ETIQUETTES.F },
    { type: "calcul", subject: "Maths", emoji: "⚖️", title: "Les nombres de 0 à 20 : plus petit, plus grand, égal (Numérik p. 8)", op: "comparer", min: 0, max: 20, count: 8 },
    { type: "spatial", subject: "Maths", emoji: "🧭", title: "Les relations spatiales (Numérik p. 23)", count: 6 },
    { type: "grille", subject: "Maths", emoji: "🔢", title: "Grille de nombres 0 à 19 (cahier blanc p. 2)", max: 19, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "➕", title: "1 de plus, 1 de moins", op: "plus1", min: 0, max: 19, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "➕", title: "2 de plus, 2 de moins", op: "plus2", min: 0, max: 19, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "➕", title: "10 de plus", op: "plus10", min: 0, max: 40, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "👯", title: "Les doubles", op: "doubles", min: 0, max: 10, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "❓", title: "Le terme manquant", op: "manquant", min: 0, max: 10, count: 6 },
    { type: "tache", subject: "Organisation", emoji: "🎒", title: "Préparer mon sac", instructions: "Reliure verte signée, cartable Maison, boîte à lunch." },
  ].concat(QUIZ_MATHS.map((q) => Object.assign({ type: "quiz" }, q)));

  return {
    id: "charles", name: "Charles", grade: 1, gradeLabel: "1re année", gender: "m", sayName: "Charle", planEdition: "2026-12-07",
    spot: { body: "#5b8def", lunettes: "" },
    settings: copy(BASE_SETTINGS), plan, library,
    progress: { points: 0, completed: {}, weekStart: null, history: [], medals: {}, stats: {} },
  };
}

// ------------------------------------------------------------
//  CLARA — 3e année (plan d'étude des semaines du 30 novembre au 11 décembre ; ici, la semaine du 7)
//  Dimanche : tout le plan. Lundi à vendredi : lecture + révisions.
//  Évaluations : angles et droites le 8, tâche complexe de maths le 9 (valeur de position, décomposition,
//  comparaison, additions de grands nombres, plan cartésien), contrôle le 11, sciences le 16.
// ------------------------------------------------------------
function buildClara() {
  const LECTURE = { type: "lecture", subject: "Français", emoji: "📚", title: "Lecture : 15 minutes du livre de mon choix",
    instructions: "Je lis 15 minutes dans le livre de mon choix. Je peux raconter à Spot ou à un parent ce que j'ai lu.", minutes: 15 };
  const voir = (v) => Object.assign(copy(v), { title: v.title + " (voir puis écrire)", mode: "voir" });
  // Liste 2.1 : 29 mots, coupée en deux
  const L21 = C3_LISTES.find((l) => l.key === "2.1");
  const VOCAB_A = { type: "mots", subject: "Vocabulaire", emoji: "🪝", title: "Liste 2.1 : La lettre crochet (mots 1 à 15)", liste: "2.1", words: L21.mots.slice(0, 15), mode: "dicter" };
  const VOCAB_B = { type: "mots", subject: "Vocabulaire", emoji: "🪝", title: "Liste 2.1 : La lettre crochet (mots 16 à 29)", liste: "2.1", words: L21.mots.slice(15), mode: "dicter" };
  const VOCAB_TOUT = { type: "mots", subject: "Vocabulaire", emoji: "🪝", title: "Liste 2.1 : La lettre crochet (12 mots au hasard)", liste: "2.1", words: L21.mots, mode: "dicter", count: 12 };
  const ALLER = { type: "conjug", subject: "Conjugaison", emoji: "🔤", title: "Conjuguer ALLER au présent (cahier d'étude p. 28)", verbe: "aller", temps: "present" };
  const ADD = { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 0 au 10 mélangées (Tam Tam p. 59)", op: "+", table: 0, count: 15, chrono: true };
  const NOMBRES = { type: "nombres", subject: "Maths", emoji: "🔢", title: "Lecture des nombres 0 à 1000 (grille 1, page 4)", max: 1000, count: 8 };
  const GRAMMAIRE = { type: "tache", subject: "Grammaire", emoji: "📖", title: "Grammaire : relire les pages 33 à 36 et réviser les pages 17 à 22",
    instructions: "Je relis les pages 33 à 36 de mon cahier de grammaire, puis je révise les pages 17 à 22." };
  const SCIENCES = { type: "tache", subject: "Sciences", emoji: "🔬", title: "Sciences : l'unité 4 (évaluation le 16 décembre)",
    instructions: "Je révise l'unité 4, selon ce qui a été vu en classe, et j'explique à un parent ce que j'ai retenu. Évaluation le 16 décembre." };
  const quiz = (debut) => Object.assign({ type: "quiz" }, copy(C3_QUIZ_MATHS.find((q) => q.title.startsWith(debut))));
  const ANGLES = quiz("Quiz : les angles et les droites"), POSITION = quiz("Quiz : la valeur de position"), CARTESIEN = quiz("Quiz : le plan cartésien");
  const GRANDS = { type: "calcul", subject: "Maths", emoji: "➕", title: "Additions de grands nombres", op: "grands+", min: 100, max: 999, count: 5 };
  const COMPARER = { type: "calcul", subject: "Maths", emoji: "⚖️", title: "Comparer des nombres", op: "comparer", min: 0, max: 1000, count: 8 };
  const evalue = (q, sujet, quand) => rev(q, { title: `Révision : ${sujet} (évaluation ${quand})` });

  const plan = {
    lundi: [T(copy(LECTURE)), T(evalue(ANGLES, "les angles et les droites", "demain !")), T(evalue(POSITION, "la valeur de position", "mercredi")), T(rev(VOCAB_A))],
    mardi: [T(copy(LECTURE)), T(evalue(CARTESIEN, "le plan cartésien", "demain !")), T(evalue(GRANDS, "additions de grands nombres", "demain !")),
      T(evalue(COMPARER, "comparer des nombres", "demain !")), T(rev(VOCAB_B))],
    mercredi: [T(copy(LECTURE)), T(rev(ALLER)), T(rev(ADD)), T(rev(NOMBRES))],
    jeudi: [T(copy(LECTURE)), T(rev(VOCAB_TOUT, { title: "Révision : liste 2.1, 12 mots au hasard (contrôle demain !)" })),
      T(rev(ALLER, { title: "Révision : ALLER au présent (contrôle demain !)" })), T(copy(SCIENCES))],
    vendredi: [T(copy(LECTURE)), T(rev(ADD)), T(rev(SCIENCES, { title: "Révision : sciences, l'unité 4 (évaluation mercredi prochain)" }))],
    samedi: [],
    dimanche: [T(copy(LECTURE)), T(voir(VOCAB_TOUT)), T(copy(ALLER)), T(copy(ADD)), T(copy(NOMBRES)), T(copy(GRAMMAIRE)), T(copy(SCIENCES)),
      T(evalue(ANGLES, "les angles et les droites", "mardi")), T(evalue(POSITION, "la valeur de position", "mercredi")),
      T(evalue(CARTESIEN, "le plan cartésien", "mercredi")), T(evalue(GRANDS, "additions de grands nombres", "mercredi")),
      T(evalue(COMPARER, "comparer des nombres", "mercredi"))],
  };
  const L14 = C3_LISTES.find((l) => l.key === "1.4");
  const L15 = C3_LISTES.find((l) => l.key === "1.5");
  const L16 = C3_LISTES.find((l) => l.key === "1.6");
  const library = [
    copy(LECTURE), copy(VOCAB_A), copy(VOCAB_B), copy(VOCAB_TOUT), copy(ALLER), copy(ADD), copy(NOMBRES),
    { type: "mots", subject: "Vocabulaire", emoji: "🏆", title: "Liste 1.6 : Monsieur Champion", liste: "1.6", words: L16.mots, mode: "dicter" },
    { type: "conjug", subject: "Conjugaison", emoji: "🔤", title: "Conjuguer AVOIR au présent (cahier d'étude p. 27)", verbe: "avoir", temps: "present" },
    { type: "conjug", subject: "Conjugaison", emoji: "🔤", title: "Conjuguer ÊTRE au présent (cahier d'étude p. 27)", verbe: "être", temps: "present" },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 7 (Tam Tam p. 59)", op: "+", table: 7, count: 12, chrono: true },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 8 (Tam Tam p. 59)", op: "+", table: 8, count: 12, chrono: true },
    { type: "nombres", subject: "Maths", emoji: "🔢", title: "Lecture des nombres 0 à 750 (grille 2, page 3)", max: 750, count: 8 },
    { type: "mots", subject: "Vocabulaire", emoji: "🏠", title: "Liste 1.5 : La maison de Rosie", liste: "1.5", words: L15.mots, mode: "dicter" },
    { type: "conjug", subject: "Conjugaison", emoji: "🔤", title: "Conjuguer AIMER au présent (cahier d'étude p. 26)", verbe: "aimer", temps: "present" },
    { type: "conjug", subject: "Conjugaison", emoji: "🔤", title: "Conjuguer FINIR au présent (cahier d'étude p. 27)", verbe: "finir", temps: "present" },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 6 (Tam Tam p. 59)", op: "+", table: 6, count: 12, chrono: true },
    { type: "mots", subject: "Vocabulaire", emoji: "🔑", title: "Liste 1.4 : La bonne clé (12 mots au hasard)", liste: "1.4", words: L14.mots.concat(L14.horsLaLoi), mode: "dicter", count: 12 },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 4 (Tam Tam p. 59)", op: "+", table: 4, count: 12, chrono: true },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 5 (Tam Tam p. 59)", op: "+", table: 5, count: 12, chrono: true },
    { type: "nombres", subject: "Maths", emoji: "🔢", title: "Lecture des nombres 0 à 500 (grille 2, page 2)", max: 500, count: 8 },
    { type: "tables", subject: "Maths", emoji: "➕", title: "Additions du 3 (Tam Tam p. 59)", op: "+", table: 3, count: 12, chrono: true },
    { type: "tables", subject: "Maths", emoji: "➖", title: "Soustractions du 3 (Tam Tam p. 59)", op: "-", table: 3, count: 12, chrono: true },
    { type: "mots", subject: "Vocabulaire", emoji: "✏️", title: "Liste 1.3 : Le pirate", liste: "1.3", words: C3_LISTES.find((l) => l.key === "1.3").mots, mode: "dicter" },
    { type: "tables", subject: "Maths", emoji: "✖️", title: "Table de multiplication du 2", op: "x", table: 2, count: 12, chrono: true },
    { type: "tables", subject: "Maths", emoji: "➗", title: "Table de division du 2", op: "÷", table: 2, count: 12, chrono: true },
    { type: "tables", subject: "Maths", emoji: "🎯", title: "Défi : additions 1 à 10 mélangées", op: "+", table: 0, count: 15, chrono: true },
    { type: "calcul", subject: "Maths", emoji: "➕", title: "Additions de grands nombres", op: "grands+", min: 100, max: 999, count: 6 },
    { type: "calcul", subject: "Maths", emoji: "➖", title: "Soustractions de grands nombres", op: "grands-", min: 100, max: 999, count: 6 },
    { type: "calcul", subject: "Maths", emoji: "❓", title: "Le terme manquant", op: "manquant", min: 0, max: 50, count: 8 },
    { type: "calcul", subject: "Maths", emoji: "⚖️", title: "Comparer des nombres", op: "comparer", min: 0, max: 1000, count: 8 },
    { type: "mots", subject: "Vocabulaire", emoji: "⭐", title: "Mots courants (page 1)", liste: "courants", words: C3_MOTS_COURANTS, mode: "dicter" },
    { type: "tache", subject: "Organisation", emoji: "🎒", title: "Préparer mon sac", instructions: "Agenda signé, cahiers, boîte à lunch." },
  ].concat(C3_QUIZ_GRAMMAIRE.map((q) => Object.assign({ type: "quiz" }, q)))
   .concat(C3_QUIZ_MATHS.map((q) => Object.assign({ type: "quiz" }, q)));

  return {
    id: "clara", name: "Clara", grade: 3, gradeLabel: "3e année", gender: "f", planEdition: "2026-12-07",
    spot: { body: "#5b8def", lunettes: "#8b5cf6" },
    settings: copy(BASE_SETTINGS), plan, library,
    progress: { points: 0, completed: {}, weekStart: null, history: [], medals: {}, stats: {} },
  };
}

function DEFAULT_PROFILES() { return { charles: buildCharles(), clara: buildClara() }; }
