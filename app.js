/* Idee Instagram — logica dell'app (modalità locale). */

import {
  ANGOLI, AGGANCI, CTA, MOTIVI, SEGNALI, HASHTAG_BASE, TITOLI, DIDASCALIE,
  SCENE_REEL, SCENE_REEL_LUNGO, SLIDE_CAROSELLO, SCATTI_FOTO,
  SCHERMATE_STORIA, AUDIO_REEL, CHECKLIST, METRICHE,
  CATEGORIE, SEGNALI_CATEGORIA, TITOLI_PER_FONTE, AGGANCI_CATEGORIA,
  CTA_CATEGORIA, MOTIVI_CATEGORIA, DIDASCALIE_SANITARIO
} from "./dati.js";
import { AI_ATTIVA, ETICHETTA_AI } from "./ai-config.js";

/* ---------------- utilità ---------------- */

const $ = (sel, radice = document) => radice.querySelector(sel);
const $$ = (sel, radice = document) => Array.from(radice.querySelectorAll(sel));
const esc = (s) =>
  String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const scegli = (arr) => arr[Math.floor(Math.random() * arr.length)];
const mescola = (arr) => {
  const copia = arr.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
};
const primaMaiuscola = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const minuscola = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

const CHIAVI = {
  form: "ideeig_form_v1",
  pref: "ideeig_preferiti_v1",
  check: "ideeig_check_v1",
  export: "ideeig_ultimo_export_v1",
  promemoria: "ideeig_ultimo_promemoria_v1",
  modo: "ideeig_modo_v1",
  chiave: "ideeig_chiave_api_v1",
  fornitore: "ideeig_fornitore_v1",
  storico100: "ideeig_storico_100_v1",
  pacchetti: "ideeig_pacchetti_v1",
  impronte: "ideeig_impronte_v1"
};

function leggi(chiave, difetto) {
  try {
    const grezzo = localStorage.getItem(chiave);
    return grezzo ? JSON.parse(grezzo) : difetto;
  } catch (e) {
    return difetto;
  }
}
function salva(chiave, valore) {
  try {
    localStorage.setItem(chiave, JSON.stringify(valore));
  } catch (e) {
    mostraAvviso("Non riesco a salvare su questo dispositivo. Controlla lo spazio disponibile.");
  }
}

/* ---------------- stato ---------------- */

const OBIETTIVI = {
  scoprire: "Farmi scoprire da nuove persone",
  legame: "Far crescere il legame con chi mi segue",
  conversazioni: "Far nascere conversazioni",
  vendere: "Vendere o portare contatti",
  autorevolezza: "Costruire autorevolezza"
};
const FORMATI = ["Reel", "Carosello", "Post foto", "Storia"];
const TIPI = ["Educativo", "Promozionale", "Personale", "Intrattenimento"];

let idee = [];
let filtro = "tutti";
let modo = leggi(CHIAVI.modo, "locale");
let preferiti = leggi(CHIAVI.pref, []);
let regole = null;
let pacchettiCustom = leggi(CHIAVI.pacchetti, []);
if (!Array.isArray(pacchettiCustom)) pacchettiCustom = [];


/* ---------------- pacchetti settore e pubblico ---------------- */

const FALLBACK_SETTORE = {
  id: "generico",
  nome: "Settore generico",
  problemi: ["il cliente arriva con un'idea vaga e poche informazioni", "il prezzo sembra alto finché non si vede il lavoro", "i tempi promessi non coincidono con quelli reali", "le richieste arrivano tutte insieme", "il valore di quello che fai non si vede dall'esterno"],
  dubbi: ["«Basta poco per farlo da soli»", "«Chi lo fa di mestiere costa troppo»", "«Tanto il risultato è lo stesso»", "«Online si trova tutto a meno»", "«Non serve spiegare, si vede che è fatto bene»"],
  momenti: [{ mesi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], testo: "in questo periodo le richieste cambiano e i tempi si allungano" }],
  dietro: ["il lavoro rifatto perché non era come doveva essere", "la lista dei controlli prima di consegnare", "il primo tentativo, quello che nessuno vede", "gli strumenti usati ogni giorno", "il tempo perso per un dettaglio che sembrava piccolo"],
  prodotti: ["il servizio principale", "il pacchetto completo", "la consulenza di primo incontro", "il lavoro su misura", "l'assistenza dopo la consegna"],
  prima_dopo: [{ prima: "una richiesta fatta di fretta", dopo: "la stessa richiesta chiarita con tre domande" }, { prima: "un lavoro consegnato senza controllo", dopo: "lo stesso lavoro con la lista controllata" }, { prima: "un preventivo a voce", dopo: "lo stesso preventivo scritto voce per voce" }]
};

const FALLBACK_PUBBLICO = {
  id: "generico",
  nome: "il tuo pubblico",
  bisogni: ["vuole capire in fretta se quello che offri serve", "cerca un esempio concreto prima di fidarsi", "ha bisogno di sapere quanto tempo e quanto costa", "teme di sbagliare e perdere tempo", "si fida di chi racconta anche i lati scomodi"],
  obiezioni: ["«Non fa per me»", "«Costa troppo»", "«Non ho tempo»", "«Sarà come tutti gli altri»", "«Non so da dove iniziare»"],
  linguaggio: ["frasi brevi e concrete", "un esempio per ogni affermazione", "nessun gergo tecnico"],
  momenti: ["la sera tra le 20 e le 22", "la pausa pranzo", "la domenica pomeriggio", "la mattina presto"]
};

let pacchetti = { settori: null, pubblici: null };
let caricamentoPacchetti = null;

async function caricaPacchetti() {
  let base = null;
  let pubblici = null;
  try {
    const [s, p] = await Promise.all([
      fetch("settori.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      fetch("pubblici.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]);
    base = s;
    pubblici = p;
  } catch (e) {
    base = null;
  }

  /* I pacchetti creati a mano funzionano anche se settori.json non è leggibile. */
  if (!base || !Array.isArray(base.settori)) base = { settori: [] };
  const presenti = new Set(base.settori.map((x) => x.id));
  pacchettiCustom.forEach((c) => {
    if (!c || !c.id || !c.nome) return;
    if (presenti.has(c.id)) {
      const indice = base.settori.findIndex((x) => x.id === c.id);
      base.settori[indice] = c;
    } else {
      base.settori.push(c);
      presenti.add(c.id);
    }
  });
  pacchetti = { settori: base, pubblici };
  return pacchetti;
}

function assicuraPacchetti() {
  if (!caricamentoPacchetti) caricamentoPacchetti = caricaPacchetti();
  return caricamentoPacchetti;
}

function normalizzaTesto(t) {
  return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}

/* Confronto per radici: «ristoranti» trova «ristorante». */
function radiceParola(p) {
  return String(p).replace(/(zioni|zione|menti|mento|i|e|o|a)$/, "");
}

function radiciDi(testo) {
  return normalizzaTesto(testo)
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .map(radiceParola);
}

function trovaPacchetto(testo, elenco, generico) {
  const t = normalizzaTesto(testo);
  const radiciTesto = radiciDi(testo);
  let migliore = null;
  let punteggio = 0;

  (elenco || []).forEach((p) => {
    let punti = 0;
    const etichette = [p.nome, ...(p.sinonimi || []), ...(p.parole_chiave || [])];
    etichette.forEach((etichetta) => {
      const n = normalizzaTesto(etichetta);
      if (!n) return;
      const radici = radiciDi(etichetta);
      const comuni = radici.filter((r) => radiciTesto.includes(r)).length;
      if (comuni) punti += Math.min(6, comuni) * 2;
      if (t === n) punti += 8;
      else if (t.includes(n)) punti += 3;
    });
    if (punti > punteggio) { punteggio = punti; migliore = p; }
  });

  if (migliore && punteggio >= 3) return { pacchetto: migliore, generico: false };
  return { pacchetto: generico, generico: true };
}

function analizzaSettore(testo) {
  return trovaPacchetto(testo, pacchetti.settori && pacchetti.settori.settori, (pacchetti.settori && pacchetti.settori.generico) || FALLBACK_SETTORE);
}

function analizzaPubblico(testo) {
  return trovaPacchetto(testo, pacchetti.pubblici && pacchetti.pubblici.pubblici, (pacchetti.pubblici && pacchetti.pubblici.generico) || FALLBACK_PUBBLICO);
}

/* Categoria del settore: prima quella dichiarata nel pacchetto, poi le parole del testo. */
function rilevaCategoria(testo, pacchetto) {
  const dichiarata = pacchetto && pacchetto.categoria;
  if (dichiarata && dichiarata !== "generale" && CATEGORIE[dichiarata]) return dichiarata;
  const t = normalizzaTesto(`${testo} ${(pacchetto && pacchetto.nome) || ""}`);
  for (const cat of ["sanitario", "alcolici", "lusso"]) {
    if ((SEGNALI_CATEGORIA[cat] || []).some((segnale) => t.includes(normalizzaTesto(segnale)))) return cat;
  }
  return dichiarata && CATEGORIE[dichiarata] ? dichiarata : "generale";
}

function creaContesto(input) {
  const settore = analizzaSettore(input.settore);
  const pubblico = analizzaPubblico(input.pubblico);
  const mese = new Date().getMonth() + 1;
  const momento = (settore.pacchetto.momenti || []).find((m) => (m.mesi || []).includes(mese)) || null;
  const categoria = rilevaCategoria(`${input.settore} ${input.prodotto || ""}`, settore.pacchetto);
  return { settore, pubblico, momento, mese, categoria, cat: CATEGORIE[categoria] };
}

/* Banche separate per categoria: agganci, inviti e motivi seguono la regola del settore. */
function bancaAgganci(input, categoria) {
  if (categoria !== "generale" && AGGANCI_CATEGORIA[categoria]) return AGGANCI_CATEGORIA[categoria];
  return AGGANCI[input.obiettivo] || AGGANCI.legame;
}

function bancaCTA(input, categoria) {
  if (categoria !== "generale" && CTA_CATEGORIA[categoria]) {
    const banca = CTA_CATEGORIA[categoria];
    return banca[input.obiettivo] || banca.legame || banca.autorevolezza;
  }
  return CTA[input.obiettivo] || CTA.legame;
}

function bancaMotivi(input, categoria) {
  if (categoria !== "generale" && MOTIVI_CATEGORIA[categoria]) return MOTIVI_CATEGORIA[categoria];
  return MOTIVI[input.obiettivo] || MOTIVI.legame;
}

/* ---------------- testi e concordanze ---------------- */

function sostituisci(testo, c) {
  return String(testo)
    .replace(/\{settore\}/g, c.settore || "")
    .replace(/\{pubblico\}/g, c.pubblico || "")
    .replace(/\{prodotto\}/g, c.prodotto || "")
    .replace(/\{problema\}/g, c.problema || "")
    .replace(/\{dubbio\}/g, c.dubbio || "")
    .replace(/\{dietro\}/g, c.dietro || "")
    .replace(/\{momento\}/g, c.momento || "")
    .replace(/\{prima\}/g, c.prima || "")
    .replace(/\{dopo\}/g, c.dopo || "")
    .replace(/\{argomento\}/g, "il passaggio che conta")
    .replace(/\{dettaglio\}/g, "quel gesto che ripeti ogni giorno")
    .replace(/\{prova\}/g, "il tuo risultato, anche quello imperfetto")
    .replace(/\{azione\}/g, String(c.azione || "l'invito che hai scelto").replace(/[.;:]+$/, ""))
    .replace(/\{beneficio\}/g, "il vantaggio concreto per chi ti segue");
}

function fraseCon(t, c) {
  const frase = sostituisci(t, c);
  return frase.charAt(0).toUpperCase() + frase.slice(1);
}

function hashtagPer(input, contesto) {
  const candidati = [];
  const aggiungi = (parola) => {
    const pulito = normalizzaTesto(parola).replace(/[^a-z0-9 ]/g, " ").trim();
    if (!pulito) return;
    const unito = pulito.replace(/\s+/g, "");
    if (unito.length < 4 || HASHTAG_GENERICI.has(unito)) return;
    candidati.push("#" + unito);
    const prima = pulito.split(" ")[0];
    if (prima.length > 4 && !HASHTAG_GENERICI.has(prima)) candidati.push("#" + prima);
  };
  aggiungi(input.settore);
  if (contesto && contesto.settore && contesto.settore.pacchetto.parole_chiave) {
    contesto.settore.pacchetto.parole_chiave.slice(0, 1).forEach(aggiungi);
  }
  if (input.prodotto) aggiungi(input.prodotto);
  (input.parole || "").split(",").forEach((p) => aggiungi(p));
  input.pubblico.split(/\s+/).forEach((p) => { if (p.length > 4) aggiungi(p); });
  const unici = Array.from(new Set(candidati));
  if (unici.length < 3) HASHTAG_BASE.slice(0, 2).forEach((h) => unici.push("#" + h));
  return unici.slice(0, 5);
}

/* Dettaglio operativo per angolo. */
const DETTAGLI = {
  "errore-comune": "Mostra l'errore con le tue mani e poi la versione corretta, nello stesso punto della scena.",
  "dietro-le-quinte": "Gira una scena senza preparare nulla: il disordine vero è la prova che sei tu.",
  "prima-dopo": "Usa lo stesso punto di vista e la stessa luce per i due scatti.",
  "mito-da-sfatare": "Dì la frase sbagliata ad alta voce e poi mostra il fatto che la smonta.",
  controcorrente: "Prendi una posizione chiara e spiega cosa ci perdi tu, non solo cosa ci guadagni.",
  "caso-reale": "Racconta la situazione con una data e un numero che puoi mostrare.",
  lista: "Ogni voce sta in una scena o in una slide, con un perché.",
  tutorial: "Fai il gesto due volte: una veloce e una rallentata, dallo stesso angolo.",
  "domanda-pubblico": "Chiedi una cosa che ti serve davvero per lavorare meglio.",
  "giornata-tipo": "Segna gli orari veri, anche quelli scomodi.",
  "lezione-errore": "Racconta l'errore senza giustificarti e mostra cosa hai cambiato.",
  confronto: "Affianca i due risultati e lascia che si veda la differenza.",
  "numeri-propri": "Apri il tuo foglio o il tuo registro e commentalo davanti alla telecamera.",
  "processo-passi": "Un passo per scena, senza saltare quello noioso.",
  "cosa-nessuno-dice": "Rivela una parte del lavoro che di solito resta fuori dai post.",
  "storia-cliente": "Cambia i dettagli che identificano la persona e tieni quelli che spiegano il problema.",
  "tempi-attese": "Mostra il tempo che passa davvero, senza accelerare tutto.",
  "strumenti-mestiere": "Fai toccare ogni strumento e di' a cosa serve in una frase.",
  "scelta-difficile": "Spiega a cosa hai rinunciato: è la parte credibile.",
  "cosa-ho-smittizzato": "Per ogni cosa tolta, mostra cosa hai guadagnato in tempo o qualità.",
  "verita-scomoda": "Dilla con calma, senza attaccare chi non è d'accordo.",
  "piccolo-test": "Mostra anche il tentativo che non ha funzionato.",
  "risposta-commento": "Leggi la domanda vera e rispondi come faresti a voce.",
  analogia: "Scegli un paragone che il tuo pubblico usa ogni giorno.",
  checklist: "Spunta le voci in diretta, una per una.",
  "dettaglio-invisibile": "Prima lo mostri da lontano, poi ti avvicini fino a riempire l'inquadratura.",
  "sfida-breve": "Mostra il primo giorno e l'ultimo, con lo stesso scatto.",
  "dietro-il-prezzo": "Elenca le voci vere e mostra il materiale o il tempo di ognuna.",
  "chi-non-fa-per-me": "Dillo con rispetto e spiega a chi invece serve il tuo lavoro.",
  evoluzione: "Recupera una foto vecchia e rifai lo stesso scatto oggi.",
  "domanda-frequente": "Rispondi in una frase e poi mostra il perché.",
  "ricetta-metodo": "Scrivi i passaggi come in una ricetta vera, con i tempi.",
  "ricetta-fallimento": "Mostra l'errore che fai tu per primo, così chi guarda si fida.",
  prevenzione: "Indica il segnale piccolo che anticipa il problema.",
  ospite: "Fai una domanda secca e lascia spazio alla risposta, senza sovrapporti.",
  stagionalita: "Mostra cosa cambia nel tuo banco o nella tua agenda in questi giorni.",
  "prova-trasparente": "Apri il dato e spiega cosa significa, senza nascondere i numeri bassi."
};

/* Angoli più adatti a ogni obiettivo (per il punteggio). */
const ANGOLI_OBIETTIVO = {
  scoprire: ["errore-comune", "mito-da-sfatare", "prima-dopo", "caso-reale", "numeri-propri", "dietro-le-quinte", "checklist", "verita-scomoda"],
  legame: ["dietro-le-quinte", "giornata-tipo", "lezione-errore", "scelta-difficile", "cosa-ho-smittizzato", "storia-cliente", "ospite"],
  conversazioni: ["domanda-pubblico", "risposta-commento", "confronto", "verita-scomoda", "chi-non-fa-per-me", "piccolo-test"],
  vendere: ["dietro-il-prezzo", "prima-dopo", "processo-passi", "checklist", "numeri-propri", "storia-cliente", "prevenzione"],
  autorevolezza: ["processo-passi", "ricetta-metodo", "numeri-propri", "domanda-frequente", "strumenti-mestiere", "evoluzione", "prova-trasparente"]
};

/* Angoli che rendono meglio in un formato. */
const ANGOLI_FORMATO = {
  Reel: ["errore-comune", "dietro-le-quinte", "tutorial", "prima-dopo", "piccolo-test", "dettaglio-invisibile", "giornata-tipo", "sfida-breve"],
  Carosello: ["lista", "processo-passi", "checklist", "mito-da-sfatare", "confronto", "numeri-propri", "ricetta-metodo", "cosa-nessuno-dice"],
  "Post foto": ["prima-dopo", "dettaglio-invisibile", "strumenti-mestiere", "analogia", "verita-scomoda"],
  Storia: ["domanda-pubblico", "risposta-commento", "stagionalita", "chi-non-fa-per-me", "piccolo-test"]
};

/* ---------------- strutture per formato ---------------- */

function strutturaReel(c, opzioni) {
  const lungo = !opzioni.breve && (c.tono === "autorevole" || c.tono === "ispirazionale");
  const base = lungo ? SCENE_REEL_LUNGO : SCENE_REEL;
  const scene = (opzioni.breve ? base.slice(0, 4) : base).map((s) => ({ tempo: s.tempo, scena: sostituisci(s.scena, c) }));
  if (opzioni.spontanea) {
    scene[0].scena += " Gira col telefono in verticale, senza luci: la prima scena deve sembrare iniziata per caso.";
    scene[scene.length - 1].scena += " Nessun montaggio: lascia anche il secondo in cui sistemi l'inquadratura.";
  }
  return {
    tipo: "Reel",
    scene,
    durata: opzioni.breve ? "12-15 secondi" : lungo ? "30-40 secondi" : "18-25 secondi",
    sottotitoli: "Sottotitoli sempre attivi e leggibili, con uno sfondo pieno dietro le parole: una parte importante dei video si guarda senza audio.",
    audio: opzioni.spontanea ? AUDIO_REEL[0] : scegli(AUDIO_REEL.slice(0, 4)),
    notaTesto: "Il testo sul primo fotogramma aggancia, ma il Reel non deve essere fatto soprattutto di testo: almeno tre scene mostrano qualcosa di reale."
  };
}

function strutturaCarosello(c, opzioni) {
  const quante = opzioni.breve ? 5 : 6 + Math.floor(Math.random() * 3);
  const ruoli = [0, 1, 2, 3];
  if (quante >= 6) ruoli.push(5);
  if (quante >= 7) ruoli.push(4);
  if (quante >= 8) ruoli.push(6);
  ruoli.push(7);
  const slide = ruoli.slice(0, Math.max(5, Math.min(10, quante))).map((indice, i) => {
    const modello = SLIDE_CAROSELLO[indice];
    return { numero: i + 1, titolo: modello.titolo, nota: sostituisci(modello.nota, c) };
  });
  return {
    tipo: "Carosello",
    slide,
    musica: "Aggiungi musica dal catalogo di Instagram: così il carosello è idoneo anche alla scheda Reels.",
    notaSlide2: "La slide 2 deve funzionare anche da sola: chi la vede per prima deve capire tutto.",
    notaTesto: "Massimo 20 elementi. Testo breve su ogni slide, con il tuo volto o i tuoi oggetti."
  };
}

function strutturaFoto(c) {
  const scatto = SCATTI_FOTO[Math.floor(Math.random() * SCATTI_FOTO.length)];
  return {
    tipo: "Post foto",
    scatto: scatto.tipo,
    notaScatto: sostituisci(scatto.nota, c),
    testo: "Testo breve in sovrimpressione, in alto o in basso, mai sopra il soggetto principale.",
    notaTesto: "Foto scattata da te, senza filigrane e senza bordi aggiunti."
  };
}

function strutturaStoria(c) {
  return {
    tipo: "Storia",
    schermate: SCHERMATE_STORIA.map((s) => ({ n: s.n, testo: sostituisci(s.testo, c) })),
    notaTesto: "Aggiungi una storia in evidenza: le storie durano 24 ore, l'evidenza resta."
  };
}

/* ---------------- creazione di una singola idea ---------------- */

let contatoreIdee = 0;

function creaIdea(input, contesto, angolo, formato, opzioni = {}) {
  const settore = contesto.settore.pacchetto;
  const pubblico = contesto.pubblico.pacchetto;
  const cat = contesto.cat || CATEGORIE.generale;
  const sanitario = cat.id === "sanitario";
  const lusso = cat.id === "lusso";

  const problema = opzioni.problema || scegli(settore.problemi);
  const dubbio = opzioni.dubbio || scegli(settore.dubbi);
  const dietro = opzioni.dietro || scegli(settore.dietro);
  const prodotto = input.prodotto ? `«${input.prodotto}»` : scegli(settore.prodotti);
  const coppia = sanitario
    ? { prima: "", dopo: "" }
    : (opzioni.coppia || scegli(settore.prima_dopo || [{ prima: "", dopo: "" }]));
  const vociMomento = settore.momenti && settore.momenti.length ? scegli(settore.momenti) : { testo: "in questo periodo" };
  const momento = contesto.momento && contesto.momento.testo ? contesto.momento.testo : vociMomento.testo;

  const c = {
    settore: input.settore,
    settoreId: settore.id,
    pubblico: minuscola(pubblico.nome),
    prodotto,
    problema: problema.replace(/\.$/, ""),
    dubbio: dubbio.replace(/\.$/, ""),
    dietro: dietro.replace(/\.$/, ""),
    momento: momento.replace(/\.$/, ""),
    prima: coppia.prima,
    dopo: coppia.dopo,
    tono: input.tono
  };

  const banca = bancaAgganci(input, cat.id);
  let hook = opzioni.hook;
  if (!hook) {
    const liberi = banca.filter((h) => !agganciUsati.includes(h.a));
    hook = scegli(liberi.length ? liberi : banca);
  }
  agganciUsati.push(hook.a);
  if (agganciUsati.length > 40) agganciUsati.shift();

  const ctaBase = sostituisci(scegli(bancaCTA(input, cat.id)), c);
  c.azione = ctaBase;
  const segnale = SEGNALI[input.obiettivo] || SEGNALI.legame;
  const tipiAmmessi = sanitario ? input.tipi.filter((t) => t !== "Promozionale") : input.tipi;
  const tipoScelto = opzioni.tipo && (!sanitario || opzioni.tipo !== "Promozionale") ? opzioni.tipo : null;
  const tipo = tipoScelto || scegli(tipiAmmessi.length ? tipiAmmessi : ["Educativo"]);
  const motivo = sostituisci(scegli(bancaMotivi(input, cat.id)), c);
  const spontanea = opzioni.spontanea || (!lusso && input.stile === "Spontaneo");

  const struttura =
    formato === "Reel" ? strutturaReel(c, { ...opzioni, spontanea })
      : formato === "Carosello" ? strutturaCarosello(c, { ...opzioni, spontanea })
        : formato === "Post foto" ? strutturaFoto(c)
          : strutturaStoria(c);

  const titolo = opzioni.titolo || costruisciTitolo(angolo, c, opzioni.indiceTitolo || 0, settore);
  const modelloTitolo = opzioni.titolo ? "" : ultimoModelloTitolo;

  const bisogno = scegli(pubblico.bisogni);
  const obiezione = scegli(pubblico.obiezioni);
  const lingua = scegli(pubblico.linguaggio);

  const descrizione = [
    angolo.desc,
    DETTAGLI[angolo.id] || "",
    fraseFonte(angolo, c, input, contesto),
    `Problema da cui partire: ${c.problema}.`,
    `Momento dell'anno: ${c.momento}.`,
    `Bisogno del pubblico: ${bisogno}.`,
    `Obiezione da superare: ${obiezione}.`,
    `Linguaggio: ${lingua}.`,
    sanitario ? "Contenuto informativo: nessuna diagnosi e nessuna promessa. Per il proprio caso serve una visita." : "",
    lusso ? "Tono misurato: niente sconti, niente offerte, nessuna urgenza." : "",
    opzioni.esplicita ? "Versione girata col telefono, senza luci e senza preparare la scena: lascia dentro anche le esitazioni." : ""
  ].filter(Boolean).join(" ");

  const primaRiga = /[.!?]$/.test(titolo) ? titolo : `${titolo}.`;
  const corpoDidascalia = (sanitario && DIDASCALIE_SANITARIO[angolo.id]) || DIDASCALIE[angolo.id] || angolo.desc;
  const chiusaProdotto = input.prodotto && !sanitario ? ` Se ti interessa ${prodotto}, scrivimi senza impegno.` : "";
  const chiusaSanitaria = sanitario ? " Informazione generale: per il tuo caso rivolgiti a un professionista." : "";
  const didascalia = opzioni.breve
    ? `${primaRiga}\n\n${corpoDidascalia}${chiusaSanitaria}\n\n${ctaBase}`
    : `${primaRiga}\n\n${corpoDidascalia}${chiusaProdotto}${chiusaSanitaria}\n\n${ctaBase}`;

  const stile = lusso ? (opzioni.spontanea ? "Spontaneo" : "Curato") : (spontanea ? "Spontaneo" : input.stile);
  const obiettivoMostrato = sanitario && input.obiettivo === "vendere"
    ? "Informare e farsi conoscere"
    : (OBIETTIVI[input.obiettivo] || "Obiettivo");

  contatoreIdee += 1;
  const idea = {
    id: "idea-" + Date.now() + "-" + contatoreIdee + "-" + Math.random().toString(36).slice(2, 5),
    titolo,
    modelloTitolo,
    angolo: { id: angolo.id, nome: angolo.nome, descrizione: angolo.desc },
    formato,
    tipo,
    obiettivo: input.obiettivo,
    obiettivoMostrato,
    categoria: cat.id,
    categoriaNome: cat.nome,
    avviso: [cat.avviso || "", settore.regole ? `Regola del settore: ${settore.regole}` : ""].filter(Boolean).join(" "),
    descrizione,
    segnale: {
      nome: segnale.nome,
      spiega: segnale.spiega,
      secondario: formato === "Reel" ? "Tempo di visione medio" : ""
    },
    aggancio: { primi3: sostituisci(hook.a, c), fotogramma: sostituisci(hook.f, c) },
    struttura,
    motivoInvio: motivo,
    didascalia,
    hashtag: hashtagPer(input, contesto),
    cta: ctaBase,
    punteggio: 3,
    punteggioPerche: "",
    trialReel: input.obiettivo === "scoprire" && formato === "Reel"
      ? { si: true, nota: "Pubblicato prima come Trial Reel: viene mostrato prima a chi non ti segue. Disponibile per account pubblici con almeno 1.000 follower." }
      : { si: false, nota: "" },
    stile,
    generatoCon: "locale",
    problemiRisolti: [],
    specificita: 0,
    contestoUsato: { settore: settore.nome, pubblico: pubblico.nome, categoria: cat.id, stagionale: !!contesto.momento }
  };

  idea.specificita = calcolaSpecificita(idea, settore);
  idea.punteggio = calcolaInviabilita(angolo, input, formato, idea.specificita);
  idea.punteggioPerche = idea.specificita >= 3
    ? "Contiene un elemento concreto del tuo settore e un motivo preciso per mandarlo a qualcuno."
    : "È utile, ma il dettaglio del settore è ancora generico: aggiungi un prodotto o un problema vero.";

  return controllaRegole(idea, input, contesto);
}

function fraseFonte(angolo, c, input, contesto) {
  switch (angolo.fonte) {
    case "problema":
      return `Spunto dal tuo settore: ${c.problema}.`;
    case "dubbio":
      return `Mito da smontare: ${c.dubbio}.`;
    case "dietro":
      return `Inquadra ${c.dietro}.`;
    case "prodotto":
      return `Mostra ${c.prodotto} e spiega cosa c'è dietro.`;
    case "primaDopo":
      return `Prima: ${c.prima}. Dopo: ${c.dopo}.`;
    case "momento":
      return `Siamo in un periodo utile: ${c.momento}.`;
    case "pubblico":
      return `Il tuo pubblico ${scegli(contesto.pubblico.pacchetto.bisogni)}.`;
    default:
      return scegli([
        `Mostra ${c.prodotto}.`,
        `Inquadra ${c.dietro}.`,
        `Spunto: ${c.problema}.`,
        `Parla a ${c.pubblico} con un tono ${input.tono}.`
      ]);
  }
}

/* Ogni titolo-modello contiene un elemento concreto del settore.
   Uno stesso modello non viene usato da due settori diversi nella stessa sessione. */
const modelliPerSettore = new Map();
const titoliVisibili = new Set();
let ultimoModelloTitolo = "";

function modelliPerFonte(fonte) {
  return TITOLI_PER_FONTE[fonte] || TITOLI_PER_FONTE.nessuno;
}

/* Varianti del contesto per il titolo: cambia l'elemento concreto, non l'idea. */
function combinazioniPerTitolo(c, settore) {
  const combos = [c];
  const aggiungi = (campo, valori) => {
    (valori || []).forEach((valore) => {
      const pulito = String(valore || "").replace(/\.$/, "");
      if (pulito) combos.push({ ...c, [campo]: pulito });
    });
  };
  if (settore) {
    aggiungi("prodotto", settore.prodotti);
    aggiungi("problema", settore.problemi);
    aggiungi("dubbio", settore.dubbi);
    aggiungi("dietro", settore.dietro);
  }
  return combos;
}

function costruisciTitolo(angolo, c, indice, settore) {
  const modelli = modelliPerFonte(angolo.fonte);
  const settoreId = c.settoreId || c.settore;
  const combos = combinazioniPerTitolo(c, settore);

  const prova = (rigido) => {
    for (let giro = 0; giro < modelli.length; giro++) {
      const numero = (indice + giro) % modelli.length;
      const chiave = angolo.fonte + "#" + numero;
      const usato = modelliPerSettore.get(chiave) || new Set();
      if (rigido && usato.size && !usato.has(settoreId)) continue;
      for (const combo of combos) {
        const titolo = primaMaiuscola(sostituisci(modelli[numero], combo)).replace(/\s+/g, " ").trim();
        if (titolo.length > 92) continue;
        if (titoliVisibili.has(normalizzaTesto(titolo))) continue;
        if (storicoIdee.some((s) => s.t.toLowerCase() === normalizzaTesto(titolo))) continue;
        return { titolo, chiave, usato };
      }
    }
    return null;
  };

  const scelto = prova(true) || prova(false);
  if (scelto) {
    ultimoModelloTitolo = scelto.chiave;
    return scelto.titolo;
  }

  /* Ultima risorsa: aggiungo un elemento con un trattino, senza doppi due punti. */
  const base = primaMaiuscola(sostituisci(modelli[indice % modelli.length], c)).replace(/[.;:]+$/, "").trim();
  for (const suffisso of [c.prodotto, c.pubblico, c.momento, c.problema]) {
    const pulito = String(suffisso || "").replace(/[.;:]+$/, "");
    if (!pulito) continue;
    const tentativo = `${base} — ${pulito}`.replace(/\s+/g, " ").trim();
    if (tentativo.length > 120) continue;
    if (!titoliVisibili.has(normalizzaTesto(tentativo))) {
      ultimoModelloTitolo = angolo.fonte + "#?";
      return tentativo;
    }
  }
  ultimoModelloTitolo = angolo.fonte + "#?";
  return `${base} — ${c.pubblico}`;
}

/* Specificità: quante famiglie di elementi concreti del settore compaiono nel testo.
   Le famiglie sono cinque: prodotto, problema, mito, dietro le quinte, momento dell'anno. */
function calcolaSpecificita(idea, settore) {
  const testo = normalizzaTesto(`${idea.titolo} ${idea.descrizione}`);
  const famiglie = [
    settore.prodotti || [],
    settore.problemi || [],
    settore.dubbi || [],
    settore.dietro || [],
    (settore.momenti || []).map((m) => m.testo || m)
  ];
  let colpi = 0;
  famiglie.forEach((elenco) => {
    const trovato = elenco.some((voce) => {
      const n = normalizzaTesto(voce).slice(0, 26);
      return n.length > 6 && testo.includes(n);
    });
    if (trovato) colpi += 1;
  });
  return Math.max(0, Math.min(5, colpi));
}

function calcolaInviabilita(angolo, input, formato, specificita = 3) {
  let punti = 2;
  if ((ANGOLI_OBIETTIVO[input.obiettivo] || []).includes(angolo.id)) punti += 1;
  if (["caso-reale", "dietro-le-quinte", "errore-comune", "mito-da-sfatare", "numeri-propri", "dietro-il-prezzo", "prima-dopo"].includes(angolo.id)) punti += 1;
  if (specificita >= 2) punti += 1;
  if (input.obiettivo === "scoprire") punti += 0.5;
  return Math.max(1, Math.min(5, Math.round(punti)));
}

/* ---------------- punteggio dei candidati ---------------- */

function valutaCandidato(idea, input, contesto) {
  let punti = 40;
  punti += idea.punteggio * 4;
  punti += (idea.specificita || 0) * 12;
  if ((idea.specificita || 0) < 3) punti -= 120;
  if ((ANGOLI_OBIETTIVO[input.obiettivo] || []).includes(idea.angolo.id)) punti += 10;
  if ((ANGOLI_FORMATO[idea.formato] || []).includes(idea.angolo.id)) punti += 6;
  if (contesto.momento && idea.angolo.fonte === "momento") punti += 12;
  if (!contesto.settore.generico && !contesto.pubblico.generico) punti += 8;
  if (contesto.cat.angoli_consigliati && contesto.cat.angoli_consigliati.includes(idea.angolo.id)) punti += 14;
  if (input.prodotto && idea.didascalia.includes(input.prodotto)) punti += 3;
  if (idea.tipo === "Educativo" && input.obiettivo === "autorevolezza") punti += 4;
  if (idea.stile === "Spontaneo" && idea.angolo.id === "dietro-le-quinte") punti += 3;
  return punti + Math.random() * 3;
}

/* ---------------- memoria delle idee mostrate ---------------- */

let storicoIdee = leggi(CHIAVI.storico100, []);
const agganciUsati = [];

function firmaIdea(idea) {
  return normalizzaTesto(`${idea.titolo}§${idea.angolo.nome}§${idea.formato}`);
}

function giaMostrata(idea) {
  const f = firmaIdea(idea);
  return storicoIdee.some((s) => s.f === f);
}

function ricorda(idea) {
  storicoIdee.push({ t: idea.titolo, f: firmaIdea(idea), a: idea.angolo.nome, ts: Date.now() });
  if (storicoIdee.length > 100) storicoIdee = storicoIdee.slice(-100);
  salva(CHIAVI.storico100, storicoIdee);
}

/* ---------------- generazione ---------------- */

function formatiPerCandidato(input, i) {
  if (input.formato !== "Scegli tu") return input.formato;
  return FORMATI[i % FORMATI.length];
}

let ultimoContesto = null;

let ultimoNumeroCandidati = 0;
let ultimeIdeeSottoTre = false;

function generaLocali(input, quante = 5) {
  const contesto = creaContesto(input);
  ultimoContesto = contesto;
  const cat = contesto.cat;
  const tipiAmmessi = cat.id === "sanitario" ? input.tipi.filter((t) => t !== "Promozionale") : input.tipi;
  const tipi = tipiAmmessi.length ? tipiAmmessi : ["Educativo"];
  const candidati = [];
  const angoliAmmessi = ANGOLI.filter((a) => !(cat.angoli_vietati || []).includes(a.id));
  const angoli = mescola(angoliAmmessi);
  let i = 0;

  const raccogli = (giri) => {
    for (let giro = 0; giro < giri && candidati.length < 90; giro++) {
      angoli.forEach((angolo) => {
        if (candidati.length >= 90) return;
        const formato = formatiPerCandidato(input, i + giro);
        const tipo = tipi[(i + giro) % tipi.length];
        i += 1;
        const idea = creaIdea(input, contesto, angolo, formato, {
          tipo,
          indiceTitolo: (giro + (i % 2)) % 3,
          spontanea: input.stile === "Spontaneo" || (cat.id === "lusso" && giro % 4 === 3)
        });
        if (!giaMostrata(idea)) candidati.push(idea);
      });
    }
    ultimoNumeroCandidati = candidati.length;
  };

  raccogli(2);
  let buoni = candidati.filter((idea) => idea.specificita >= 3);
  /* Se le idee con specificità 3 o più sono poche, genero altri candidati prima di scendere sotto 3. */
  for (let extra = 0; extra < 6 && buoni.length < 25; extra++) {
    raccogli(1);
    buoni = candidati.filter((idea) => idea.specificita >= 3);
  }
  const base = buoni.length >= quante ? buoni : candidati;
  let scelti = scegliMigliori(base, contesto, input, quante);
  if (scelti.length < quante) scelti = scegliMigliori(candidati, contesto, input, quante);
  ultimeIdeeSottoTre = scelti.some((idea) => idea.specificita < 3);

  /* Per il lusso lo stile predefinito è «Curato», ma il set propone anche una versione «Spontaneo». */
  if (cat.id === "lusso" && scelti.length && !scelti.some((x) => x.stile === "Spontaneo")) {
    const usati = new Set(scelti.map((x) => x.angolo.id));
    const liberi = angoliAmmessi.filter((a) => !usati.has(a.id));
    const angolo = scegli(liberi.length ? liberi : angoliAmmessi);
    if (angolo) {
      const sostituta = creaIdea(input, contesto, angolo, scelti[scelti.length - 1].formato, {
        tipo: "Personale",
        spontanea: true,
        indiceTitolo: 1
      });
      if (sostituta.specificita >= 3) scelti[scelti.length - 1] = sostituta;
    }
  }

  /* Registro solo le idee mostrate: così i titoli non si ripetono ma i candidati restano liberi. */
  scelti.forEach((idea) => {
    ricorda(idea);
    titoliVisibili.add(normalizzaTesto(idea.titolo));
    if (idea.modelloTitolo) {
      const usato = modelliPerSettore.get(idea.modelloTitolo) || new Set();
      modelliPerSettore.set(idea.modelloTitolo, new Set([...usato, contesto.settore.pacchetto.id]));
    }
  });
  return scelti;
}

function scegliMigliori(candidati, contesto, input, quante) {
  const ordinati = candidati
    .map((idea) => ({ idea, punti: valutaCandidato(idea, input, contesto) }))
    .sort((a, b) => b.punti - a.punti);

  const scelte = [];
  const angoliScelti = new Set();
  const conteggioFormati = {};
  const titoliScelti = new Set();
  const modelliScelti = new Set();

  for (const { idea } of ordinati) {
    if (scelte.length >= quante) break;
    if (angoliScelti.has(idea.angolo.id)) continue;
    if (titoliScelti.has(idea.titolo.toLowerCase())) continue;
    if (idea.modelloTitolo && modelliScelti.has(idea.modelloTitolo)) continue;
    if (input.formato === "Scegli tu" && (conteggioFormati[idea.formato] || 0) >= 2) continue;
    scelte.push(idea);
    angoliScelti.add(idea.angolo.id);
    titoliScelti.add(idea.titolo.toLowerCase());
    if (idea.modelloTitolo) modelliScelti.add(idea.modelloTitolo);
    conteggioFormati[idea.formato] = (conteggioFormati[idea.formato] || 0) + 1;
  }

  // Se la memoria ha consumato quasi tutto, completa con le idee migliori rimaste,
  // cambiando comunque angolo e titolo.
  if (scelte.length < quante) {
    for (const { idea } of ordinati) {
      if (scelte.length >= quante) break;
      if (scelte.some((s) => s.angolo.id === idea.angolo.id)) continue;
      if (scelte.some((s) => s.titolo.toLowerCase() === idea.titolo.toLowerCase())) continue;
      scelte.push(idea);
    }
  }

  return scelte;
}

/* ---------------- controllo delle regole ---------------- */

const PAROLE_VIETATE = /(virale|viralità|garantit[oaie]|successo assicurato|milioni di visualizzazioni|esploder[aà]|diventerai famoso)/gi;
const HASHTAG_GENERICI = new Set([
  "reels", "instagram", "viral", "follow", "followers", "like", "amore", "italia",
  "foto", "video", "content", "creator", "trend", "explore", "instagood", "picoftheday"
]);

function controllaRegole(idea, input, contesto) {
  const problemi = [];
  const cat = (contesto && contesto.cat) || CATEGORIE.generale;

  const prima = idea.hashtag.length;
  idea.hashtag = Array.from(new Set(idea.hashtag
    .map((h) => h.toLowerCase().replace(/[^#a-z0-9]/g, ""))
    .filter((h) => h.length > 2 && !HASHTAG_GENERICI.has(h.replace("#", "")))));
  if (idea.hashtag.length > 5) {
    idea.hashtag = idea.hashtag.slice(0, 5);
    problemi.push("Ho ridotto gli hashtag a 5.");
  }
  if (prima > 5 && idea.hashtag.length === 5) problemi.push("Ho tolto gli hashtag generici.");

  if (idea.struttura.tipo === "Carosello") {
    const n = idea.struttura.slide.length;
    if (n > 20) {
      idea.struttura.slide = idea.struttura.slide.slice(0, 20);
      problemi.push("Ho ridotto le slide al massimo consentito.");
    }
    if (n < 5) problemi.push("Il carosello ha meno di 5 slide: aggiungine almeno una.");
  }

  if (idea.struttura.tipo === "Reel") {
    if (!idea.struttura.sottotitoli) {
      idea.struttura.sottotitoli = "Sottotitoli sempre attivi: una parte importante dei video si guarda senza audio.";
      problemi.push("Ho aggiunto i sottotitoli.");
    }
    if (!idea.struttura.audio) {
      idea.struttura.audio = "Audio originale con la tua voce.";
      problemi.push("Ho indicato l'audio.");
    }
    if (!idea.struttura.scene || idea.struttura.scene.length < 4) {
      problemi.push("Il Reel ha poche scene: aggiungine per mostrare qualcosa di reale.");
    }
  }

  const vietate = new RegExp(`${PAROLE_VIETATE.source}|${cat.parole_vietate.source}`, "gi");
  ["titolo", "descrizione", "didascalia", "motivoInvio", "cta"].forEach((campo) => {
    if (typeof idea[campo] === "string" && vietate.test(idea[campo])) {
      idea[campo] = idea[campo].replace(vietate, "concreto");
      problemi.push(`Ho tolto una parola non ammessa dalle regole ${cat.nome.toLowerCase()}.`);
    }
    vietate.lastIndex = 0;
  });

  if (cat.id === "sanitario") {
    idea.avviso = cat.avviso;
    if (idea.tipo === "Promozionale") {
      idea.tipo = "Educativo";
      problemi.push("Ho cambiato il tipo: per un settore sanitario il contenuto è informativo.");
    }
    if (idea.obiettivo === "vendere") {
      idea.obiettivoMostrato = "Informare e farsi conoscere";
      problemi.push("L'obiettivo «vendere» è diventato «informare e farsi conoscere».");
    }
  } else if (cat.id === "alcolici" || cat.id === "lusso") {
    idea.avviso = cat.avviso;
  }

  if (cat.id === "lusso" && !idea.stile) idea.stile = "Curato";

  const testoCompleto = JSON.stringify(idea).toLowerCase();
  if (/(compra|comprare|acquista)\s+(like|follower|commenti)/.test(testoCompleto)) {
    idea.descrizione += " Nessun invito a comprare interazioni.";
    problemi.push("Ho rimosso un invito non consentito.");
  }

  if (!/(tuo|tua|tuoi|tue|mio|mia|miei|mie|mano|mani|volto|voce|dietro le quinte)/i.test(testoCompleto)) {
    idea.descrizione += " Inquadra il tuo volto o le tue mani: è la parte che nessun altro può replicare.";
    problemi.push("Ho aggiunto un elemento personale.");
  }

  idea.problemiRisolti = problemi;
  return idea;
}

/* ---------------- trasformazioni ---------------- */

function inputDaModulo() {
  const dati = new FormData($("#form-idee"));
  return {
    settore: (dati.get("settore") || "").toString().trim(),
    pubblico: (dati.get("pubblico") || "").toString().trim(),
    obiettivo: (dati.get("obiettivo") || "").toString(),
    formato: (dati.get("formato") || "Scegli tu").toString(),
    tipi: dati.getAll("tipo").map(String),
    tono: (dati.get("tono") || "autorevole").toString(),
    stile: (dati.get("stile") || "Spontaneo").toString(),
    prodotto: ($("#prodotto").value || "").trim(),
    parole: ($("#parole").value || "").trim(),
    evitare: ($("#evitare").value || "").trim()
  };
}

function angoloDaId(id) {
  return ANGOLI.find((a) => a.id === id) || ANGOLI[0];
}

function variante(idea, tipo) {
  const input = inputDaModulo();
  const contesto = creaContesto(input);
  const angolo = angoloDaId(idea.angolo.id);
  let formato = idea.formato;
  const titolo = idea.titolo;
  const opzioni = { tipo: idea.tipo, indiceTitolo: 1, titolo };

  if (tipo === "spontanea") {
    opzioni.spontanea = true;
    opzioni.esplicita = true;
    opzioni.hook = scegli(AGGANCI[input.obiettivo] || AGGANCI.legame);
  } else if (tipo === "breve") {
    opzioni.breve = true;
  } else if (tipo === "formato") {
    const indice = FORMATI.indexOf(idea.formato);
    formato = FORMATI[(indice + 1) % FORMATI.length];
  }

  const nuova = creaIdea(input, contesto, angolo, formato, opzioni);
  nuova.id = idea.id;
  nuova.titolo = titolo;
  return nuova;
}

function rigeneraUna(id) {
  const input = inputDaModulo();
  const indice = idee.findIndex((i) => i.id === id);
  if (indice < 0) return;
  const contesto = creaContesto(input);
  const usati = new Set(idee.map((i) => i.angolo.id));
  const liberi = ANGOLI.filter((a) => !usati.has(a.id));
  const angolo = scegli(liberi.length ? liberi : ANGOLI);
  const nuova = creaIdea(input, contesto, angolo, idee[indice].formato, {
    tipo: idee[indice].tipo,
    indiceTitolo: Math.floor(Math.random() * 2),
    spontanea: idee[indice].stile === "Spontaneo"
  });
  nuova.id = idee[indice].id;
  idee[indice] = nuova;
}

/* ---------------- rendering ---------------- */

function etichettaGenerazione(idea) {
  return idea.generatoCon === "ai"
    ? '<span class="etichetta etichetta-ai">Generato con AI</span>'
    : '<span class="etichetta etichetta-locale">Generato in locale</span>';
}

function stelle(punti) {
  let html = '<span class="punteggio" aria-hidden="true">';
  for (let i = 1; i <= 5; i++) html += `<span class="punto${i <= punti ? " pieno" : ""}"></span>`;
  html += `</span> <span>${punti}/5</span>`;
  return html;
}

function htmlStruttura(idea) {
  const s = idea.struttura;
  if (s.tipo === "Reel") {
    return `
      <div class="blocco">
        <h4>Struttura Reel · ${esc(s.durata)}</h4>
        ${s.scene.map((sc) => `<div class="scena"><span class="scena-tempo">${esc(sc.tempo)}</span><span>${esc(sc.scena)}</span></div>`).join("")}
        <p><strong>Sottotitoli:</strong> ${esc(s.sottotitoli)}</p>
        <p><strong>Audio:</strong> ${esc(s.audio)}</p>
        <p class="nota-piccola">${esc(s.notaTesto)}</p>
      </div>`;
  }
  if (s.tipo === "Carosello") {
    return `
      <div class="blocco">
        <h4>Struttura Carosello · ${s.slide.length} slide</h4>
        <ol>
          ${s.slide.map((sl) => `<li><strong>${esc(sl.titolo)}</strong> — ${esc(sl.nota)}</li>`).join("")}
        </ol>
        <p><strong>Musica:</strong> ${esc(s.musica)}</p>
        <p class="nota-piccola">${esc(s.notaSlide2)} ${esc(s.notaTesto)}</p>
      </div>`;
  }
  if (s.tipo === "Post foto") {
    return `
      <div class="blocco">
        <h4>Struttura Post foto</h4>
        <p><strong>Tipo di scatto:</strong> ${esc(s.scatto)}</p>
        <p>${esc(s.notaScatto)}</p>
        <p><strong>Testo in sovrimpressione:</strong> ${esc(s.testo)}</p>
        <p class="nota-piccola">${esc(s.notaTesto)}</p>
      </div>`;
  }
  return `
    <div class="blocco">
      <h4>Struttura Storia · ${s.schermate.length} schermate</h4>
      <ol>
        ${s.schermate.map((sc) => `<li><strong>${sc.n}.</strong> ${esc(sc.testo)}</li>`).join("")}
      </ol>
      <p class="nota-piccola">${esc(s.notaTesto)}</p>
    </div>`;
}

function htmlIdea(idea, numero) {
  const id = esc(idea.id);
  return `
  <article class="idea" data-id="${id}">
    <div class="idea-intestazione">
      <button type="button" class="idea-testa" aria-expanded="false" aria-controls="corpo-${id}" data-azione="apri" data-id="${id}">
        <span class="idea-numero">${numero}</span>
        <span class="idea-titoli">
          <span class="idea-titolo">${esc(idea.titolo)}</span>
          <span class="idea-meta">
            <span class="etichetta etichetta-categoria etichetta-cat-${esc(idea.categoria || "generale")}">${esc(idea.categoriaNome || "Generale")}</span>
            <span class="etichetta etichetta-angolo">${esc(idea.angolo.nome)}</span>
            <span class="etichetta">${esc(idea.tipo)}</span>
            <span class="etichetta">${esc(idea.formato)}</span>
            ${etichettaGenerazione(idea)}
          </span>
        </span>
        <svg class="freccia" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="idea-corpo" id="corpo-${id}" hidden>
      <div class="blocco">
        <h4>Angolo narrativo</h4>
        <p><strong>${esc(idea.angolo.nome)}.</strong> ${esc(idea.descrizione)}</p>
      </div>

      <div class="blocco">
        <h4>Obiettivo e segnale</h4>
        <p><strong>${esc(idea.obiettivoMostrato || OBIETTIVI[idea.obiettivo] || "Obiettivo")}</strong></p>
        <p><strong>${esc(idea.segnale.nome)}:</strong> ${esc(idea.segnale.spiega)}</p>
        ${idea.segnale.secondario ? `<p><strong>Secondario:</strong> ${esc(idea.segnale.secondario)}.</p>` : ""}
      </div>

      <div class="blocco">
        <h4>Aggancio</h4>
        <p><strong>Primi 3 secondi:</strong> ${esc(idea.aggancio.primi3)}</p>
        <p><strong>Testo sul primo fotogramma:</strong> ${esc(idea.aggancio.fotogramma)}</p>
        <p class="nota-piccola">Il testo serve da aggancio, ma il contenuto non deve essere fatto soprattutto di testo.</p>
      </div>

      ${htmlStruttura(idea)}

      <div class="blocco">
        <h4>Perché qualcuno lo invierebbe a un amico</h4>
        <p>${esc(idea.motivoInvio)}</p>
      </div>

      <div class="blocco">
        <h4>Didascalia pronta</h4>
        <div class="didascalia">${esc(idea.didascalia)}</div>
      </div>

      <div class="blocco">
        <h4>Hashtag (${idea.hashtag.length}, massimo 5)</h4>
        <div class="tag-riga">${idea.hashtag.map((h) => `<span class="tag">${esc(h)}</span>`).join("")}</div>
      </div>

      <div class="blocco">
        <h4>Invito all'azione</h4>
        <p>${esc(idea.cta)}</p>
      </div>

      <div class="blocco">
        <h4>Invibilità</h4>
        <p>${stelle(idea.punteggio)} — ${esc(idea.punteggioPerche)}</p>
        <p class="nota-piccola">Specificità: ${Number(idea.specificita || 0)}/5 — quante volte compaiono prodotti, problemi, miti o momenti del tuo settore.</p>
      </div>

      ${idea.trialReel && idea.trialReel.si ? `<div class="nota-trial"><strong>Trial Reel.</strong> ${esc(idea.trialReel.nota)}</div>` : ""}
      ${idea.problemiRisolti && idea.problemiRisolti.length ? `<div class="avviso-regola"><span aria-hidden="true">✓</span><span>Controllo regole: ${esc(idea.problemiRisolti.join(" "))}</span></div>` : ""}

      <div class="azioni-idea">
        <button type="button" class="bottone-piccolo" data-azione="copia" data-id="${id}">Copia idea</button>
        <button type="button" class="bottone-piccolo" data-azione="rigenera" data-id="${id}">Rigenera</button>
        <button type="button" class="bottone-piccolo" data-azione="spontanea" data-id="${id}">Più spontanea</button>
        <button type="button" class="bottone-piccolo" data-azione="breve" data-id="${id}">Più breve</button>
        <button type="button" class="bottone-piccolo" data-azione="formato" data-id="${id}">Cambia formato</button>
        <button type="button" class="bottone-piccolo" data-azione="salva" data-id="${id}">Salva nei preferiti</button>
      </div>
    </div>
    ${idea.avviso ? `<p class="avviso-categoria avviso-${esc(idea.categoria || "generale")}">${esc(idea.avviso)}</p>` : ""}
  </article>`;
}

function renderIdee() {
  const contenitore = $("#risultati");
  const visibili = idee.filter((i) => filtro === "tutti" || i.tipo === filtro);
  $("#filtri").hidden = idee.length === 0;
  $("#azioni-risultati").hidden = idee.length === 0;
  $("#stato-vuoto").hidden = idee.length > 0;

  if (!idee.length) {
    contenitore.innerHTML = "";
    return;
  }
  if (!visibili.length) {
    contenitore.innerHTML = `<p class="stato-vuoto">Nessuna idea di tipo ${esc(filtro)}. Prova un altro filtro.</p>`;
    return;
  }
  contenitore.innerHTML = visibili.map((idea, i) => htmlIdea(idea, i + 1)).join("");
  $$(".idea", contenitore).forEach((el, i) => { el.style.animationDelay = `${i * 70}ms`; });
  const primo = $(".idea-testa", contenitore);
  if (primo) apriIdea(primo);
}

function apriIdea(pulsante) {
  const id = pulsante.dataset.id;
  const corpo = document.getElementById("corpo-" + id);
  const aperto = pulsante.getAttribute("aria-expanded") === "true";
  pulsante.setAttribute("aria-expanded", String(!aperto));
  if (corpo) corpo.hidden = aperto;
}

/* ---------------- testo per copia ed esportazione ---------------- */

function ideaInTesto(idea, numero) {
  const righe = [];
  righe.push(`${numero ? "IDEA " + numero : "IDEA"} — ${idea.titolo}`);
  righe.push(`Angolo narrativo: ${idea.angolo.nome}`);
  righe.push(`Tipo: ${idea.tipo} · Formato: ${idea.formato} · Generato: ${idea.generatoCon === "ai" ? "con AI" : "in locale"}`);
  righe.push("");
  righe.push("Descrizione: " + idea.descrizione);
  righe.push("Segnale principale: " + idea.segnale.nome + " — " + idea.segnale.spiega);
  if (idea.segnale.secondario) righe.push("Segnale secondario: " + idea.segnale.secondario);
  righe.push("");
  righe.push("Aggancio (primi 3 secondi): " + idea.aggancio.primi3);
  righe.push("Testo sul primo fotogramma: " + idea.aggancio.fotogramma);
  righe.push("");
  if (idea.struttura.tipo === "Reel") {
    righe.push(`Struttura Reel (${idea.struttura.durata}):`);
    idea.struttura.scene.forEach((s) => righe.push(`- ${s.tempo}: ${s.scena}`));
    righe.push("Sottotitoli: " + idea.struttura.sottotitoli);
    righe.push("Audio: " + idea.struttura.audio);
  } else if (idea.struttura.tipo === "Carosello") {
    righe.push(`Struttura Carosello (${idea.struttura.slide.length} slide):`);
    idea.struttura.slide.forEach((s) => righe.push(`${s.numero}. ${s.titolo} — ${s.nota}`));
    righe.push("Musica: " + idea.struttura.musica);
  } else if (idea.struttura.tipo === "Post foto") {
    righe.push("Struttura Post foto:");
    righe.push("- Scatto: " + idea.struttura.scatto + " — " + idea.struttura.notaScatto);
    righe.push("- Testo in sovrimpressione: " + idea.struttura.testo);
  } else {
    righe.push("Struttura Storia:");
    idea.struttura.schermate.forEach((s) => righe.push(`${s.n}. ${s.testo}`));
  }
  righe.push("");
  righe.push("Perché inviarlo: " + idea.motivoInvio);
  righe.push("");
  righe.push("Didascalia:");
  righe.push(idea.didascalia);
  righe.push("");
  righe.push("Hashtag: " + idea.hashtag.join(" "));
  righe.push("Invito all'azione: " + idea.cta);
  righe.push(`Inviabilità: ${idea.punteggio}/5 — ${idea.punteggioPerche}`);
  if (idea.trialReel && idea.trialReel.si) righe.push("Trial Reel: " + idea.trialReel.nota);
  return righe.join("\n");
}

async function copiaTesto(testo) {
  try {
    await navigator.clipboard.writeText(testo);
    return true;
  } catch (e) {
    try {
      const area = document.createElement("textarea");
      area.value = testo;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (errore) {
      return false;
    }
  }
}

/* ---------------- preferiti ---------------- */

function ideaSenzaChiave(idea) {
  return JSON.parse(JSON.stringify(idea));
}

function salvaPreferito(idea) {
  if (preferiti.some((p) => p.titolo === idea.titolo)) {
    mostraAvviso("Questa idea è già nei preferiti.");
    return;
  }
  preferiti.push({ ...ideaSenzaChiave(idea), salvataIl: new Date().toISOString() });
  salva(CHIAVI.pref, preferiti);
  if (!localStorage.getItem(CHIAVI.promemoria)) salva(CHIAVI.promemoria, Date.now());
  aggiornaConteggioPreferiti();
  renderPreferiti();
  mostraAvviso("Idea salvata nei preferiti.");
}

function rimuoviPreferito(titolo) {
  preferiti = preferiti.filter((p) => p.titolo !== titolo);
  salva(CHIAVI.pref, preferiti);
  aggiornaConteggioPreferiti();
  renderPreferiti();
  mostraAvviso("Idea rimossa dai preferiti.");
}

function aggiornaConteggioPreferiti() {
  const badge = $("#conteggio-preferiti");
  badge.textContent = String(preferiti.length);
  badge.hidden = preferiti.length === 0;
}

function renderPreferiti() {
  const contenitore = $("#lista-preferiti");
  const stato = $("#stato-preferiti");
  if (!preferiti.length) {
    contenitore.innerHTML = "";
    stato.hidden = false;
    return;
  }
  stato.hidden = true;
  contenitore.innerHTML = preferiti.map((idea, i) => {
    const html = htmlIdea(idea, i + 1);
    return html.replace("Salva nei preferiti", "Rimuovi dai preferiti").replace('data-azione="salva"', 'data-azione="rimuovi"');
  }).join("");
}

function scarica(nomeFile, contenuto, tipoMime) {
  const blob = new Blob([contenuto], { type: tipoMime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nomeFile;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* ---------------- avvisi ---------------- */

let timerAvviso = null;
function mostraAvviso(testo, durata = 3200) {
  const avviso = $("#avviso");
  avviso.textContent = testo;
  avviso.hidden = false;
  clearTimeout(timerAvviso);
  timerAvviso = setTimeout(() => { avviso.hidden = true; }, durata);
}

/* ---------------- generazione con caricamento ---------------- */

let inCorso = false;
async function avviaGenerazione(quante = 5, svuota = true) {
  if (inCorso) return;
  const input = inputDaModulo();
  if (!input.settore || !input.pubblico || !input.obiettivo) {
    mostraAvviso("Compila settore, pubblico e obiettivo.");
    return;
  }
  inCorso = true;
  const bottone = $("#genera-idee");
  bottone.disabled = true;
  bottone.classList.add("pulsa");
  $("#stato-caricamento").hidden = false;
  const usaAI = AI_ATTIVA && modo === "ai" && aiDisponibile();
  $("#testo-caricamento").textContent = usaAI
    ? "Sto generando 5 idee con l'AI… (massimo 30 secondi)"
    : "Sto generando 5 idee…";
  $("#risultati").setAttribute("aria-busy", "true");

  ultimoContesto = null;
  let nuove = null;
  if (usaAI) {
    try {
      nuove = await generaConAI(input, quante);
      nuove.forEach(ricorda);
    } catch (errore) {
      nuove = null;
      mostraAvviso(motivoNonDisponibile(errore), 4200);
    }
  }

  if (!nuove) {
    await assicuraPacchetti();
    await new Promise((r) => setTimeout(r, 350));
    nuove = generaLocali(input, quante);
  }
  idee = svuota ? nuove : idee.concat(nuove).slice(-5);
  if (idee.some((i) => i.generatoCon === "ai")) $("#avviso").hidden = true;
  filtro = "tutti";
  $$("#filtri .chip").forEach((c) => c.classList.toggle("chip-attivo", c.dataset.filtro === "tutti"));

  inCorso = false;
  bottone.classList.remove("pulsa");
  bottone.disabled = false;
  $("#stato-caricamento").hidden = true;
  $("#risultati").removeAttribute("aria-busy");
  renderIdee();

  const nota = $("#riconoscimento");
  if (ultimoContesto) {
    const s = ultimoContesto.settore;
    const p = ultimoContesto.pubblico;
    nota.hidden = false;
    nota.textContent =
      `Pacchetto: ${s.pacchetto.nome}${s.generico ? " (settore non in elenco: uso lo schema generico)" : ""}` +
      ` · Pubblico: ${p.pacchetto.nome}${p.generico ? " (generico)" : ""}` +
      ` · Categoria: ${ultimoContesto.cat.nome}` +
      (ultimoContesto.categoria === "lusso" ? " (stile predefinito Curato, con una versione Spontaneo)" : "") +
      (ultimoContesto.momento ? ` · Periodo: ${ultimoContesto.momento.testo}` : "") +
      (ultimoNumeroCandidati ? ` · Candidati valutati: ${ultimoNumeroCandidati}` : "") +
      (ultimeIdeeSottoTre ? " · Poche idee con specificità 3/5: ho usato le migliori disponibili" : "");
    mostraPropostaPacchetto(input, s.generico);
  } else {
    nota.hidden = true;
  }
  renderChecklist();

  if (window.matchMedia("(max-width: 979px)").matches) {
    $("#titolo-risultati").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

async function eseguiVariante(indice, tipo) {
  const idea = idee[indice];
  if (!idea) return;
  const input = inputDaModulo();
  const usaAI = AI_ATTIVA && modo === "ai" && aiDisponibile();

  if (usaAI) {
    const istruzioni = {
      rigenera: "Sostituisci questa idea con una nuova idea sullo stesso formato, con un angolo diverso da tutti gli altri.",
      spontanea: "Riscrivi questa idea con stile spontaneo: girato col telefono, vero, imperfetto, senza patina.",
      breve: "Riscrivi questa idea in versione breve: descrizione più corta, Reel da 12-15 secondi, carosello da 5 slide.",
      formato: "Riscrivi questa idea nel formato " + FORMATI[(FORMATI.indexOf(idea.formato) + 1) % FORMATI.length] + "."
    };
    const extra = `${istruzioni[tipo]}\nIdea attuale: ${JSON.stringify({
      titolo: idea.titolo,
      angolo: idea.angolo.nome,
      formato: idea.formato,
      descrizione: idea.descrizione,
      aggancio_3s: idea.aggancio.primi3,
      didascalia: idea.didascalia
    })}`;
    try {
      const nuove = await generaConAI(input, 1, extra, idee.map((i) => i.titolo));
      if (nuove[0]) {
        nuove[0].id = idea.id;
        idee[indice] = nuove[0];
        renderIdee();
        mostraAvviso("Idea aggiornata con l'AI.");
        return;
      }
    } catch (errore) {
      mostraAvviso(motivoNonDisponibile(errore), 4200);
    }
  }

  if (tipo === "rigenera") {
    rigeneraUna(idea.id);
  } else {
    idee[indice] = variante(idea, tipo);
  }
  renderIdee();
  mostraAvviso(tipo === "rigenera" ? "Idea sostituita." : "Idea aggiornata.");
}

async function provaConnessione() {
  if (!AI_ATTIVA) {
    mostraAvviso(ETICHETTA_AI + ": la connessione si potrà provare quando l'AI sarà attiva.", 4200);
    return;
  }
  if (!chiaveCorrente()) {
    mostraAvviso("Inserisci una chiave prima di provare la connessione.");
    return;
  }
  const bottone = $("#prova-connessione");
  const testoOriginale = bottone.textContent;
  bottone.disabled = true;
  bottone.textContent = "Provo…";
  try {
    const risposta = await chiamaAI('Rispondi solo con questo JSON: {"ok":true}', { schema: false });
    if (!risposta) throw new Error("Risposta vuota");
    mostraAvviso("Connessione riuscita: la chiave funziona.", 4200);
  } catch (errore) {
    mostraAvviso(motivoNonDisponibile(errore), 5000);
  } finally {
    bottone.disabled = false;
    bottone.textContent = testoOriginale;
  }
}

/* ---------------- checklist ---------------- */

function renderChecklist() {
  const spunte = leggi(CHIAVI.check, {});
  const voci = CHECKLIST.map((voce) => `
    <li>
      <label>
        <input type="checkbox" data-check="${esc(voce.id)}" ${spunte[voce.id] ? "checked" : ""}>
        <span>${esc(voce.testo)}</span>
      </label>
    </li>`);
  const sanitario = ultimoContesto && ultimoContesto.categoria === "sanitario";
  if (sanitario) {
    voci.push(`
    <li class="voce-sanitaria" id="voce-avviso-sanitario">
      <label>
        <input type="checkbox" data-check="avviso-sanitario" ${spunte["avviso-sanitario"] ? "checked" : ""}>
        <span>Avviso sanitario verificato: ho controllato che il contenuto rispetti le regole del mio Ordine professionale</span>
      </label>
    </li>`);
  }
  $("#checklist").innerHTML = voci.join("");
  aggiornaRiepilogoCheck();
}

function aggiornaRiepilogoCheck() {
  const totale = $$("#checklist input").length;
  const fatte = $$("#checklist input:checked").length;
  $("#check-riepilogo").textContent = `${fatte} di ${totale} cose controllate.`;
}

/* ---------------- fonti ---------------- */

async function caricaFonti() {
  try {
    const risposta = await fetch("regole-instagram.json", { cache: "no-cache" });
    if (!risposta.ok) throw new Error("Regole non trovate");
    regole = await risposta.json();
    $("#data-aggiornamento").textContent = regole.aggiornato_al || "—";
    const elenco = $("#fonti-elenco");
    const blocco = (r) => `
      <article class="regola">
        <div class="regola-tipo">
          <span class="etichetta ${r.tipo === "ufficiale" ? "tipo-ufficiale" : "tipo-mosseri"}">${esc(primaMaiuscola(r.tipo))}</span>
        </div>
        <p>${esc(r.testo)}</p>
        <a href="${esc(r.fonte)}" target="_blank" rel="noopener noreferrer">${esc(r.fonte)}</a>
      </article>`;
    let html = (regole.regole || []).map(blocco).join("");
    if (regole.regole_categoria && regole.regole_categoria.length) {
      const bloccoCategoria = (r) => `
        <article class="regola regola-categoria">
          <div class="regola-tipo">
            <span class="etichetta etichetta-cat-${esc(r.categoria)}">${esc(primaMaiuscola(r.categoria))}</span>
            <span class="etichetta tipo-mosseri">${esc(primaMaiuscola(r.tipo))}</span>
          </div>
          <h3>${esc(r.titolo)}</h3>
          <p>${esc(r.regola)}</p>
          <a href="${esc(r.fonte)}" target="_blank" rel="noopener noreferrer">${esc(r.fonte_nome || r.fonte)}</a>
        </article>`;
      html += `<h2 class="sezione-fonti">Regole per categoria</h2>` + regole.regole_categoria.map(bloccoCategoria).join("");
    }
    if (regole.regole_dell_app && regole.regole_dell_app.length) {
      html += `<h2 class="sezione-fonti">Regole di questa app</h2>` + regole.regole_dell_app.map(blocco).join("");
    }
    elenco.innerHTML = html;
  } catch (e) {
    $("#fonti-elenco").innerHTML = `<p class="stato-vuoto">Non riesco a leggere <code>regole-instagram.json</code>. Apri l'app una volta con internet, poi funziona anche offline.</p>`;
  }
}

/* ---------------- metriche ---------------- */

function renderMetriche() {
  $("#metriche").innerHTML = METRICHE.map((m) => `
    <article class="metrica">
      <h3>${esc(m.nome)}</h3>
      <span class="formula">${esc(m.formula)}</span>
      <p>${esc(m.spiega)}</p>
    </article>`).join("");
}

/* ---------------- navigazione ---------------- */

function mostraVista(nome) {
  $$('.vista').forEach((v) => { v.hidden = v.id !== "vista-" + nome; });
  $$('.tabs [role="tab"]').forEach((t) => t.setAttribute("aria-selected", String(t.dataset.vista === nome)));
  const vista = document.getElementById("vista-" + nome);
  if (vista) vista.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

/* ---------------- promemoria esportazione ---------------- */

function controllaPromemoria() {
  if (!preferiti.length) return;
  const ora = Date.now();
  const SETTE_GIORNI = 7 * 24 * 60 * 60 * 1000;
  const ultimo = Number(localStorage.getItem(CHIAVI.promemoria)) || 0;
  if (!ultimo) {
    salva(CHIAVI.promemoria, ora);
    return;
  }
  if (ora - ultimo >= SETTE_GIORNI) {
    mostraAvviso("Esporta i preferiti per non perderli.", 7000);
    salva(CHIAVI.promemoria, ora);
  }
}

/* ---------------- modalità AI (facoltativa) ---------------- */

let chiavi = leggi(CHIAVI.chiave, {});
let fornitoreScelto = leggi(CHIAVI.fornitore, "gemini");
let modelliScelti = leggi("ideeig_modelli_v1", {});

const SCHEMA_IDEE = {
  type: "OBJECT",
  properties: {
    idee: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          titolo: { type: "STRING" },
          angolo: { type: "STRING" },
          descrizione: { type: "STRING" },
          segnale: { type: "STRING" },
          perche_segnale: { type: "STRING" },
          aggancio_3s: { type: "STRING" },
          testo_primo_fotogramma: { type: "STRING" },
          formato: { type: "STRING", enum: FORMATI },
          struttura: {
            type: "OBJECT",
            properties: {
              durata: { type: "STRING" },
              scene: { type: "ARRAY", items: { type: "OBJECT", properties: { tempo: { type: "STRING" }, scena: { type: "STRING" } }, required: ["tempo", "scena"] } },
              sottotitoli: { type: "STRING" },
              audio: { type: "STRING" },
              slide: { type: "ARRAY", items: { type: "OBJECT", properties: { numero: { type: "INTEGER" }, titolo: { type: "STRING" }, nota: { type: "STRING" } }, required: ["numero", "titolo", "nota"] } },
              musica: { type: "STRING" },
              scatto: { type: "STRING" },
              testo_sovrimpressione: { type: "STRING" },
              schermate: { type: "ARRAY", items: { type: "OBJECT", properties: { n: { type: "INTEGER" }, testo: { type: "STRING" } }, required: ["n", "testo"] } }
            }
          },
          motivo_invio: { type: "STRING" },
          didascalia: { type: "STRING" },
          hashtag: { type: "ARRAY", items: { type: "STRING" } },
          cta: { type: "STRING" },
          punteggio_inviabilita: { type: "INTEGER" },
          perche_punteggio: { type: "STRING" },
          tipo_contenuto: { type: "STRING", enum: TIPI }
        },
        required: ["titolo", "angolo", "descrizione", "segnale", "perche_segnale", "aggancio_3s", "testo_primo_fotogramma", "formato", "struttura", "motivo_invio", "didascalia", "hashtag", "cta", "punteggio_inviabilita", "perche_punteggio", "tipo_contenuto"]
      }
    }
  },
  required: ["idee"]
};

const FORNITORI = {
  gemini: {
    nome: "Google Gemini",
    modello: "gemini-3.8-flash",
    aiuto: "Predefinito: gemini-3.8-flash, modello stabile disponibile a dicembre 2026. Puoi cambiarlo qui sopra.",
    url: (modello) => `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modello)}:generateContent`,
    corpo: (prompt, conSchema) => ({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: conSchema
        ? { temperature: 0.9, maxOutputTokens: 8192, responseMimeType: "application/json", responseSchema: SCHEMA_IDEE }
        : { temperature: 0.2, maxOutputTokens: 40 }
    }),
    intestazioni: (chiave) => ({ "Content-Type": "application/json", "x-goog-api-key": chiave }),
    leggi: (dati) => (dati.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("")
  },
  anthropic: {
    nome: "Anthropic (Claude)",
    modello: "claude-sonnet-4-5",
    aiuto: "Il browser consente la chiamata solo con l'intestazione anthropic-dangerous-direct-browser-access, che l'app aggiunge da sola.",
    url: () => "https://api.anthropic.com/v1/messages",
    corpo: (prompt, conSchema) => ({
      model: modelliScelti.anthropic || "claude-sonnet-4-5",
      max_tokens: 8000,
      messages: [{ role: "user", content: prompt + (conSchema ? "" : " Rispondi solo con JSON.") }]
    }),
    intestazioni: (chiave) => ({
      "Content-Type": "application/json",
      "x-api-key": chiave,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true"
    }),
    leggi: (dati) => (dati.content || []).map((b) => b.text || "").join("")
  },
  openrouter: {
    nome: "OpenRouter",
    modello: "google/gemini-3.8-flash",
    aiuto: "OpenRouter non garantisce le chiamate dal browser. Se non risponde, l'app passa da sola alla modalità locale.",
    url: () => "https://openrouter.ai/api/v1/chat/completions",
    corpo: (prompt, conSchema) => ({
      model: modelliScelti.openrouter || "google/gemini-3.8-flash",
      messages: [{ role: "user", content: prompt }],
      response_format: conSchema ? { type: "json_object" } : undefined
    }),
    intestazioni: (chiave) => ({ "Content-Type": "application/json", Authorization: "Bearer " + chiave, "X-Title": "Idee Instagram" }),
    leggi: (dati) => (dati.choices?.[0]?.message?.content || "")
  }
};

function modelloPer(fornitore) {
  return modelliScelti[fornitore] || FORNITORI[fornitore].modello;
}
function chiaveCorrente() {
  return (chiavi[fornitoreScelto] || "").trim();
}
function aiDisponibile() {
  return chiaveCorrente().length > 0;
}

async function chiamaAI(prompt, opzioni = {}) {
  const fornitore = FORNITORI[fornitoreScelto];
  const chiave = chiaveCorrente();
  if (!chiave) throw new Error("Nessuna chiave");
  const controllo = new AbortController();
  const timer = setTimeout(() => controllo.abort(), 30000);
  try {
    const risposta = await fetch(fornitore.url(modelloPer(fornitoreScelto)), {
      method: "POST",
      headers: fornitore.intestazioni(chiave),
      body: JSON.stringify(fornitore.corpo(prompt, opzioni.schema !== false)),
      signal: controllo.signal
    });
    if (!risposta.ok) {
      let dettaglio = "";
      try { dettaglio = (await risposta.text()).slice(0, 400); } catch (e) {}
      throw new Error("HTTP " + risposta.status + " " + dettaglio);
    }
    const dati = await risposta.json();
    const testo = fornitore.leggi(dati);
    if (!testo) throw new Error("Risposta vuota");
    return testo;
  } finally {
    clearTimeout(timer);
  }
}

function elencoRegoleTesto() {
  if (!regole) return "- Usa solo contenuti originali. Al massimo 5 hashtag mirati. Nessuna promessa di viralità.";
  const righe = (regole.regole || []).map((r) => `- ${r.testo}`);
  (regole.regole_dell_app || []).forEach((r) => righe.push(`- ${r.testo}`));
  return righe.join("\n");
}

function costruisciPrompt(input, quante, extra, esclusi) {
  const formatoRichiesto = input.formato === "Scegli tu" ? "Scegli tu (varia i formati tra le idee)" : input.formato;
  const esclusioni = Array.from(new Set([...(esclusi || []), ...storicoIdee.map((s) => s.t)]));
  return `Sei un consulente editoriale per Instagram. Genera ${quante} ${quante === 1 ? "idea" : "idee"} di contenuto in italiano, seguendo le regole qui sotto.

REGOLE DI INSTAGRAM (dicembre 2026):
${elencoRegoleTesto()}

DATI DELL'UTENTE:
Settore o nicchia: ${input.settore}
Pubblico: ${input.pubblico}
Obiettivo: ${OBIETTIVI[input.obiettivo]}
Formato: ${formatoRichiesto}
Tipo di contenuto: ${(input.tipi || []).join(", ") || "Educativo"}
Tono: ${input.tono}
Stile di produzione: ${input.stile}
Prodotto o servizio: ${input.prodotto || "non indicato"}
Parole chiave: ${input.parole || "non indicate"}
Da evitare: ${input.evitare || "niente di particolare"}

OBIETTIVI PER IDEA:
- Ogni idea deve avere un angolo narrativo diverso dalle altre.
- Ogni idea deve contenere un elemento che solo l'autore può fare (esperienza, volto, voce, dati propri, dietro le quinte).
- Niente promesse di viralità o risultati garantiti. Niente acquisto di like, follower o commenti. Niente tecniche ingannevoli.
- Massimo 5 hashtag, mirati e descrittivi, mai generici come #reels.
- Il primo fotogramma ha un testo breve, ma il contenuto non deve essere fatto soprattutto di testo.
- Per i Reel: sottotitoli sempre attivi, audio indicato, scene in ordine con i tempi.
- Per i Caroselli: da 5 a 10 slide, la slide 2 funziona anche da sola, consiglia la musica.
- Per i Post foto: tipo di scatto e testo in sovrimpressione.
- Per le Storie: sequenza di schermate con un adesivo interattivo.
- La didascalia dice l'argomento nelle prime righe e chiude con un invito coerente con l'obiettivo.
- Il punteggio di inviabilità va da 1 a 5, con una riga di motivazione.
${esclusioni.length ? `\nIDEE GIÀ MOSTRATE, NON RIPETERLE (né titolo né angolo):\n- ${esclusioni.join("\n- ")}\n` : ""}${extra ? `\nISTRUZIONE AGGIUNTIVA:\n${extra}\n` : ""}
Rispondi SOLO con un oggetto JSON valido, in italiano, senza testo fuori dal JSON, in questa forma:
{"idee":[{"titolo":"...","angolo":"...","descrizione":"2-3 frasi","segnale":"...","perche_segnale":"...","aggancio_3s":"...","testo_primo_fotogramma":"...","formato":"Reel|Carosello|Post foto|Storia","struttura":{"durata":"...","scene":[{"tempo":"0-3 s","scena":"..."}],"sottotitoli":"...","audio":"...","slide":[{"numero":1,"titolo":"...","nota":"..."}],"musica":"...","scatto":"...","testo_sovrimpressione":"...","schermate":[{"n":1,"testo":"..."}]},"motivo_invio":"...","didascalia":"...","hashtag":["#esempio"],"cta":"...","punteggio_inviabilita":4,"perche_punteggio":"...","tipo_contenuto":"Educativo|Promozionale|Personale|Intrattenimento"}]}
In ogni oggetto struttura compila solo i campi del formato scelto.`;
}

function estraiJSON(testo) {
  let pulito = String(testo).trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  const inizio = pulito.indexOf("{");
  const fine = pulito.lastIndexOf("}");
  if (inizio < 0 || fine < inizio) throw new Error("Nessun JSON nella risposta");
  return JSON.parse(pulito.slice(inizio, fine + 1));
}

function contestoAI(input) {
  return {
    settore: input.settore,
    pubblico: input.pubblico,
    prodotto: input.prodotto ? `«${input.prodotto}»` : "il tuo servizio",
    problema: "il problema che senti piu spesso",
    dubbio: "il dubbio che torna sempre",
    dietro: "il lavoro che di solito non mostri",
    momento: "questo periodo dell'anno"
  };
}

function normalizzaIdeaAI(grezzo, input) {
  if (!grezzo || typeof grezzo !== "object") return null;
  if (!grezzo.titolo || !grezzo.angolo || !grezzo.didascalia) return null;

  const formato = FORMATI.includes(grezzo.formato) ? grezzo.formato : (input.formato !== "Scegli tu" ? input.formato : "Reel");
  const s = grezzo.struttura || {};
  let struttura;
  if (formato === "Reel") {
    const scene = Array.isArray(s.scene) ? s.scene.map((sc) => ({ tempo: String(sc.tempo || ""), scena: String(sc.scena || "") })).filter((sc) => sc.scena) : [];
    struttura = {
      tipo: "Reel",
      scene: scene.length ? scene : SCENE_REEL.map((x) => ({ tempo: x.tempo, scena: sostituisci(x.scena, contestoAI(input)) })),
      durata: s.durata || "18-25 secondi",
      sottotitoli: s.sottotitoli || "Sottotitoli sempre attivi: una parte importante dei video si guarda senza audio.",
      audio: s.audio || "Audio originale con la tua voce.",
      notaTesto: "Il testo sul primo fotogramma aggancia, ma il Reel non deve essere fatto soprattutto di testo."
    };
  } else if (formato === "Carosello") {
    const slide = Array.isArray(s.slide) ? s.slide.map((x, i) => ({ numero: Number(x.numero) || i + 1, titolo: String(x.titolo || ""), nota: String(x.nota || "") })).filter((x) => x.titolo) : [];
    struttura = {
      tipo: "Carosello",
      slide: slide.length ? slide.slice(0, 20) : SLIDE_CAROSELLO.map((x, i) => ({ numero: i + 1, titolo: x.titolo, nota: sostituisci(x.nota, contestoAI(input)) })),
      musica: s.musica || "Aggiungi musica dal catalogo Instagram: così il carosello è idoneo anche alla scheda Reels.",
      notaSlide2: "La slide 2 deve funzionare anche da sola.",
      notaTesto: "Massimo 20 elementi. Testo breve su ogni slide."
    };
  } else if (formato === "Post foto") {
    struttura = {
      tipo: "Post foto",
      scatto: s.scatto || "Dettaglio macro",
      notaScatto: s.nota_scatto || s.notaScatto || "Luce naturale, sfondo semplice, scatto fatto da te.",
      testo: s.testo_sovrimpressione || grezzo.testo_primo_fotogramma || "",
      notaTesto: "Foto scattata da te, senza filigrane e senza bordi aggiunti."
    };
  } else {
    const schermate = Array.isArray(s.schermate) ? s.schermate.map((x, i) => ({ n: Number(x.n) || i + 1, testo: String(x.testo || "") })).filter((x) => x.testo) : [];
    struttura = {
      tipo: "Storia",
      schermate: schermate.length ? schermate : SCHERMATE_STORIA.map((x) => ({ n: x.n, testo: sostituisci(x.testo, contestoAI(input)) })),
      notaTesto: "Aggiungi una storia in evidenza: le storie durano 24 ore, l'evidenza resta."
    };
  }

  const hashtag = (Array.isArray(grezzo.hashtag) ? grezzo.hashtag : []).map((h) => String(h).trim()).filter(Boolean);
  const punteggio = Math.min(5, Math.max(1, Number(grezzo.punteggio_inviabilita) || 3));
  const segnale = SEGNALI[input.obiettivo];

  const idea = {
    id: "idea-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    titolo: String(grezzo.titolo),
    angolo: { id: "ai", nome: String(grezzo.angolo), descrizione: String(grezzo.descrizione || "") },
    formato,
    tipo: TIPI.includes(grezzo.tipo_contenuto) ? grezzo.tipo_contenuto : (input.tipi[0] || "Educativo"),
    obiettivo: input.obiettivo,
    descrizione: String(grezzo.descrizione || ""),
    segnale: {
      nome: String(grezzo.segnale || segnale.nome),
      spiega: String(grezzo.perche_segnale || segnale.spiega),
      secondario: formato === "Reel" ? "Tempo di visione medio" : ""
    },
    aggancio: {
      primi3: String(grezzo.aggancio_3s || ""),
      fotogramma: String(grezzo.testo_primo_fotogramma || "")
    },
    struttura,
    motivoInvio: String(grezzo.motivo_invio || ""),
    didascalia: String(grezzo.didascalia),
    hashtag,
    cta: String(grezzo.cta || ""),
    punteggio,
    punteggioPerche: String(grezzo.perche_punteggio || ""),
    trialReel: input.obiettivo === "scoprire" && formato === "Reel"
      ? { si: true, nota: "Pubblicato prima come Trial Reel: viene mostrato prima a chi non ti segue. Disponibile per account pubblici con almeno 1.000 follower." }
      : { si: false, nota: "" },
    stile: input.stile,
    generatoCon: "ai",
    problemiRisolti: []
  };

  return controllaRegole(idea, input, creaContesto(input));
}

async function generaConAI(input, quante, extra = "", esclusi = []) {
  let ultimoErrore = new Error("Risposta non valida");
  for (let tentativo = 0; tentativo < 2; tentativo++) {
    const testo = await chiamaAI(costruisciPrompt(input, quante, extra, esclusi));
    try {
      const dati = estraiJSON(testo);
      const elenco = Array.isArray(dati) ? dati : dati.idee;
      if (!Array.isArray(elenco) || !elenco.length) throw new Error("Nessuna idea");
      const normalizzate = elenco.map((g) => normalizzaIdeaAI(g, input)).filter(Boolean);
      if (normalizzate.length < quante) throw new Error("Idee incomplete");
      return normalizzate.slice(0, quante);
    } catch (errore) {
      ultimoErrore = errore;
    }
  }
  throw ultimoErrore;
}

function motivoNonDisponibile(errore) {
  const testo = String((errore && errore.message) || "");
  if (!navigator.onLine) return "Sei offline: ho usato la modalità locale.";
  if (/abort/i.test(testo)) return "L'AI ha impiegato più di 30 secondi: ho usato la modalità locale.";
  if (/HTTP 429/.test(testo)) return "Troppe richieste al fornitore: ho usato la modalità locale.";
  if (/HTTP 5\d\d/.test(testo)) return "Il fornitore AI ha un problema temporaneo: ho usato la modalità locale.";
  if (/HTTP 40[013]|API_KEY_INVALID|API key not valid|chiave/i.test(testo)) return "La chiave non è valida: ho usato la modalità locale.";
  if (/Failed to fetch|NetworkError|Load failed|CORS/i.test(testo)) return "Nessuna connessione o AI non raggiungibile: ho usato la modalità locale.";
  return "L'AI non ha risposto come previsto: ho usato la modalità locale.";
}

/* ---------------- comandi della scheda Impostazioni ---------------- */

function aggiornaStatoChiave() {
  const stato = $("#stato-chiave");
  const chiave = chiaveCorrente();
  if (!chiave) {
    stato.textContent = "Nessuna chiave salvata. La modalità locale funziona lo stesso.";
  } else {
    stato.textContent = `Chiave salvata solo su questo dispositivo (${chiave.length} caratteri). Non viene mai esportata.`;
  }
}

function aggiornaPulsanteModo() {
  const disponibile = AI_ATTIVA && aiDisponibile();
  $("#modo-ai").disabled = !disponibile;
  if (!disponibile && modo === "ai") {
    modo = "locale";
    salva(CHIAVI.modo, modo);
  }
  $("#modo-locale").setAttribute("aria-pressed", String(modo !== "ai"));
  $("#modo-ai").setAttribute("aria-pressed", String(modo === "ai"));
  $("#modo-ai").title = !AI_ATTIVA
    ? ETICHETTA_AI
    : disponibile
      ? "Usa l'AI per generare le idee"
      : "Aggiungi una chiave in Impostazioni";
}

/* La modalità AI resta visibile ma spenta finché AI_ATTIVA è false in ai-config.js. */
function aggiornaInterruttoreAI() {
  const nota = $("#nota-ai");
  if (nota) {
    nota.textContent = ETICHETTA_AI;
    nota.hidden = AI_ATTIVA;
  }
  const avviso = $("#avviso-ai");
  if (avviso) avviso.hidden = AI_ATTIVA;
  if (!AI_ATTIVA) {
    modo = "locale";
    salva(CHIAVI.modo, modo);
  }
  ["#fornitore", "#modello", "#chiave", "#mostra-chiave", "#prova-connessione", "#cancella-chiave"].forEach((sel) => {
    const campo = $(sel);
    if (campo) campo.disabled = !AI_ATTIVA;
  });
}

function renderImpostazioni() {
  $("#fornitore").value = fornitoreScelto;
  $("#modello").value = modelloPer(fornitoreScelto);
  $("#aiuto-modello").textContent = FORNITORI[fornitoreScelto].aiuto;
  $("#chiave").value = chiavi[fornitoreScelto] || "";
  aggiornaStatoChiave();
}

/* ---------------- settori e pubblici creati a mano ---------------- */

function idDaNome(nome) {
  return normalizzaTesto(nome).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "mio-settore";
}

function righeInElenco(valore) {
  return String(valore || "").split("\n").map((r) => r.trim()).filter(Boolean);
}

function pacchettoEsistente(id) {
  const tutti = (pacchetti.settori && pacchetti.settori.settori) || [];
  return tutti.find((s) => s.id === id) || null;
}

function compilaModuloPacchetto(pacchetto) {
  const base = pacchetto || {};
  $("#pac-nome").value = base.nome || "";
  $("#pac-categoria").value = base.categoria || "generale";
  $("#pac-sinonimi").value = (base.sinonimi || []).join(", ");
  $("#pac-parole").value = (base.parole_chiave || []).join(", ");
  $("#pac-problemi").value = (base.problemi || []).join("\n");
  $("#pac-dubbi").value = (base.dubbi || []).join("\n");
  $("#pac-momenti").value = (base.momenti || []).map((m) => m.testo || m).join("\n");
  $("#pac-dietro").value = (base.dietro || []).join("\n");
  $("#pac-prodotti").value = (base.prodotti || []).join("\n");
  $("#pac-prima-dopo").value = (base.prima_dopo || []).map((c) => `${c.prima || ""} | ${c.dopo || ""}`).join("\n");
  $("#pac-percorso").value = (base.percorso || []).join("\n");
  $("#pac-regole").value = base.regole || "";
  aggiornaCampiPercorso();
}

function aggiornaCampiPercorso() {
  const sanitario = $("#pac-categoria").value === "sanitario";
  const bloccoPercorso = $("#campo-percorso");
  const bloccoPrimaDopo = $("#campo-prima-dopo");
  if (bloccoPercorso) bloccoPercorso.hidden = !sanitario;
  if (bloccoPrimaDopo) bloccoPrimaDopo.hidden = sanitario;
}

function pacchettoDaModulo() {
  const nome = $("#pac-nome").value.trim();
  if (!nome) return null;
  const categoria = $("#pac-categoria").value;
  const problemi = righeInElenco($("#pac-problemi").value);
  const dubbi = righeInElenco($("#pac-dubbi").value);
  const dietro = righeInElenco($("#pac-dietro").value);
  const prodotti = righeInElenco($("#pac-prodotti").value);
  if (!problemi.length || !prodotti.length) return { errore: "Scrivi almeno un problema e almeno un prodotto, una voce per riga." };

  const momenti = righeInElenco($("#pac-momenti").value).map((testo) => ({ mesi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], testo }));
  const coppie = righeInElenco($("#pac-prima-dopo")).map((riga) => {
    const [prima, dopo] = riga.split("|").map((x) => (x || "").trim());
    return { prima: prima || "", dopo: dopo || "" };
  }).filter((c) => c.prima && c.dopo);

  const completa = (elenco, difetto) => (elenco.length >= 3 ? elenco : elenco.concat(difetto).slice(0, 5));

  return {
    pacchetto: {
      id: idDaNome(nome),
      nome,
      categoria,
      sinonimi: String($("#pac-sinonimi").value || "").split(",").map((x) => x.trim()).filter(Boolean),
      parole_chiave: String($("#pac-parole").value || "").split(",").map((x) => x.trim()).filter(Boolean),
      problemi: completa(problemi, FALLBACK_SETTORE.problemi),
      dubbi: completa(dubbi.length ? dubbi : FALLBACK_SETTORE.dubbi, FALLBACK_SETTORE.dubbi),
      momenti: momenti.length ? momenti : FALLBACK_SETTORE.momenti,
      dietro: completa(dietro.length ? dietro : FALLBACK_SETTORE.dietro, FALLBACK_SETTORE.dietro),
      prodotti: completa(prodotti, FALLBACK_SETTORE.prodotti),
      prima_dopo: categoria === "sanitario" ? [] : (coppie.length ? coppie : FALLBACK_SETTORE.prima_dopo),
      percorso: categoria === "sanitario" ? righeInElenco($("#pac-percorso").value) : [],
      regole: $("#pac-regole").value.trim(),
      mio: true
    }
  };
}

function salvaPacchettoModulo() {
  const esito = pacchettoDaModulo();
  if (!esito) { mostraAvviso("Dai un nome al settore prima di salvare."); return; }
  if (esito.errore) { mostraAvviso(esito.errore, 4600); return; }
  const nuovo = esito.pacchetto;
  if (pacchettoEsistente(nuovo.id) && !pacchettoEsistente(nuovo.id).mio) nuovo.id = nuovo.id + "-mio";
  const indice = pacchettiCustom.findIndex((p) => p.id === nuovo.id);
  if (indice >= 0) pacchettiCustom[indice] = nuovo;
  else pacchettiCustom.push(nuovo);
  salva(CHIAVI.pacchetti, pacchettiCustom);
  caricamentoPacchetti = null;
  assicuraPacchetti().then(() => renderPacchettiCustom());
  renderPacchettiCustom();
  mostraAvviso(`Pacchetto «${nuovo.nome}» salvato: funziona subito, anche offline.`, 4200);
}

function renderPacchettiCustom() {
  const contenitore = $("#pac-lista");
  if (!contenitore) return;
  if (!pacchettiCustom.length) {
    contenitore.innerHTML = `<p class="stato-vuoto">Non hai ancora creato pacchetti. Compila il modulo qui sopra.</p>`;
    return;
  }
  contenitore.innerHTML = pacchettiCustom.map((p) => `
    <div class="pac-riga">
      <div>
        <strong>${esc(p.nome)}</strong>
        <span class="etichetta etichetta-cat-${esc(p.categoria || "generale")}">${esc(primaMaiuscola(p.categoria || "generale"))}</span>
      </div>
      <div class="riga-bottoni">
        <button type="button" class="bottone-piccolo" data-pac="modifica" data-id="${esc(p.id)}">Modifica</button>
        <button type="button" class="bottone-piccolo" data-pac="elimina" data-id="${esc(p.id)}">Elimina</button>
      </div>
    </div>`).join("");
}

function partiDaSettoreSimile() {
  const id = $("#pac-simile-scelta").value;
  const base = pacchettoEsistente(id);
  if (!base) { mostraAvviso("Scegli prima un settore."); return; }
  compilaModuloPacchetto(base);
  $("#pac-nome").value = base.nome === "Settore generico" ? "" : `${base.nome}`;
  $("#pac-nome").focus();
  mostraAvviso("Pacchetto copiato nel modulo: cambia il nome e i contenuti.", 4200);
}

function esportaPacchetti() {
  if (!pacchettiCustom.length) { mostraAvviso("Non hai pacchetti da esportare."); return; }
  const dati = { app: "Idee Instagram", esportatoIl: new Date().toISOString(), settori: pacchettiCustom };
  scarica("pacchetti-settori.json", JSON.stringify(dati, null, 2), "application/json");
  mostraAvviso("Esportazione dei pacchetti pronta.");
}

async function importaPacchetti(file) {
  try {
    const dati = JSON.parse(await file.text());
    const elenco = Array.isArray(dati) ? dati : dati.settori;
    if (!Array.isArray(elenco)) throw new Error("Formato non valido");
    let aggiunti = 0;
    elenco.forEach((p) => {
      if (!p || !p.nome || !p.categoria) return;
      const id = p.id || idDaNome(p.nome);
      const indice = pacchettiCustom.findIndex((x) => x.id === id);
      const pacchetto = { ...p, id, mio: true };
      if (indice >= 0) pacchettiCustom[indice] = pacchetto;
      else pacchettiCustom.push(pacchetto);
      aggiunti += 1;
    });
    salva(CHIAVI.pacchetti, pacchettiCustom);
    caricamentoPacchetti = null;
    await assicuraPacchetti();
    renderPacchettiCustom();
    mostraAvviso(aggiunti === 1 ? "1 pacchetto importato." : `${aggiunti} pacchetti importati.`);
  } catch (e) {
    mostraAvviso("Il file non è un backup valido dei pacchetti.");
  }
}

function gestisciPacchetto(azione, id) {
  const pacchetto = pacchettiCustom.find((p) => p.id === id);
  if (!pacchetto) return;
  if (azione === "modifica") {
    compilaModuloPacchetto(pacchetto);
    $("#pac-nome").focus();
    return;
  }
  pacchettiCustom = pacchettiCustom.filter((p) => p.id !== id);
  salva(CHIAVI.pacchetti, pacchettiCustom);
  caricamentoPacchetti = null;
  assicuraPacchetti();
  renderPacchettiCustom();
  mostraAvviso("Pacchetto eliminato.");
}

function mostraPropostaPacchetto(input, generico) {
  const blocco = $("#proposta-pacchetto");
  if (!blocco) return;
  blocco.hidden = !generico;
  if (generico) $("#proposta-nome").textContent = input.settore;
}

function apriModuloPacchetto(nome) {
  mostraVista("impostazioni");
  const settore = $("#blocco-settori");
  if (settore && settore.scrollIntoView) settore.scrollIntoView({ behavior: "smooth", block: "start" });
  compilaModuloPacchetto({ nome });
  $("#pac-nome").focus();
}

/* ---------------- aggiornamenti ---------------- */

const FILE_DA_CONTROLLARE = ["regole-instagram.json", "settori.json", "pubblici.json", "app.js", "styles.css", "index.html"];

async function improntaFile(testo) {
  let h = 2166136261;
  for (let i = 0; i < testo.length; i++) {
    h ^= testo.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36) + "-" + testo.length;
}

async function controllaAggiornamenti() {
  if (!navigator.onLine) return;
  const salvate = leggi(CHIAVI.impronte, null);
  const nuove = {};
  for (const file of FILE_DA_CONTROLLARE) {
    try {
      const risposta = await fetch(`${file}?rete=1&v=${Date.now()}`, { cache: "no-store" });
      if (!risposta.ok) continue;
      nuove[file] = await improntaFile(await risposta.text());
    } catch (e) {
      /* offline: resta la copia salvata */
    }
  }
  if (!Object.keys(nuove).length) return;
  if (!salvate) { salva(CHIAVI.impronte, nuove); return; }
  const cambiato = Object.keys(nuove).some((f) => salvate[f] && salvate[f] !== nuove[f]);
  if (cambiato) {
    const banner = $("#banner-aggiornamento");
    if (banner) banner.hidden = false;
  } else {
    salva(CHIAVI.impronte, nuove);
  }
}

async function applicaAggiornamento() {
  try {
    if (window.caches) {
      const nomi = await caches.keys();
      await Promise.all(nomi.map((n) => caches.delete(n)));
    }
    if ("serviceWorker" in navigator) {
      const registrazioni = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrazioni.map((r) => r.unregister()));
    }
  } catch (e) {
    /* niente da fare: ricarico comunque */
  }
  salva(CHIAVI.impronte, {});
  location.reload();
}

/* ---------------- avvio ---------------- */

function aggiornaPulsanteGenera() {
  const input = inputDaModulo();
  const manca = !(input.settore && input.pubblico && input.obiettivo);
  ["#genera-idee", "#genera-idee-desktop"].forEach((sel) => {
    const pulsante = $(sel);
    if (pulsante) pulsante.disabled = manca;
  });
}

function ripristinaModulo() {
  const salvati = leggi(CHIAVI.form, null);
  if (!salvati) return;
  if (salvati.settore) $("#settore").value = salvati.settore;
  if (salvati.pubblico) $("#pubblico").value = salvati.pubblico;
  if (salvati.obiettivo) $("#obiettivo").value = salvati.obiettivo;
  if (salvati.prodotto) $("#prodotto").value = salvati.prodotto;
  if (salvati.parole) $("#parole").value = salvati.parole;
  if (salvati.evitare) $("#evitare").value = salvati.evitare;
  if (salvati.formato) {
    const radio = $(`input[name="formato"][value="${salvati.formato}"]`);
    if (radio) radio.checked = true;
  }
  if (salvati.tono) {
    const radio = $(`input[name="tono"][value="${salvati.tono}"]`);
    if (radio) radio.checked = true;
  }
  if (salvati.stile) {
    const radio = $(`input[name="stile"][value="${salvati.stile}"]`);
    if (radio) radio.checked = true;
  }
  if (Array.isArray(salvati.tipi) && salvati.tipi.length) {
    $$('input[name="tipo"]').forEach((c) => { c.checked = salvati.tipi.includes(c.value); });
  }
  if (salvati.facoltativiAperti) $(".facoltativi").open = true;
}

function collegaEventi() {
  const form = $("#form-idee");

  const salvaModulo = () => {
    const input = inputDaModulo();
    salva(CHIAVI.form, { ...input, facoltativiAperti: $(".facoltativi").open });
    aggiornaPulsanteGenera();
  };
  form.addEventListener("input", salvaModulo);
  form.addEventListener("change", salvaModulo);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    avviaGenerazione();
  });

  /* I settori di lusso partono in stile «Curato»; puoi cambiarlo quando vuoi. */
  $("#settore").addEventListener("change", () => {
    const testo = $("#settore").value.trim();
    if (!testo) return;
    assicuraPacchetti().then(() => {
      const settore = analizzaSettore(testo);
      if (rilevaCategoria(testo, settore.pacchetto) !== "lusso") return;
      const radio = $('input[name="stile"][value="Curato"]');
      if (radio && !radio.checked) {
        radio.checked = true;
        form.dispatchEvent(new Event("input", { bubbles: true }));
        mostraAvviso("Settore di lusso: stile impostato su Curato. Puoi cambiarlo quando vuoi.", 4200);
      }
    });
  });

  $("#genera-idee").addEventListener("click", () => avviaGenerazione());
  if ($("#genera-idee-desktop")) $("#genera-idee-desktop").addEventListener("click", () => avviaGenerazione());
  $("#genera-di-nuovo").addEventListener("click", () => avviaGenerazione(5, true));
  $("#copia-tutte").addEventListener("click", async () => {
    const testo = idee.map((idea, i) => ideaInTesto(idea, i + 1)).join("\n\n" + "—".repeat(40) + "\n\n");
    const ok = await copiaTesto(testo);
    mostraAvviso(ok ? "5 idee copiate. Incollale dove vuoi." : "Non riesco a copiare. Seleziona il testo a mano.");
  });

  $$("#filtri .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      filtro = chip.dataset.filtro;
      $$("#filtri .chip").forEach((c) => c.classList.toggle("chip-attivo", c === chip));
      renderIdee();
    });
  });

  document.addEventListener("click", async (e) => {
    const pulsante = e.target.closest("[data-azione]");
    if (!pulsante) return;
    const id = pulsante.dataset.id;
    const azione = pulsante.dataset.azione;
    const inPreferiti = !!pulsante.closest("#lista-preferiti");

    if (azione === "apri") {
      apriIdea(pulsante);
      return;
    }
    if (azione === "rimuovi") {
      const idea = preferiti.find((p) => p.id === id);
      if (idea) rimuoviPreferito(idea.titolo);
      return;
    }

    const idea = inPreferiti
      ? preferiti.find((p) => p.id === id)
      : idee.find((i) => i.id === id);
    if (!idea && azione !== "rimuovi") return;

    if (azione === "copia") {
      const ok = await copiaTesto(ideaInTesto(idea));
      mostraAvviso(ok ? "Idea copiata." : "Non riesco a copiare. Seleziona il testo a mano.");
    } else if (azione === "salva") {
      salvaPreferito(idea);
    } else if (!inPreferiti && ["rigenera", "spontanea", "breve", "formato"].includes(azione)) {
      const indice = idee.findIndex((i) => i.id === id);
      if (indice >= 0) await eseguiVariante(indice, azione);
    }
  });

  $("#esporta-txt").addEventListener("click", () => {
    if (!preferiti.length) { mostraAvviso("Non ci sono preferiti da esportare."); return; }
    const testo = preferiti.map((idea, i) => ideaInTesto(idea, i + 1)).join("\n\n" + "—".repeat(40) + "\n\n");
    scarica("preferiti-instagram.txt", testo, "text/plain;charset=utf-8");
    salva(CHIAVI.export, Date.now());
    salva(CHIAVI.promemoria, Date.now());
    mostraAvviso("Esportazione pronta.");
  });

  $("#esporta-json").addEventListener("click", () => {
    if (!preferiti.length) { mostraAvviso("Non ci sono preferiti da esportare."); return; }
    const dati = {
      app: "Idee Instagram",
      esportatoIl: new Date().toISOString(),
      preferiti: preferiti.map(ideaSenzaChiave)
    };
    scarica("preferiti-instagram.json", JSON.stringify(dati, null, 2), "application/json");
    salva(CHIAVI.export, Date.now());
    salva(CHIAVI.promemoria, Date.now());
    mostraAvviso("Esportazione pronta.");
  });

  $("#importa-json").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const testo = await file.text();
      const dati = JSON.parse(testo);
      const elenco = Array.isArray(dati) ? dati : dati.preferiti;
      if (!Array.isArray(elenco)) throw new Error("Formato non valido");
      const validi = elenco.filter((i) => i && i.titolo && i.angolo && i.didascalia);
      if (!validi.length) throw new Error("Nessuna idea valida");
      let aggiunte = 0;
      validi.forEach((idea) => {
        if (!preferiti.some((p) => p.titolo === idea.titolo)) {
          preferiti.push({ ...idea, salvataIl: idea.salvataIl || new Date().toISOString() });
          aggiunte++;
        }
      });
      salva(CHIAVI.pref, preferiti);
      aggiornaConteggioPreferiti();
      renderPreferiti();
      mostraAvviso(aggiunte === 1 ? "1 idea importata." : `${aggiunte} idee importate.`);
    } catch (errore) {
      mostraAvviso("Il file non è un backup valido dei preferiti.");
    } finally {
      e.target.value = "";
    }
  });

  $("#checklist").addEventListener("change", () => {
    const spunte = {};
    $$("#checklist input").forEach((c) => { spunte[c.dataset.check] = c.checked; });
    salva(CHIAVI.check, spunte);
    aggiornaRiepilogoCheck();
  });

  $$('.tabs [role="tab"]').forEach((tab) => {
    tab.addEventListener("click", () => mostraVista(tab.dataset.vista));
  });

  $("#modo-ai").addEventListener("click", () => {
    if (!AI_ATTIVA) {
      mostraAvviso(ETICHETTA_AI + ": per ora l'app genera le idee in locale.", 4200);
      return;
    }
    if (!aiDisponibile()) {
      mostraAvviso("Aggiungi una chiave API in Impostazioni per usare la modalità AI.");
      return;
    }
    modo = "ai";
    salva(CHIAVI.modo, modo);
    aggiornaPulsanteModo();
    mostraAvviso("Modalità AI attiva: la chiave resta su questo dispositivo.");
  });
  $("#modo-locale").addEventListener("click", () => {
    modo = "locale";
    salva(CHIAVI.modo, modo);
    aggiornaPulsanteModo();
  });

  // Impostazioni AI
  $("#fornitore").addEventListener("change", (e) => {
    fornitoreScelto = e.target.value;
    salva(CHIAVI.fornitore, fornitoreScelto);
    renderImpostazioni();
    aggiornaPulsanteModo();
  });
  $("#modello").addEventListener("input", (e) => {
    modelliScelti[fornitoreScelto] = e.target.value.trim();
    salva("ideeig_modelli_v1", modelliScelti);
  });
  $("#chiave").addEventListener("input", (e) => {
    chiavi[fornitoreScelto] = e.target.value.trim();
    salva(CHIAVI.chiave, chiavi);
    aggiornaStatoChiave();
    aggiornaPulsanteModo();
  });
  $("#mostra-chiave").addEventListener("click", (e) => {
    const campo = $("#chiave");
    const nascosta = campo.type === "password";
    campo.type = nascosta ? "text" : "password";
    e.currentTarget.textContent = nascosta ? "Nascondi" : "Mostra";
    e.currentTarget.setAttribute("aria-pressed", String(nascosta));
  });
  $("#cancella-chiave").addEventListener("click", () => {
    delete chiavi[fornitoreScelto];
    salva(CHIAVI.chiave, chiavi);
    $("#chiave").value = "";
    aggiornaStatoChiave();
    aggiornaPulsanteModo();
    mostraAvviso("Chiave cancellata da questo dispositivo.");
  });
  $("#prova-connessione").addEventListener("click", provaConnessione);

  // Settori e pubblici creati a mano
  const categoriaPac = $("#pac-categoria");
  if (categoriaPac) categoriaPac.addEventListener("change", aggiornaCampiPercorso);
  if ($("#pac-salva")) $("#pac-salva").addEventListener("click", salvaPacchettoModulo);
  if ($("#pac-simile")) $("#pac-simile").addEventListener("click", partiDaSettoreSimile);
  if ($("#pac-nuovo")) $("#pac-nuovo").addEventListener("click", () => compilaModuloPacchetto({}));
  if ($("#pac-esporta")) $("#pac-esporta").addEventListener("click", esportaPacchetti);
  if ($("#pac-importa")) $("#pac-importa").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) importaPacchetti(file);
    e.target.value = "";
  });
  if ($("#pac-lista")) $("#pac-lista").addEventListener("click", (e) => {
    const pulsante = e.target.closest("[data-pac]");
    if (pulsante) gestisciPacchetto(pulsante.dataset.pac, pulsante.dataset.id);
  });
  if ($("#crea-pacchetto-ai")) $("#crea-pacchetto-ai").addEventListener("click", () => {
    mostraAvviso(ETICHETTA_AI + ": per ora i pacchetti si creano a mano.", 4200);
  });
  if ($("#proposta-crea")) $("#proposta-crea").addEventListener("click", () => {
    apriModuloPacchetto($("#proposta-nome").textContent || "");
  });
  if ($("#ricarica-aggiornamento")) $("#ricarica-aggiornamento").addEventListener("click", applicaAggiornamento);
  window.addEventListener("online", controllaAggiornamenti);
}

function avvia() {
  assicuraPacchetti();
  ripristinaModulo();
  aggiornaPulsanteGenera();
  collegaEventi();
  renderChecklist();
  renderMetriche();
  caricaFonti();
  aggiornaConteggioPreferiti();
  renderPreferiti();
  renderImpostazioni();
  aggiornaInterruttoreAI();
  aggiornaPulsanteModo();
  controllaPromemoria();

  assicuraPacchetti().then(() => {
    renderPacchettiCustom();
    riempiSceltaSimile();
  });
  renderPacchettiCustom();
  setTimeout(controllaAggiornamenti, 1500);

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }
}

function riempiSceltaSimile() {
  const scelta = $("#pac-simile-scelta");
  if (!scelta) return;
  const tutti = (pacchetti.settori && pacchetti.settori.settori) || [];
  scelta.innerHTML = tutti
    .filter((s) => s.id !== "generico")
    .map((s) => `<option value="${esc(s.id)}">${esc(s.nome)}</option>`)
    .join("");
}

avvia();
