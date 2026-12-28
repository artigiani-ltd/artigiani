const messages = new Map<string, string>([
  [
    "Enter a phone number with 6 to 15 digits, including the country code.",
    "Inserisci un numero di telefono da 6 a 15 cifre, compreso il prefisso internazionale.",
  ],
  [
    "Use POST to submit an inquiry.",
    "Usa il metodo POST per inviare la richiesta.",
  ],
  [
    "Please submit the form from this website.",
    "Invia il modulo da questo sito.",
  ],
  ["Send a JSON inquiry.", "Invia la richiesta in formato JSON."],
  [
    "The inquiry could not be read. Check its size and try again.",
    "Impossibile leggere la richiesta. Controllane le dimensioni e riprova.",
  ],
  ["Please complete the inquiry form.", "Compila il modulo di richiesta."],
  [
    "The inquiry could not be submitted.",
    "Invio della richiesta non riuscito.",
  ],
  ["Please refresh the page and try again.", "Ricarica la pagina e riprova."],
  [
    "Please enter a valid email address.",
    "Inserisci un indirizzo email valido.",
  ],
  [
    "The inquiry service is unavailable. Please email or call us directly.",
    "Il servizio di invio delle richieste non è disponibile. Contattaci direttamente via email o per telefono.",
  ],
  [
    "Please complete the verification and try again.",
    "Completa la verifica e riprova.",
  ],
  [
    "Please complete a new verification and try again.",
    "Ripeti la verifica e riprova.",
  ],
  [
    "Verification is temporarily unavailable. Please try again shortly.",
    "La verifica è temporaneamente sospesa. Riprova tra poco.",
  ],
  [
    "The email service could not accept your inquiry. Please try again shortly.",
    "Il servizio di posta elettronica non ha potuto accettare la richiesta. Riprova tra poco.",
  ],
  [
    "We could not confirm your inquiry was accepted. Please retry with the same details.",
    "Non è stato possibile confermare la ricezione della richiesta. Riprova con gli stessi dati.",
  ],
]);

const fields = new Map([
  ["name", "un nome valido"],
  ["email", "un indirizzo email valido"],
  ["phone", "un numero di telefono valido"],
  ["subject", "un oggetto valido"],
  ["description", "una descrizione valida"],
]);

export function italianInquiryError(message: string) {
  const match =
    /^Please enter a valid (\w+) \(up to (\d+) characters\)\.$/.exec(message);
  const field = match && fields.get(match[1]);
  if (match && field)
    return `Inserisci ${field} (massimo ${match[2]} caratteri).`;
  return messages.get(message) ?? "Invio non riuscito. Riprova.";
}
