import SeoPageLayout from "@/components/SeoPageLayout";
import { Metadata } from "next"
import { localeAlternates } from "@/lib/seo";

const TITLE = "Giochi di Gruppo Online: l'App Gratis Senza Download"
const DESCRIPTION =
  "Giochi di gruppo online da fare con gli amici, a casa o in videochiamata: un'app gratis che si apre nel browser, da 3 a 25 giocatori, senza download né account."

export const metadata: Metadata = {
  alternates: localeAlternates("/seo/it/giochi-da-fare-in-gruppo"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "it_IT",
    url: "https://guesshh.com/seo/it/giochi-da-fare-in-gruppo",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – gioco di gruppo online" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const faqs = [
  {
    q: "Qual è una buona app per giochi di gruppo?",
    a: "Guesshh è un gioco di gruppo che funziona come un'app ma si apre nel browser: un giocatore crea la stanza e gli altri entrano con un codice di 6 lettere o un QR code. Nessun download, nessun account, da 3 a 25 giocatori.",
  },
  {
    q: "Serve scaricare un'app per giocare?",
    a: "No. Guesshh funziona su Safari, Chrome e qualsiasi browser moderno, da telefono, tablet o computer. Se volete, potete aggiungerlo alla schermata Home e usarlo come un'app.",
  },
  {
    q: "Si può giocare online a distanza?",
    a: "Sì. Ognuno entra nella stessa stanza dal proprio telefono, e voi parlate sulla vostra videochiamata (Zoom, Discord, WhatsApp). La Fase Sequenza, in cui ognuno aggiunge una parola alla descrizione sullo schermo, è pensata proprio per giocare a distanza.",
  },
  {
    q: "Quante persone possono giocare?",
    a: "Da 3 a 25 giocatori nella stessa stanza. Con gruppi grandi l'host può impostare più di una spia.",
  },
  {
    q: "Il gioco è in italiano?",
    a: "Sì. Tutte le parole sono disponibili in italiano, inglese, greco, tedesco, francese e spagnolo. L'host sceglie la lingua della stanza.",
  },
  {
    q: "È gratis?",
    a: "Sì, si gioca gratis con tre categorie: Cibo & Bevande, Film & TV e Oggetti quotidiani. Un pass Premium facoltativo sblocca tutte le 17 categorie e 1.390 parole, a partire da 2,99 € per 3 giorni.",
  },
];

export default function GiochiInGruppoPage() {
  return (
    <SeoPageLayout
      path="/seo/it/giochi-da-fare-in-gruppo"
      updated="2026-12-14"
      title="Giochi di Gruppo Online: Gioca con gli Amici dal Telefono"
      subtitle="Siete a casa, al bar o in videochiamata e non sapete cosa fare? Aprite Guesshh nel browser e iniziate in un minuto. Da 3 a 25 giocatori, senza app da scaricare e senza account."
      lang="it"
      playButtonText="Gioca Ora Gratis"
      backButtonText="Torna alla Home"
      faqs={faqs}
      related={[
        { label: "Giochi per Amici (Español)", href: "/seo/es/juegos-para-jugar-con-amigos" },
        { label: "Jeux Entre Amis (Français)", href: "/seo/fr/jeux-entre-amis" },
        { label: "Partyspiele für Gruppen (Deutsch)", href: "/seo/de/partyspiele-fuer-gruppen" },
        { label: "Παιχνίδια με Φίλους (Ελληνικά)", href: "/seo/el/paixnidia-me-filous" },
        { label: "Games to Play With Friends (English)", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>Giochi di gruppo in breve</h2>
      <ul>
        <li><strong>Senza niente:</strong> mimo, Obbligo o Verità, Due Verità e una Bugia, il gioco dei nomi sulla fronte.</li>
        <li><strong>Con un mazzo o una scatola:</strong> Lupus in Fabula, Codenames, Dixit, Taboo.</li>
        <li><strong>Con il telefono, anche a distanza:</strong> giochi di gruppo online come Guesshh, dove ognuno usa il proprio schermo.</li>
      </ul>
      <p>
        Se cercate un&rsquo;app per giochi di gruppo che tutti possano aprire subito, senza scaricare nulla, Guesshh è
        pensato esattamente per questo.
      </p>

      <h2>Perché i giochi di deduzione sociale funzionano in gruppo</h2>
      <p>
        I giochi da tavolo classici sono fantastici, ma richiedono preparazione e regole lunghe. Nei giochi di deduzione
        sociale devi solo capire chi sta mentendo: si spiegano in un minuto, tutti parlano a ogni turno e ogni round
        dura pochi minuti. Il problema è che spesso costringono tutti a scaricare un&rsquo;app e creare un account.
      </p>

      <h2>Guesshh: l&rsquo;app per giochi di gruppo che non devi scaricare</h2>
      <p>Guesshh è un&rsquo;alternativa a giochi come Spyfall o Lupus in Fabula, ma si gioca dal telefono:</p>
      <ul>
        <li><strong>Nessun download:</strong> un giocatore crea la stanza, gli altri inseriscono il codice di 6 lettere o inquadrano il QR code ed entrano subito.</li>
        <li><strong>Da 3 a 25 giocatori:</strong> va bene per una cena tra amici come per una festa numerosa.</li>
        <li><strong>Più spie:</strong> con gruppi grandi aggiungete una seconda spia per più caos.</li>
        <li><strong>Un solo telefono:</strong> senza connessione per tutti, potete anche passarvi lo stesso telefono.</li>
        <li><strong>In italiano:</strong> tutte le parole sono tradotte, l&rsquo;host sceglie la lingua della stanza.</li>
      </ul>

      <h2>Come si gioca</h2>
      <ol>
        <li>Tutti ricevono la stessa parola segreta sul proprio schermo, tranne la Spia.</li>
        <li>A turno, ognuno fa una domanda a un altro giocatore sulla parola.</li>
        <li>Le risposte devono dimostrare che conoscete la parola, senza renderla troppo ovvia: la Spia ascolta.</li>
        <li>Allo scadere del timer (da 1 a 10 minuti) si vota chi è la Spia.</li>
        <li>Se la Spia viene scoperta ha un&rsquo;ultima possibilità: se indovina la parola, vince lo stesso.</li>
      </ol>

      <h3>Un esempio</h3>
      <p>
        La categoria è Cibo &amp; Bevande e la parola è <strong>Pizza</strong>. Anna chiede a Luca: &ldquo;Quando la
        mangi?&rdquo;. Luca: &ldquo;Il sabato sera, davanti a un film.&rdquo;. Luca chiede a Marco, la Spia:
        &ldquo;La divideresti?&rdquo;. Marco, che non sa nulla: &ldquo;Dipende da quanta fame ho.&rdquo;. Una risposta
        che va bene per qualsiasi cibo: il gruppo vota Marco, ma lui ha ascoltato tutto e prova a indovinare la parola.
      </p>

      <h2>Giochi di gruppo online, a distanza</h2>
      <p>
        Per giocare con amici lontani, avviate una videochiamata su Zoom, Discord o WhatsApp, condividete il codice della
        stanza e ognuno entra dal proprio telefono. Attivate la <strong>Fase Sequenza</strong>: ogni giocatore aggiunge
        una parola alla descrizione sullo schermo prima della discussione, così nessuno si parla sopra e si gioca bene anche con la connessione lenta.
      </p>

      <h2>Impostazioni per ogni gruppo</h2>
      <table>
        <thead>
          <tr>
            <th>Gruppo</th>
            <th>Consiglio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3 o 4 giocatori</td>
            <td>Una spia, timer di 3 minuti, Modalità facile per chi gioca la prima volta.</td>
          </tr>
          <tr>
            <td>5 a 10 giocatori</td>
            <td>Una spia, timer di 5 minuti, modalità Standard.</td>
          </tr>
          <tr>
            <td>Più di 10 giocatori</td>
            <td>Due o più spie e un timer più lungo, così tutti hanno tempo di parlare.</td>
          </tr>
        </tbody>
      </table>

      <h2>Gratis o Premium</h2>
      <p>
        Si gioca gratis, con tutte le impostazioni, usando tre categorie: <strong>Cibo &amp; Bevande</strong>,{" "}
        <strong>Film &amp; TV</strong> e <strong>Oggetti quotidiani</strong>. Il pass Premium è facoltativo: sblocca
        17 categorie, 1.390 parole e la modalità Casuale, a partire da 2,99 € per 3 giorni, comodo per una sola festa.
      </p>
    </SeoPageLayout>
  );
}
