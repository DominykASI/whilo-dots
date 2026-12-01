import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Ci sto lavorando…",
  "status.messaging.queued": "In attesa che finisca una richiesta precedente. La risposta arriva qui.",
  "status.messaging.busy": "Ci sono troppe richieste in attesa. Riprova più tardi.",
  "status.messaging.failed": "Whilo non è riuscito a completare questa richiesta. I dettagli sono sull'host di Whilo.",
  "status.messaging.noAnswer": "Whilo ha finito senza una risposta scritta.",
  "status.messaging.noAgent": "Nessun agente può ancora rispondere qui. Aggiungi lo Slack Orchestrator in Whilo.",
  "status.messaging.delegated": "Un collega ci sta lavorando. La risposta arriva qui.",
  "status.messaging.delegatedBehindOtherWork":
    "Un collega inizierà appena finisce il lavoro in corso. La risposta arriva qui.",
  "status.messaging.delegatedTo": "Il collega {agent} ci sta lavorando. La risposta arriva qui.",
  "status.messaging.delegatedToBusy":
    "Il collega {agent} inizierà appena finisce il lavoro in corso. La risposta arriva qui.",
  "status.messaging.stopped": "Interrotto.",
  "status.messaging.stop": "Interrompi",
  "status.messaging.approvalTitle": "Whilo chiede l'approvazione per continuare.",
  "status.messaging.approvalTitleTeammate": "Il collega {agent} chiede l'approvazione per continuare.",
  "status.messaging.approvalCommand": "Eseguire un comando",
  "status.messaging.approvalFileChange": "Modificare dei file",
  "status.messaging.approvalPermissions": "Ottenere altri permessi",
  "status.messaging.approve": "Approva",
  "status.messaging.deny": "Rifiuta",
  "status.messaging.approvedBy": "Approvato da {user}.",
  "status.messaging.deniedBy": "Rifiutato da {user}.",
  "status.messaging.answeredOnHost": "Risposta data sull'host di Whilo.",
  "status.messaging.requestInactive": "Questa richiesta non è più attiva.",
  "status.messaging.onlyRequester": "Solo {user} può farlo. Può rispondere anche l'host di Whilo.",
  "status.messaging.hostOnly": "Solo l'host di Whilo può rispondere a questa richiesta.",
  "status.messaging.filesSkipped": "Alcuni file non sono stati inviati: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Risponde su Slack e consulta il team",
  "status.messaging.discordNoAgent":
    "Nessun agente può ancora rispondere qui. Aggiungi il Discord Orchestrator in Whilo.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Risponde su Discord e consulta il team",
  "status.messaging.integrationsSection": "Integrazioni",
  "status.messaging.signInReceived": "Whilo ha ricevuto l'installazione di Slack. Puoi chiudere questa scheda.",
  "status.messaging.signInUnknown": "Whilo non ha avviato questa installazione di Slack. Riavviala in Whilo.",
  "status.messaging.telegramNoAgent":
    "Nessun agente può ancora rispondere qui. In Whilo, apri Marketplace > App > Telegram e fai clic su Aggiungi agente.",
  "status.messaging.telegramLinked":
    "Whilo è collegato a questa chat. Menziona {bot} o rispondi a un messaggio di Whilo per interpellare gli agenti.",
  "status.messaging.telegramNotLinked":
    "Whilo non è collegato a questa chat. Per collegarlo, apri l’app Whilo, vai su Marketplace → App → Telegram e seleziona «Aggiungi a un gruppo» o «Apri una chat diretta».",
  "status.messaging.telegramLinkTaken":
    "Un altro account Whilo è collegato a questa chat. Per collegarla al tuo Whilo, prima scollegala nell’altro account: Marketplace → App → Telegram → «Disconnetti».",
  "status.messaging.telegramLinkLimit":
    "Questo server Whilo ha il numero massimo di chat Telegram. Per collegare questa chat, scollega un’altra chat in Whilo: Marketplace → App → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Questo link è scaduto o è già stato usato. In Whilo, vai su Marketplace → App → Telegram e seleziona di nuovo «Apri una chat diretta» o «Aggiungi a un gruppo».",
  "status.messaging.telegramLinkFailed":
    "Whilo non è riuscito a collegare questa chat. Attendi qualche minuto. Poi, in Whilo, vai su Marketplace → App → Telegram e seleziona di nuovo «Aggiungi a un gruppo» o «Apri una chat diretta».",
  "status.messaging.telegramLinkRefusedGroup":
    "Whilo non è riuscito a collegare questo gruppo. Cause possibili: il link è scaduto, il server Whilo ha il numero massimo di chat oppure un altro account Whilo è collegato a questo gruppo. In Whilo, vai su Marketplace → App → Telegram e seleziona di nuovo «Aggiungi a un gruppo».",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Risponde su Telegram e consulta il team",
  "status.messaging.whatsappNoAgent":
    "Nessun agente può ancora rispondere qui. Aggiungi il WhatsApp Orchestrator in Whilo.",
  "status.messaging.whatsappApprovalMenu": "Rispondi 1 per approvare o 2 per rifiutare.",
  "status.messaging.whatsappStopMenu": "Rispondi «stop» per interrompere.",
  "status.messaging.whatsappPairingCode":
    "Questo numero risponde solo alle persone autorizzate dal proprietario. Dai questo codice al proprietario: {code}",
  "status.messaging.whatsappPairingApproved": "Ora puoi inviare richieste a questo numero.",
  "status.messaging.whatsappOwnChat": "Messaggio a te stesso",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Whilo è collegato*\n\nScrivi qui per chiedere ai tuoi agenti. Il WhatsApp Orchestrator risponde o passa il lavoro all'agente giusto.\n\nInvia *stop* per fermare una richiesta.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Whilo è collegato*\n\nLe persone che autorizzi in Whilo ora possono scrivere a questo numero. Una persona nuova riceve un codice: approvalo in Whilo, in Richieste.\n\nInvia *stop* per fermare una richiesta.",
  "status.messaging.whatsappOtherOpenBot":
    "Un altro Whilo è collegato a questo numero WhatsApp, quindi puoi ricevere due risposte. Per risolvere, apri Dispositivi collegati in WhatsApp sul telefono ed esci dall’Whilo che non usi.",
  "status.messaging.whatsappPaused":
    "Whilo non risponde qui per 10 minuti: sono arrivati troppi messaggi in poco tempo. Se un altro Whilo è collegato a questo numero, apri Dispositivi collegati in WhatsApp sul telefono ed esci dall’Whilo che non usi.",
  "status.messaging.whatsappNotDelivered":
    "WhatsApp non ha accettato questa risposta, quindi la persona non l’ha ricevuta.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp non ha accettato tutta questa risposta, quindi la persona ne ha ricevuto solo una parte.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Risponde su WhatsApp e consulta il team",
} as const satisfies PartialTranslation<typeof source>;
