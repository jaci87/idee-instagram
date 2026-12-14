/* Idee Instagram — banche della modalità locale.
   Regola di scrittura: le frasi sono complete e concordate.
   I segnaposto entrano solo in posizioni sicure (dopo i due punti, tra virgolette, dopo «per»). */

export const ANGOLI = [
  { id: "errore-comune", nome: "Errore comune", fonte: "problema", desc: "Parti da un errore che si vede spesso e mostra la versione corretta nello stesso punto della scena." },
  { id: "dietro-le-quinte", nome: "Dietro le quinte", fonte: "dietro", desc: "Mostra il lavoro com'è, senza patina: mani, spazio di lavoro, tentativi." },
  { id: "prima-dopo", nome: "Prima e dopo", fonte: "primaDopo", desc: "Metti a confronto lo stato iniziale e quello finale, con lo stesso punto di vista." },
  { id: "mito-da-sfatare", nome: "Mito da sfatare", fonte: "dubbio", desc: "Prendi una frase che tutti ripetono e smontala con un fatto del tuo lavoro." },
  { id: "controcorrente", nome: "Opinione controcorrente", fonte: "nessuno", desc: "Dì quello che nel tuo settore pochi dicono, e spiega cosa ci perdi tu." },
  { id: "caso-reale", nome: "Caso reale", fonte: "problema", desc: "Racconta una situazione vera, con una data e un dettaglio che puoi mostrare." },
  { id: "lista", nome: "Lista", fonte: "prodotto", desc: "Metti in fila pochi elementi concreti, ognuno con un perché." },
  { id: "tutorial", nome: "Tutorial", fonte: "nessuno", desc: "Insegna un gesto preciso, passo per passo, così chi guarda può rifarlo." },
  { id: "domanda-pubblico", nome: "Domanda al pubblico", fonte: "pubblico", desc: "Apri una domanda vera e raccogli risposte utili al tuo lavoro." },
  { id: "giornata-tipo", nome: "Giornata tipo", fonte: "dietro", desc: "Mostra come si svolge una giornata reale, con orari veri." },
  { id: "lezione-errore", nome: "Lezione da un errore", fonte: "problema", desc: "Racconta un errore tuo e cosa hai cambiato dopo." },
  { id: "confronto", nome: "Confronto tra due modi", fonte: "primaDopo", desc: "Metti due approcci uno accanto all'altro e lascia vedere la differenza." },
  { id: "numeri-propri", nome: "Numeri propri", fonte: "prodotto", desc: "Usa dati che hai in casa: tempi, quantità, prezzi, risultati del tuo lavoro." },
  { id: "processo-passi", nome: "Processo in passi", fonte: "nessuno", desc: "Svela il metodo completo, dall'inizio alla consegna." },
  { id: "cosa-nessuno-dice", nome: "Cosa nessuno dice", fonte: "dietro", desc: "Rivela la parte del mestiere che di solito resta fuori dai post." },
  { id: "storia-cliente", nome: "Storia di un cliente", fonte: "problema", desc: "Racconta una richiesta difficile e come l'hai risolta, senza dati personali." },
  { id: "tempi-attese", nome: "Tempi e attese", fonte: "nessuno", desc: "Spiega quanto tempo serve davvero e perché l'attesa ha un senso." },
  { id: "strumenti-mestiere", nome: "Strumenti del mestiere", fonte: "dietro", desc: "Mostra gli oggetti che usi e a cosa serve ognuno." },
  { id: "scelta-difficile", nome: "Scelta difficile", fonte: "nessuno", desc: "Racconta una decisione presa e il motivo, anche se ti costa qualcosa." },
  { id: "cosa-ho-smittizzato", nome: "Cosa ho smesso di fare", fonte: "nessuno", desc: "Elenca ciò che hai tolto dal tuo lavoro e perché hai guadagnato." },
  { id: "verita-scomoda", nome: "Verità scomoda", fonte: "nessuno", desc: "Dì una cosa vera che il pubblico preferirebbe non sentire." },
  { id: "piccolo-test", nome: "Piccolo test", fonte: "nessuno", desc: "Prova qualcosa e mostra il risultato, anche se non è perfetto." },
  { id: "risposta-commento", nome: "Risposta a un commento", fonte: "dubbio", desc: "Parti da una domanda ricevuta e rispondi in modo completo." },
  { id: "analogia", nome: "Analogia inattesa", fonte: "nessuno", desc: "Spiega il tuo lavoro paragonandolo a qualcosa di familiare." },
  { id: "checklist", nome: "Checklist veloce", fonte: "nessuno", desc: "Dai una lista da controllare prima di comprare, ordinare o iniziare." },
  { id: "dettaglio-invisibile", nome: "Dettaglio invisibile", fonte: "dietro", desc: "Ingrandisci un dettaglio che i clienti non notano mai." },
  { id: "sfida-breve", nome: "Sfida breve", fonte: "nessuno", desc: "Proponi una prova di pochi giorni e mostra come la fai tu." },
  { id: "dietro-il-prezzo", nome: "Dietro il prezzo", fonte: "prodotto", desc: "Spiega cosa c'è dentro un prezzo, voce per voce." },
  { id: "chi-non-fa-per-me", nome: "Chi non fa per me", fonte: "pubblico", desc: "Dì con chi lavori bene e con chi no, con rispetto." },
  { id: "evoluzione", nome: "Evoluzione nel tempo", fonte: "primaDopo", desc: "Mostra come è cambiato il tuo lavoro o un tuo prodotto in anni." },
  { id: "domanda-frequente", nome: "Domanda frequente", fonte: "dubbio", desc: "Rispondi alla domanda che ricevi ogni settimana, in modo chiaro." },
  { id: "ricetta-metodo", nome: "La ricetta del metodo", fonte: "nessuno", desc: "Riduci il tuo metodo a passaggi e tempi, come una ricetta." },
  { id: "ricetta-fallimento", nome: "Come si sbaglia", fonte: "problema", desc: "Spiega l'errore tipico e il modo esatto per non ripeterlo." },
  { id: "prevenzione", nome: "Prevenzione", fonte: "problema", desc: "Insegna a riconoscere un problema prima che arrivi." },
  { id: "ospite", nome: "Ospite o collega", fonte: "nessuno", desc: "Porta dentro un'altra voce del tuo settore, con una domanda secca." },
  { id: "stagionalita", nome: "Cosa cambia ora", fonte: "momento", desc: "Spiega cosa cambia nel tuo lavoro in questo periodo dell'anno." },
  { id: "prova-trasparente", nome: "Prova trasparente", fonte: "nessuno", desc: "Apri un numero o un documento e commentalo davanti alla telecamera." }
];

export const TITOLI = {
  "errore-comune": ["L'errore che quasi tutti fanno", "Sbagliato così, giusto così: lo stesso passaggio"],
  "dietro-le-quinte": ["Cosa succede prima che tu veda il risultato", "Il lavoro com'è, senza preparare niente"],
  "prima-dopo": ["Prima e dopo, senza filtri", "Stesso punto, stesso scatto, giorni diversi"],
  "mito-da-sfatare": ["Il mito che va sfatato", "«È così che si fa»: no, non è vero"],
  "controcorrente": ["Quello che quasi nessuno dice", "La mia opinione impopolare"],
  "caso-reale": ["Un caso vero, con numeri e tempi", "Com'è andata davvero questa volta"],
  lista: ["Tre cose che controllo sempre", "La lista che avrei voluto all'inizio"],
  tutorial: ["Come si fa, passo per passo", "Il gesto che cambia il risultato"],
  "domanda-pubblico": ["Una domanda per te", "Mi serve il tuo parere su questo"],
  "giornata-tipo": ["La mia giornata, con gli orari veri", "Dalle 6 alle 20: cosa faccio davvero"],
  "lezione-errore": ["L'errore che mi è costato di più", "Cosa ho imparato sbagliando"],
  confronto: ["Due modi per la stessa cosa", "Dieci minuti o tre ore: la differenza"],
  "numeri-propri": ["I miei numeri, senza arrotondare", "Quanto costa e quanto rende: conti veri"],
  "processo-passi": ["Il mio metodo in quattro passaggi", "Dall'inizio alla consegna: tutto il processo"],
  "cosa-nessuno-dice": ["La parte del mestiere che nessuno mostra", "Quello che non entra nei post"],
  "storia-cliente": ["La richiesta più difficile dell'anno", "Una storia che vale la pena raccontare"],
  "tempi-attese": ["Perché ci vuole tutto questo tempo", "Quanto tempo serve davvero"],
  "strumenti-mestiere": ["Gli strumenti che uso ogni giorno", "Tre oggetti e a cosa servono"],
  "scelta-difficile": ["Ho detto no, ed è stata la scelta giusta", "La decisione che mi è costata"],
  "cosa-ho-smittizzato": ["Quattro cose che ho smesso di fare", "Ho tolto questo e ho guadagnato"],
  "verita-scomoda": ["Una verità scomoda sul mio lavoro", "Forse non vuoi sentirlo, ma è così"],
  "piccolo-test": ["Ho provato, guarda com'è andata", "Il test che faccio quando ho un dubbio"],
  "risposta-commento": ["Mi hanno chiesto questo, rispondo qui", "La risposta completa alla tua domanda"],
  analogia: ["Il mio lavoro è come...", "Te lo spiego con un paragone"],
  checklist: ["La checklist prima di iniziare", "Cinque controlli, zero sorprese"],
  "dettaglio-invisibile": ["Il dettaglio che nessuno nota", "Guardalo da vicino"],
  "sfida-breve": ["Sette giorni, una prova", "Proviamo insieme per una settimana"],
  "dietro-il-prezzo": ["Cosa c'è dentro questo prezzo", "Il conto, voce per voce"],
  "chi-non-fa-per-me": ["Con chi lavoro bene (e con chi no)", "Non siamo fatti per tutti: va bene così"],
  evoluzione: ["Com'è cambiato il mio lavoro", "La stessa cosa, tre anni dopo"],
  "domanda-frequente": ["La domanda che mi fanno ogni settimana", "Me lo chiedono sempre: ecco la risposta"],
  "ricetta-metodo": ["La ricetta del mio metodo", "Ingredienti e dosi del mio lavoro"],
  "ricetta-fallimento": ["Come si sbaglia, passo per passo", "L'errore tipico e come evitarlo"],
  prevenzione: ["Come riconoscerlo prima che succeda", "Un segnale che vale la pena guardare"],
  ospite: ["Ho chiesto a una collega una cosa scomoda", "Due voci, una domanda"],
  stagionalita: ["Cosa cambia in questo periodo", "Stagione nuova, lavoro nuovo"],
  "prova-trasparente": ["Ti apro i miei numeri", "Guarda con me questi dati"]
};

export const DIDASCALIE = {
  "errore-comune": "Per anni ho fatto anch'io questo errore, finché non ho capito che il problema non era l'attrezzatura. Se ci sei passato anche tu, sai quanto cambia dopo.",
  "dietro-le-quinte": "Questa è la parte che di solito non finisce nei post: ore, tentativi, cose rifatte. Mi piace mostrarla perché è lì che si capisce il lavoro.",
  "prima-dopo": "Stesso punto, stessa luce, giorni di distanza. Il prima e il dopo dicono più di mille parole, e non c'è nessun filtro.",
  "mito-da-sfatare": "Me lo sento dire ogni settimana e ogni volta mi viene voglia di rispondere. Oggi lo faccio qui, con un fatto e non con un'opinione.",
  controcorrente: "So che questa opinione non piace a tutti, ma dopo anni di lavoro ci credo davvero. Se non sei d'accordo, scrivimelo: mi interessa.",
  "caso-reale": "Questo è successo davvero, con questi tempi e questi numeri. Racconto com'è andata, senza abbellire niente.",
  lista: "Tre cose che controllo sempre, nell'ordine in cui le controllo. Le prime due le faccio in un minuto, la terza mi ha salvato più di una volta.",
  tutorial: "Il gesto è semplice, ma va fatto nell'ordine giusto. Te lo mostro alla velocità vera, così puoi rifarlo subito.",
  "domanda-pubblico": "Mi serve davvero il tuo parere su questa cosa. Rispondi anche in due parole: leggo tutto.",
  "giornata-tipo": "Sveglia presto, lavoro vero, ordini da consegnare. Questa è la giornata vera, non quella dei video perfetti.",
  "lezione-errore": "Mi è costato tempo e un cliente. Oggi lo racconto perché credo che serva più di un consiglio perfetto.",
  confronto: "Due modi per arrivare allo stesso risultato. Uno è più veloce, l'altro regge meglio: dipende da cosa ti serve.",
  "numeri-propri": "Questi sono i miei numeri, senza arrotondare per farli sembrare migliori. Li apro perché è l'unico modo per capire come funziona.",
  "processo-passi": "Dall'inizio alla consegna non c'è magia: ci sono quattro passaggi e qualche attesa. Ecco il processo completo.",
  "cosa-nessuno-dice": "La parte del mestiere che nessuno mostra è questa. Non è elegante, ma è quella che fa la differenza.",
  "storia-cliente": "Una richiesta difficile, un imprevisto e una soluzione trovata insieme. I dettagli che riconoscerebbero la persona li ho tolti.",
  "tempi-attese": "C'è un motivo se ci vuole tempo, e non è la voglia di far aspettare. Te lo spiego guardando l'orologio.",
  "strumenti-mestiere": "Tre strumenti che uso ogni giorno, dal più economico al più caro. Nessuno dei tre è indispensabile per iniziare.",
  "scelta-difficile": "Ho detto no a un lavoro che mi interessava, e ancora oggi penso fosse la scelta giusta. Ti racconto cosa ci ho guadagnato.",
  "cosa-ho-smittizzato": "Ho tolto quattro cose dal mio lavoro e ho guadagnato tempo, ordine e un po' di pace. Nessuna di queste mi manca.",
  "verita-scomoda": "Non è la cosa più piacevole da dire, ma è vera. Preferisco dirtela ora che fartela scoprire tra sei mesi.",
  "piccolo-test": "Ho provato con quello che avevo, senza comprare niente. Il risultato non è perfetto, ma il test è andato.",
  "risposta-commento": "Me lo avete chiesto in tanti, quindi rispondo qui per tutti. Se resta qualche dubbio, scrivete nei commenti.",
  analogia: "Il mio lavoro funziona un po' come una cosa che fai tu ogni settimana. Quando l'ho capito, tutto è diventato più semplice.",
  checklist: "Cinque controlli da fare prima di iniziare. Bastano pochi secondi e ti risparmiano una brutta sorpresa.",
  "dettaglio-invisibile": "C'è un dettaglio che nessuno nota, eppure è quello che rende diverso tutto il resto. Guardalo da vicino.",
  "sfida-breve": "Sette giorni, una prova semplice. Ti racconto come la faccio io e cosa ho notato giorno dopo giorno.",
  "dietro-il-prezzo": "Dietro questo prezzo ci sono materiali, tempo e qualche prova andata male. Te lo mostro voce per voce.",
  "chi-non-fa-per-me": "Con alcuni lavori mi trovo benissimo, con altri no. Dirlo mi sembra più onesto che accettare tutto e farlo male.",
  evoluzione: "Ho ritrovato una foto di anni fa e ho rifatto lo stesso scatto. Il cambiamento si vede meglio di quanto lo saprei raccontare.",
  "domanda-frequente": "Questa è la domanda che mi fate ogni settimana: oggi la risposta completa, in una frase e poi con il perché.",
  "ricetta-metodo": "Il mio metodo, scritto come una ricetta: ingredienti, dosi e tempi. Nessun segreto, solo ordine.",
  "ricetta-fallimento": "L'errore tipico ha sempre lo stesso punto di partenza. Ti mostro dov'è e come evitarlo la prossima volta.",
  prevenzione: "C'è un segnale piccolo che arriva prima del problema. Se lo riconosci in tempo, ti risparmi il resto.",
  ospite: "Ho fatto una domanda secca a una collega e le ho lasciato tutto lo spazio per rispondere. La risposta mi ha fatto cambiare idea su una cosa.",
  stagionalita: "In questo periodo cambia tutto: tempi, richieste, materia prima. Ti mostro cosa cambia nel mio lavoro in questi giorni.",
  "prova-trasparente": "Apro i miei numeri e li commento davanti a te, anche quelli che non mi fanno bella figura. Si impara più da questi che dai successi."
};

/* Agganci: banche separate per obiettivo. */
export const AGGANCI = {
  scoprire: [
    { a: "Ne sento parlare ogni settimana: «{problema}».", f: "Lo sento ogni settimana" },
    { a: "Nessuno mostra questa parte del lavoro. Guarda.", f: "La parte che nessuno mostra" },
    { a: "Ho contato quanto tempo ci metto davvero. È più di quanto immagini.", f: "Quanto tempo ci vuole davvero" },
    { a: "Se lavori con {pubblico}, questo ti riguarda.", f: "Questo ti riguarda" },
    { a: "Prima di scegliere, controlla queste tre cose.", f: "Tre cose da controllare" },
    { a: "{Prodotto_first}: ecco cosa c'è dentro il prezzo.", f: "Dentro il prezzo" },
    { a: "Il dettaglio che fa la differenza si vede solo da qui.", f: "Guardalo da vicino" },
    { a: "Mi hanno chiesto di farlo in un modo che non condivido. Ho detto no.", f: "Ho detto no" },
    { a: "Questa cosa la faccio ogni giorno e nessuno la nota.", f: "Nessuno la nota" },
    { a: "Ti mostro l'errore che mi è costato di più.", f: "Il mio errore più costoso" },
    { a: "Due modi per lo stesso risultato: uno regge, l'altro no.", f: "Due modi, un risultato" },
    { a: "Prima di iniziare, ascolta questa parte. Nessuno la racconta.", f: "Prima di iniziare" }
  ],
  legame: [
    { a: "Oggi ti mostro la parte di questo lavoro che mi fa impazzire.", f: "La parte che mi fa impazzire" },
    { a: "Non è venuta come volevo. Te la mostro lo stesso.", f: "Non è venuta come volevo" },
    { a: "Ogni volta che sento «{dubbio}», mi viene voglia di rispondere.", f: "Sentito dire" },
    { a: "C'è una cosa che ho smesso di fare e non mi manca.", f: "Ho smesso, sto meglio" },
    { a: "La mia giornata comincia così, molto prima di quanto pensi.", f: "Comincia così" },
    { a: "Una cosa che dico sempre ai clienti, e che vale anche per te.", f: "La dico sempre" },
    { a: "Lo faccio da anni e ancora sbaglio questa parte.", f: "Ancora sbaglio qui" },
    { a: "Voglio raccontarti una richiesta che non dimenticherò.", f: "Non la dimenticherò" },
    { a: "Mi sono dato una regola e da allora lavoro meglio.", f: "La mia regola" },
    { a: "Questo è il mio posto, con il disordine di tutti i giorni.", f: "Il mio posto, com'è" },
    { a: "Se ti riconosci in questa cosa, siamo in due.", f: "Siamo in due" },
    { a: "La parte noiosa del lavoro è questa, e va detta.", f: "La parte noiosa" }
  ],
  conversazioni: [
    { a: "Ho un dubbio e mi serve il tuo parere.", f: "Mi serve il tuo parere" },
    { a: "Due strade possibili. Quale sceglieresti?", f: "Quale sceglieresti?" },
    { a: "Su questo non ho ancora deciso: aiutami tu.", f: "Aiutami a decidere" },
    { a: "«{dubbio}»: per te è vero o falso?", f: "Vero o falso?" },
    { a: "Ti è mai successo? Raccontami com'è andata.", f: "Ti è mai successo?" },
    { a: "Faccio una domanda scomoda, rispondi con sincerità.", f: "Domanda scomoda" },
    { a: "C'è una cosa che i clienti mi chiedono sempre. Tu cosa avresti chiesto?", f: "Cosa avresti chiesto?" },
    { a: "Qual è la cosa che ti frena di più su questo?", f: "Cosa ti frena?" },
    { a: "Meglio così o così? Sono davvero indeciso.", f: "Meglio così o così?" },
    { a: "Sto preparando una cosa per te: dimmi cosa ti serve davvero.", f: "Dimmi cosa ti serve" },
    { a: "Quante volte hai pensato «{problema}»? Scrivimelo.", f: "Scrivimelo" },
    { a: "C'è un dettaglio che non capisco dei clienti. Tu che ne pensi?", f: "Tu che ne pensi?" }
  ],
  vendere: [
    { a: "Questo è quello che faccio, senza giri di parole.", f: "Ecco cosa faccio" },
    { a: "Se stai pensando a {prodotto}, guarda prima questo.", f: "Guarda prima questo" },
    { a: "Il preventivo sembra alto finché non si vede il lavoro.", f: "Il conto, voce per voce" },
    { a: "Mi chiedono quanto costa. Rispondo con i numeri.", f: "Quanto costa, davvero" },
    { a: "La differenza tra fatto e fatto bene si vede qui.", f: "Fatto o fatto bene" },
    { a: "Tre cose che controllo prima di consegnare.", f: "Prima di consegnare" },
    { a: "Se hai questo problema, la soluzione è più semplice di quanto pensi.", f: "Si risolve così" },
    { a: "Questo lavoro mi ha portato un cliente che cercava da mesi.", f: "Lo cercava da mesi" },
    { a: "Non serve tutto: servono le tre cose giuste.", f: "Le tre cose giuste" },
    { a: "Quanto tempo richiede? Te lo mostro con l'orologio.", f: "Con l'orologio alla mano" },
    { a: "Prima di spendere, guarda come lavoro.", f: "Guarda come lavoro" },
    { a: "Se ti serve {prodotto}, ecco come funziona.", f: "Come funziona" }
  ],
  autorevolezza: [
    { a: "Ho rifatto questo passaggio tre volte. La terza era giusta.", f: "Tre tentativi" },
    { a: "Il metodo che uso è questo, in quattro passaggi.", f: "Quattro passaggi" },
    { a: "Questa cosa non la insegno a nessuno. Oggi la mostro.", f: "La mostro oggi" },
    { a: "«{dubbio}»: ecco cosa dicono i fatti.", f: "Cosa dicono i fatti" },
    { a: "Apro i miei numeri e li commento con te.", f: "I miei numeri" },
    { a: "La domanda che mi fanno ogni settimana, con la risposta completa.", f: "La domanda di tutti" },
    { a: "Quello che conta non è il risultato, è il controllo che faccio prima.", f: "Il controllo prima" },
    { a: "Ho sbagliato e ho cambiato metodo. Ecco cosa è cambiato.", f: "Ho cambiato metodo" },
    { a: "La differenza tra chi lo fa per hobby e chi lo fa di mestiere.", f: "Mestiere o hobby" },
    { a: "{Prodotto_first}: perché lo faccio così e non diversamente.", f: "Perché lo faccio così" },
    { a: "Un dettaglio tecnico che cambia tutto, spiegato semplice.", f: "Il dettaglio tecnico" },
    { a: "Ti spiego come riconoscere un lavoro fatto bene.", f: "Riconoscere un lavoro fatto bene" }
  ]
};

/* Inviti all'azione: banche separate per obiettivo. */
export const CTA = {
  scoprire: [
    "Se questa cosa ti è stata utile, mandala a chi ne ha bisogno.",
    "Salva il post e mandalo a una persona che sta per fare questo passo.",
    "Condividilo con chi ti ha chiesto un consiglio di recente.",
    "Giralo a chi sta scegliendo adesso: gli risparmi una brutta sorpresa.",
    "Se conosci qualcuno nella stessa situazione, mandaglielo.",
    "Salvalo per quando ti servirà, e passalo a chi può servire oggi.",
    "Mandalo a chi dice sempre «non so da dove iniziare».",
    "Condividilo: per qualcuno è la risposta che cercava."
  ],
  legame: [
    "Se ti riconosci, dimmi con un like che non sono l'unico.",
    "Salvalo per la prossima volta e raccontami la tua esperienza nei commenti.",
    "Fammi sapere se anche tu la pensi così: mi interessa davvero.",
    "Scrivimi la tua versione di questa storia: leggo tutto.",
    "Se questa parte del lavoro ti somiglia, resta qui: ne parlo spesso.",
    "Dimmi qual è la tua parte preferita, tra quelle che ho mostrato.",
    "Se ti va, raccontami com'è andata a te la prima volta.",
    "Salvalo: torna utile quando meno te lo aspetti."
  ],
  conversazioni: [
    "Rispondi con la tua esperienza: leggo tutto e rispondo.",
    "Dimmi nei commenti quale delle due sceglieresti e perché.",
    "Scrivi la tua domanda qui sotto: la raccolgo per il prossimo post.",
    "Qual è la tua risposta? Anche una riga basta.",
    "Racconta la tua: la leggo con calma e rispondo a tutti.",
    "Scegli A o B nei commenti e spiegami il motivo.",
    "Scrivimi cosa ti blocca di più: parto da lì.",
    "Dimmi se ti è mai successo e come l'hai risolto."
  ],
  vendere: [
    "Se vuoi la versione completa, scrivimi «INFO» in direct: ti mando i dettagli senza impegno.",
    "Salva il post e scrivimi quando vuoi parlarne: rispondo personalmente.",
    "Se ti serve questo servizio, trovi il link in bio. Domande? Scrivimi.",
    "Scrivimi due righe sulla tua situazione: ti dico se posso aiutarti.",
    "Prenota una call breve dal link in bio, senza impegno.",
    "Scrivimi «PREVENTIVO» e ti mando le voci separate.",
    "Se ti interessa, domanda pure qui: rispondo con i numeri veri.",
    "Contattami quando hai un minuto: capiamo insieme se fa per te."
  ],
  autorevolezza: [
    "Salva il post: è il riferimento da rileggere quando serve.",
    "Se lavori in questo campo, dimmi dove non sei d'accordo.",
    "Condividilo con chi sta studiando questo mestiere.",
    "Tieni questo post da parte: lo userai come checklist.",
    "Se ti serve il metodo completo, salvalo e rileggilo con calma.",
    "Dimmi quale passaggio vuoi che approfondisca la prossima volta.",
    "Condividilo con chi ne parla senza averlo mai fatto.",
    "Salvalo: è la parte che di solito si impara sbagliando."
  ]
};

/* Motivi di invio: banche separate per obiettivo. */
export const MOTIVI = {
  scoprire: [
    "Lo manderebbe a un'amica che sta per fare lo stesso errore, perché le risparmia una spesa.",
    "Lo invierebbe a chi ha appena chiesto un consiglio in chat, come risposta pronta.",
    "Lo manderebbe al gruppo di {pubblico} perché chiude una discussione che fanno spesso.",
    "Lo girerebbe a chi dice «ma tanto è uguale», per mostrare la differenza con un esempio.",
    "Lo invierebbe a chi sta iniziando: è la spiegazione che non trova da nessuna parte.",
    "Lo manderebbe a chi pensa che costi troppo, per fargli vedere cosa c'è dentro.",
    "Lo invierebbe perché riconosce una persona precisa in una delle scene.",
    "Lo girerebbe a chi gli ha chiesto un parere e non sapeva come rispondere."
  ],
  legame: [
    "Lo invierebbe a un'amica che si lamenta sempre di questa cosa: è una risposta in due secondi.",
    "Lo salverebbe per rileggerlo prima di decidere, e intanto lo girerebbe a chi è nella stessa situazione.",
    "Lo manderebbe al partner dicendo «guarda, è quello che ti dicevo».",
    "Lo invierebbe a chi ha vissuto la stessa giornata storta.",
    "Lo condividerebbe in una chat di amici che parlano spesso di questo.",
    "Lo invierebbe a chi lo prende in giro per questa sua fissazione.",
    "Lo girerebbe a chi gli ha detto «prima o poi ci provo».",
    "Lo manderebbe a chi apprezza i dettagli come lui."
  ],
  conversazioni: [
    "Lo invierebbe a chi ha un'opinione opposta, per sentire cosa risponde.",
    "Lo manderebbe in un gruppo dove questa domanda esce ogni settimana.",
    "Lo girerebbe a chi può rispondere meglio di lui.",
    "Lo invierebbe a un'amica indecisa, per decidere insieme.",
    "Lo condividerebbe perché la domanda è più interessante della risposta.",
    "Lo manderebbe a chi ha appena vissuto la stessa situazione.",
    "Lo girerebbe a chi ama discutere di queste cose al bar.",
    "Lo invierebbe a chi gli ha chiesto «tu che faresti?»."
  ],
  vendere: [
    "Lo manderebbe a chi ha appena chiesto un preventivo altrove, per confrontare.",
    "Lo invierebbe a chi dice «non so se vale la pena»: mostra il lavoro, non la promessa.",
    "Lo girerebbe al partner prima di prenotare o comprare.",
    "Lo salverebbe e lo rileggerebbe prima di scrivere in direct.",
    "Lo manderebbe a chi cerca un fornitore e non sa come scegliere.",
    "Lo invierebbe a chi ha avuto una brutta esperienza con qualcun altro.",
    "Lo condividerebbe in un gruppo di lavoro come esempio di metodo.",
    "Lo girerebbe a chi deve decidere entro pochi giorni."
  ],
  autorevolezza: [
    "Lo salverebbe come promemoria e lo invierebbe a chi gli chiede «come si fa?».",
    "Lo condividerebbe in una chat di lavoro come esempio di metodo.",
    "Lo manderebbe a un collega che sta formando una persona nuova.",
    "Lo invierebbe a chi sta studiando questo mestiere e cerca un riferimento.",
    "Lo salverebbe e lo riprenderebbe tra sei mesi, per confrontare i numeri.",
    "Lo girerebbe a chi dice «basta l'esperienza»: qui c'è il metodo.",
    "Lo invierebbe a chi deve spiegare questa cosa a un cliente.",
    "Lo condividerebbe perché è la spiegazione che manca nei corsi."
  ]
};

/* ---------------- categorie: banche separate ---------------- */

/* Titoli-modello per tipo di fonte: contengono sempre un elemento concreto del settore.
   Il segnaposto viene riempito con prodotto, problema, dubbio, dietro le quinte o momento. */
export const TITOLI_PER_FONTE = {
  problema: [
    "{problema}: cosa si può fare",
    "{prodotto} e il problema che sento più spesso",
    "Il problema che sento spesso: {problema}"
  ],
  dubbio: [
    "{dubbio}: è vero o no?",
    "Smontiamo un mito: {dubbio}",
    "{dubbio}, e cosa dicono i fatti"
  ],
  dietro: [
    "Cosa c'è dietro {prodotto}",
    "Il lavoro che non si vede: {dietro}",
    "Da vicino: {dietro}"
  ],
  prodotto: [
    "{prodotto}: cosa c'è dentro",
    "Come nasce {prodotto}",
    "{prodotto}, dall'inizio alla consegna"
  ],
  primaDopo: [
    "{prodotto}: com'era e com'è adesso",
    "{prodotto}, prima e dopo",
    "{prodotto}: cosa cambia davvero"
  ],
  momento: [
    "Adesso: {momento}",
    "{momento}: cosa fare adesso",
    "Questo periodo e {prodotto}"
  ],
  pubblico: [
    "Per {pubblico}: una cosa che quasi nessuno dice",
    "Cosa serve davvero a {pubblico}",
    "{pubblico} e {prodotto}: cosa conta"
  ],
  nessuno: [
    "{prodotto}: la parte che nessuno mostra",
    "Il metodo dietro {prodotto}",
    "{prodotto}: un dettaglio che cambia tutto"
  ]
};

/* Regole per categoria: cosa si può dire, cosa no, quali banche usare. */
export const CATEGORIE = {
  generale: {
    id: "generale",
    nome: "Generale",
    nota: "",
    angoli_vietati: [],
    parole_vietate: /(virale|viralità|garantit[oaie]|successo assicurato|milioni di visualizzazioni)/gi,
    avviso: ""
  },
  alcolici: {
    id: "alcolici",
    nome: "Alcolici",
    nota: "Contenuto per maggiorenni. Nessun invito a bere molto o a guidare.",
    angoli_vietati: [],
    parole_vietate: /(sbronz\w*|ubriac\w*|bevi di più|bevete|alla guida|guidare dopo|senza limiti|fuori misura|tanti drink)/gi,
    avviso: "Contenuto per maggiorenni: niente inviti a bere molto o a guidare dopo aver bevuto."
  },
  lusso: {
    id: "lusso",
    nome: "Lusso",
    nota: "Tono elegante e misurato: niente offerte, sconti o urgenza.",
    angoli_vietati: [],
    parole_vietate: /(sconto|sconti|offerta|offerte|promozione|promozioni|saldi|ultimi pezzi|affrettati|prezzo stracciato|regalo gratis|2x1)/gi,
    avviso: "Tono misurato: niente offerte, sconti o promozioni."
  },
  sanitario: {
    id: "sanitario",
    nome: "Sanitario",
    nota: "Informazione, mai promesse. Niente prima e dopo, niente testimonianze.",
    angoli_vietati: ["prima-dopo", "confronto", "evoluzione", "storia-cliente", "caso-reale", "dietro-il-prezzo"],
    angoli_consigliati: [
      "mito-da-sfatare", "domanda-frequente", "prevenzione", "strumenti-mestiere",
      "processo-passi", "giornata-tipo", "cosa-nessuno-dice", "domanda-pubblico",
      "dettaglio-invisibile", "cosa-ho-smittizzato", "tempi-attese", "verita-scomoda"
    ],
    parole_vietate: /(garantit\w*|miracolos\w*|definitiv\w*|risolutiv\w*|guarigione|guarire|sconto|sconti|offerta|offerte|promozione|saldi|ultimi posti|affrettati|prenota subito|testimonianz\w*|prima e dopo|senza rischi|al 100%)/gi,
    avviso: "Contenuto sanitario: verifica che rispetti le regole del tuo Ordine professionale prima di pubblicarlo."
  }
};

/* Parole che fanno capire che un settore senza pacchetto è sanitario, alcolico o di lusso. */
export const SEGNALI_CATEGORIA = {
  sanitario: [
    "dentist", "odonto", "medic", "dottor", "dottoressa", "psicolog", "psicoterap", "fisioterap",
    "osteopat", "nutrizionist", "dietist", "farmac", "veterinari", "estetica medica", "chirurg",
    "infermier", "logoped", "ortodonz", "ginecolog", "cardiolog", "dermatolog", "oculist", "pediatr",
    "riabilitaz", "patolog", "clinica", "ambulatorio", "salute", "terapia", "pazient", "analisi clinic",
    "poliambulatorio", "radiolog", "ecograf", "oncolog", "neurolog", "ortoped", "urolog", "androlog",
    "podo", "ottica", "apparecchio acustico", "centro medico", "cure", "disturbo"
  ],
  alcolici: ["alcol", "vino", "vini", "birra", "birrificio", "cantina vinicola", "enoteca", "cocktail", "drink", "spirits", "distillat", "liquor", "pub", "discoteca", "night"],
  lusso: ["lusso", "luxury", "gioiell", "alta gioielleria", "orolog", "pelletteria", "alta moda", "profum", "maison", "alta cucina", "stellat", "fine dining"]
};

/* Agganci per categoria: sostituiscono quelli per obiettivo quando la regola lo chiede. */
export const AGGANCI_CATEGORIA = {
  sanitario: [
    { a: "Un dubbio che sento spesso: {dubbio}.", f: "Un dubbio comune" },
    { a: "Molte persone arrivano a questo controllo troppo tardi. Ecco cosa sapere.", f: "Il controllo che si rimanda" },
    { a: "Ti spiego come funziona davvero, senza promettere niente.", f: "Come funziona davvero" },
    { a: "Questo è l'errore più comune: {problema}.", f: "L'errore più comune" },
    { a: "Cosa succede in una visita? Te lo mostro passo per passo.", f: "Dentro una visita" },
    { a: "C'è un segnale piccolo che conviene non ignorare.", f: "Il segnale da non ignorare" },
    { a: "Tutto quello che serve per prepararsi bene a una visita.", f: "Come prepararsi" },
    { a: "Gli strumenti che uso ogni giorno, e a cosa servono.", f: "Gli strumenti del mestiere" }
  ],
  alcolici: [
    { a: "Guarda come nasce questo drink, dosaggio per dosaggio.", f: "Dosaggio per dosaggio" },
    { a: "L'atmosfera di stasera, prima che apra la porta.", f: "Prima di aprire" },
    { a: "L'errore di servizio che si vede subito: {problema}.", f: "L'errore che si vede subito" },
    { a: "C'è un dettaglio che fa la differenza in questo locale: {dietro}.", f: "Il dettaglio che conta" },
    { a: "Il drink analcolico merita la stessa attenzione. Ecco come lo costruisco.", f: "Anche l'analcolico" },
    { a: "La serata si prepara prima: ecco cosa succede dalle 15 alle 18.", f: "La preparazione" }
  ],
  lusso: [
    { a: "Guarda come viene controllato questo dettaglio, uno per uno.", f: "Il controllo, uno per uno" },
    { a: "Il materiale racconta la sua storia prima ancora del prodotto.", f: "La storia del materiale" },
    { a: "Dentro {prodotto}: cosa c'è dietro le mani che lo fanno.", f: "Dentro {prodotto}" },
    { a: "Il tempo che serve a questo lavoro non si vede in foto. Te lo mostro.", f: "Il tempo che serve" },
    { a: "Una cosa che i clienti chiedono sempre su {prodotto}.", f: "La domanda di sempre" },
    { a: "Perché questo passaggio si fa ancora a mano.", f: "Perché ancora a mano" }
  ]
};

export const CTA_CATEGORIA = {
  sanitario: {
    scoprire: [
      "Condividilo con chi rimanda questo controllo da mesi.",
      "Salvalo e mandalo a chi ti ha chiesto un parere su questo tema.",
      "Se conosci qualcuno nella stessa situazione, passa questo contenuto."
    ],
    legame: [
      "Salva il post e rileggilo con calma quando ti serve.",
      "Se questa spiegazione ti è stata utile, resta qui: pubblico contenuti informativi come questo.",
      "Racconta nei commenti cosa ti piacerebbe che spiegassi la prossima volta."
    ],
    conversazioni: [
      "Se hai un dubbio su questo tema, scrivilo: rispondo con informazioni generali.",
      "Dimmi nei commenti quale parte vuoi che approfondisca.",
      "Scrivi la tua domanda: le raccolgo per i prossimi contenuti."
    ],
    vendere: [
      "Per il tuo caso serve una valutazione: rivolgiti a un professionista.",
      "Se hai questo dubbio, la cosa giusta è una visita, non un post: parlane con il tuo medico.",
      "Questo contenuto è informativo: per una risposta sul tuo caso, rivolgiti a un professionista."
    ],
    autorevolezza: [
      "Salvalo come promemoria per i prossimi controlli.",
      "Condividilo con chi sta valutando se prenotare una visita.",
      "Tienilo da parte: è informazione generale, non una diagnosi."
    ]
  },
  alcolici: {
    scoprire: [
      "Se ti piace l'atmosfera, passa a trovarlo: gli orari sono nel profilo.",
      "Mandalo a chi cerca un posto tranquillo per un aperitivo.",
      "Salvalo per la prossima serata fuori."
    ],
    legame: [
      "Raccontami nei commenti qual è il tuo drink analcolico preferito.",
      "Se ti riconosci in questa scena, siamo in due.",
      "Salvalo: la prossima volta sai cosa chiedere."
    ],
    conversazioni: [
      "Dimmi nei commenti: ghiaccio grande o piccolo?",
      "Quale tecnica vuoi vedere la prossima volta?",
      "Scrivi la tua domanda: rispondo a tutte."
    ],
    vendere: [
      "Se vuoi provarlo, trovi gli orari in bio. Bevi responsabilmente, solo se sei maggiorenne.",
      "Per gruppi e prenotazioni scrivi in direct: rispondo io.",
      "Passa a trovarci: il bancone è aperto dalle 18."
    ],
    autorevolezza: [
      "Salvalo: è la parte tecnica che di solito non si vede.",
      "Condividilo con chi ama i dettagli.",
      "Dimmi dove non sei d'accordo: ne parliamo nei commenti."
    ]
  },
  lusso: {
    scoprire: [
      "Salvalo e mandalo a chi apprezza il lavoro fatto a mano.",
      "Condividilo con chi guarda i dettagli prima del prezzo.",
      "Tienilo da parte per quando vorrai vedere il pezzo da vicino."
    ],
    legame: [
      "Raccontami nei commenti cosa guardi per primo in un pezzo così.",
      "Se questa parte del lavoro ti interessa, ne mostro altre.",
      "Salvalo: tornerà utile quando parleremo di materiali."
    ],
    conversazioni: [
      "Dimmi nei commenti quale dettaglio vuoi vedere più da vicino.",
      "Quale passaggio del lavoro ti incuriosisce di più?",
      "Scrivi la tua domanda: rispondo con calma."
    ],
    vendere: [
      "Se vuoi vedere il pezzo da vicino, scrivimi: fissiamo un appuntamento in boutique.",
      "Scrivimi in direct per parlare del tuo progetto, senza fretta.",
      "Se ti interessa su misura, scrivimi: parliamo dei tempi e dei materiali."
    ],
    autorevolezza: [
      "Salvalo: è il passaggio che di solito resta fuori dalle foto.",
      "Condividilo con chi colleziona pezzi fatti a mano.",
      "Tienilo da parte e rileggilo quando parleremo di finiture."
    ]
  }
};

export const MOTIVI_CATEGORIA = {
  sanitario: [
    "Lo manderebbe a una persona che rimanda quel controllo da mesi.",
    "Lo condividerebbe in famiglia, perché spiega cosa aspettarsi senza spaventare.",
    "Lo salverebbe per rileggerlo prima di una visita.",
    "Lo girerebbe a chi cerca risposte chiare e non vuole promesse."
  ],
  alcolici: [
    "Lo manderebbe a chi cerca un posto con quest'atmosfera per la prossima serata.",
    "Lo girerebbe a un amico che apprezza la tecnica del bancone.",
    "Lo terrebbe da parte per ricordarsi cosa chiedere la prossima volta.",
    "Lo condividerebbe perché mostra la serata com'è, senza montature."
  ],
  lusso: [
    "Lo manderebbe a chi guarda i dettagli prima del prezzo.",
    "Lo salverebbe per rileggerlo con calma prima di decidere.",
    "Lo girerebbe a chi apprezza il lavoro fatto a mano.",
    "Lo condividerebbe perché racconta il processo, non solo il risultato."
  ]
};

/* Didascalie riservate ai contenuti sanitari: informative, senza promesse. */
export const DIDASCALIE_SANITARIO = {
  "mito-da-sfatare": "Questa cosa si sente dire spesso, e vale la pena chiarirla con calma. Sono informazioni generali: per il tuo caso serve una valutazione professionale.",
  "domanda-frequente": "È una delle domande che ricevo più spesso. Rispondo con informazioni generali, senza entrare nel singolo caso.",
  prevenzione: "Riconoscere un segnale presto aiuta a parlarne prima con un professionista. Questo contenuto è informativo e non sostituisce una visita.",
  "strumenti-mestiere": "Ti mostro gli strumenti e a cosa servono, così sai cosa aspettarti. Nessun strumento sostituisce una valutazione.",
  "processo-passi": "Ecco come si svolge un percorso, passo per passo. I tempi cambiano da persona a persona: solo una visita può dirlo.",
  "giornata-tipo": "Questa è una giornata di studio, tra appuntamenti e preparazione. La mostro perché aiuta a capire come lavoriamo.",
  "cosa-nessuno-dice": "La parte che di solito non si racconta è questa. Anche qui vale la regola: informazioni generali, nessuna promessa.",
  "domanda-pubblico": "Mi serve il tuo parere per capire quali dubbi sono più comuni. Per i casi personali, però, serve una visita.",
  "dettaglio-invisibile": "Un dettaglio che si nota poco, spiegato senza gergo. Per la tua situazione, rivolgiti a un professionista.",
  "cosa-ho-smittizzato": "Quello che ho tolto dal mio modo di lavorare, e perché. Restano indicazioni generali, non consigli personalizzati.",
  "tempi-attese": "Quanto tempo serve davvero e perché. I tempi dipendono dal singolo caso: questa è una spiegazione generale.",
  "verita-scomoda": "Una cosa vera che conviene sapere prima. Per il tuo caso, però, l'unico riferimento è una valutazione professionale."
};

export const SEGNALI = {
  scoprire: { nome: "Invii per copertura", spiega: "Chi non ti segue non ti conosce: il segnale più forte è quante persone lo mandano a un amico rispetto a quante lo hanno visto." },
  legame: { nome: "Like per copertura", spiega: "Con chi ti segue già, il like dice che il contenuto è piaciuto davvero: conta il rapporto tra like e copertura, non il numero." },
  conversazioni: { nome: "Commenti", spiega: "Il commento apre una conversazione: conta la qualità delle risposte, non il conteggio." },
  vendere: { nome: "Invii per copertura (e risposte in direct)", spiega: "Chi riceve un consiglio da un amico si fida di più: gli invii portano persone nuove, le risposte in direct portano contatti." },
  autorevolezza: { nome: "Salvataggi e invii per copertura", spiega: "Chi salva un contenuto lo considera un riferimento: i salvataggi e gli invii mostrano autorevolezza meglio dei like." }
};

export const HASHTAG_BASE = ["contenuticreativi", "piccoleimprese", "dietrolequinte"];

/* Strutture per formato. Segnaposto ammessi: {argomento}, {dettaglio}, {prova}, {azione}. */
export const SCENE_REEL = [
  { tempo: "0-3 s", scena: "Primo piano del gesto o del dettaglio, mani in azione. Il testo dell'aggancio è in sovrimpressione, non un cartello pieno di parole." },
  { tempo: "3-6 s", scena: "Allarga il campo e mostra il contesto reale: banco, postazione, stanza. Una frase sola detta a voce." },
  { tempo: "6-12 s", scena: "Mostra {argomento} mentre accade, senza tagli: chi guarda deve capire che non è una posa." },
  { tempo: "12-18 s", scena: "Il punto chiave: {dettaglio}. Ripeti il gesto più importante una seconda volta, da vicino." },
  { tempo: "18-24 s", scena: "Risultato o conseguenza, con la tua voce che spiega cosa cambia. Chiudi sul dettaglio che vuoi resti in testa." }
];

export const SCENE_REEL_LUNGO = [
  { tempo: "0-3 s", scena: "Apri sul dettaglio finale, poi torna indietro: «ecco come ci sono arrivato»." },
  { tempo: "3-8 s", scena: "Il problema, detto con parole semplici, con il volto in campo." },
  { tempo: "8-16 s", scena: "Passo uno: {argomento}, girato dall'alto o da vicino." },
  { tempo: "16-24 s", scena: "Passo due: {dettaglio}. Mostra la mano, non solo il risultato." },
  { tempo: "24-32 s", scena: "Passo tre e verifica: {prova}." },
  { tempo: "32-38 s", scena: "Chiudi con una frase tua e il risultato in mano." }
];

export const SLIDE_CAROSELLO = [
  { titolo: "Copertina", nota: "Testo breve, massimo 6 parole, con il tuo volto o il tuo oggetto. Deve far capire l'argomento in un colpo d'occhio." },
  { titolo: "La slide che funziona da sola", nota: "Una frase completa, comprensibile anche se è l'unica cosa che qualcuno vede: {argomento}. Niente «come dicevo prima»." },
  { titolo: "Il contesto", nota: "Perché questa cosa conta: un dato tuo, una situazione reale." },
  { titolo: "Il primo passo", nota: "Un'azione concreta legata a {dettaglio}, spiegata come la faresti davanti a qualcuno." },
  { titolo: "Il secondo passo", nota: "L'errore da evitare qui, con la tua prova: {prova}." },
  { titolo: "La prova", nota: "Foto tua del risultato o dello scarto: mostra anche ciò che non è venuto bene." },
  { titolo: "Cosa cambia", nota: "Il beneficio concreto, in una frase senza promesse." },
  { titolo: "Chiusura con invito", nota: "Ripeti l'argomento e chiudi con l'invito: {azione}." }
];

export const SCATTI_FOTO = [
  { tipo: "Dettaglio macro", nota: "Primo piano di {dettaglio}, luce naturale, sfondo semplice. Il testo in sovrimpressione sta in alto, mai sopra il dettaglio." },
  { tipo: "Mani al lavoro", nota: "Scatto dall'alto delle mani su {argomento}: si vede che è il tuo lavoro, non una foto di repertorio." },
  { tipo: "Ritratto in ambiente", nota: "Tu nel tuo spazio, sguardo in camera, luce laterale. Il testo breve in basso, lontano dal viso." },
  { tipo: "Prima e dopo affiancati", nota: "Due scatti con lo stesso punto di vista, uniti in un'unica immagine. Etichette minime: «prima» e «dopo»." },
  { tipo: "Oggetti in fila", nota: "Gli strumenti o i prodotti allineati su un piano neutro, con una frase sola in sovrimpressione." }
];

export const SCHERMATE_STORIA = [
  { n: 1, testo: "Apri con il dettaglio di {argomento} e una frase sola in alto. Aggiungi l'adesivo sondaggio con due risposte secche." },
  { n: 2, testo: "Spiega in due righe il perché. Aggiungi l'adesivo domanda: «cosa vuoi sapere?»." },
  { n: 3, testo: "Mostra la tua prova: {prova}. Qui l'adesivo quiz con una risposta giusta e una sbagliata." },
  { n: 4, testo: "Chiudi con l'invito: {azione}. Metti il link o l'adesivo DM e lascia la storia in evidenza." }
];

export const AUDIO_REEL = [
  "Audio originale: la tua voce che spiega. È il segnale più coerente con un contenuto educativo.",
  "Traccia strumentale del catalogo Instagram, volume al 20%: la voce resta la protagonista.",
  "Suono del mestiere a volume pieno nei primi due secondi, poi sotto la voce.",
  "Brano del catalogo Instagram solo se il testo non copre la tua spiegazione.",
  "Nessuna musica di altre app: usa solo l'audio registrato da te o il catalogo di Instagram."
];

export const CHECKLIST = [
  { id: "aggancio", testo: "L'aggancio arriva nei primi 3 secondi" },
  { id: "fotogramma", testo: "C'è testo sul primo fotogramma, ma il contenuto non è fatto solo di testo" },
  { id: "sottotitoli", testo: "I sottotitoli sono attivi e leggibili" },
  { id: "argomento", testo: "L'argomento è chiaro nelle prime righe della didascalia" },
  { id: "hashtag", testo: "Al massimo 5 hashtag, mirati" },
  { id: "filigrane", testo: "Nessuna filigrana di altre app e nessun bordo" },
  { id: "originale", testo: "Il contenuto è mio o modificato in modo sostanziale" },
  { id: "slide2", testo: "La slide 2 funziona anche da sola (solo per i caroselli)" },
  { id: "musica", testo: "Ho aggiunto musica al carosello (solo per i caroselli)" },
  { id: "cta", testo: "C'è un invito all'azione coerente con l'obiettivo" }
];

export const METRICHE = [
  {
    nome: "Invii per copertura",
    formula: "invii ÷ copertura × 100",
    spiega: "Quante persone hanno mandato il post a un amico, ogni cento che lo hanno visto. È il segnale che porta pubblico nuovo."
  },
  {
    nome: "Like per copertura",
    formula: "like ÷ copertura × 100",
    spiega: "Quanto il contenuto è piaciuto a chi lo ha già visto. Pesa di più per chi ti segue di già."
  },
  {
    nome: "Tempo medio di visione",
    formula: "tempo totale di visione ÷ visualizzazioni",
    spiega: "Quanti secondi, in media, restano davanti al Reel. Va confrontato con la durata del video: se è metà, il contenuto tiene."
  }
];
