/* Interruttore della modalità AI.
   Oggi l'app funziona solo in locale: AI_ATTIVA è false e l'interruttore «AI» resta visibile ma disattivato.
   Per attivarla in futuro:
   1. metti AI_ATTIVA a true;
   2. aggiungi il collegamento all'API nella sezione «modalità AI» di app.js (fornitore, indirizzo, intestazioni);
   3. salva la chiave in Impostazioni.
   Il resto dell'app non va rifatto. */

export const AI_ATTIVA = false;

/* Testo mostrato accanto all'interruttore finché la modalità AI non è attiva. */
export const ETICHETTA_AI = "AI disponibile in futuro";
