import SeoPageLayout from "@/components/SeoPageLayout";
import { Metadata } from "next"
import { localeAlternates } from "@/lib/seo";

const TITLE = "Partyspiele für Gruppen: Online-Spiel ohne Download"
const DESCRIPTION =
  "Partyspiele für Gruppen, sofort im Browser: Guesshh ist kostenlos, ohne Download und ohne Konto, für 3 bis 25 Spieler, zu Hause oder per Videocall mit Freunden."

export const metadata: Metadata = {
  alternates: localeAlternates("/seo/de/partyspiele-fuer-gruppen"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "de_DE",
    url: "https://guesshh.com/seo/de/partyspiele-fuer-gruppen",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Partyspiel für Gruppen" }],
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
    q: "Welche Partyspiel-App funktioniert ohne Download?",
    a: "Guesshh läuft direkt im Browser auf Handy, Tablet oder Computer. Eine Person erstellt einen Raum, alle anderen treten mit einem 6-stelligen Buchstabencode oder per QR-Code bei. Kein Download, kein Konto, 3 bis 25 Spieler.",
  },
  {
    q: "Muss ich eine App installieren?",
    a: "Nein. Guesshh funktioniert in Safari, Chrome und jedem modernen Browser. Wer möchte, kann es zum Startbildschirm hinzufügen und dann wie eine App öffnen.",
  },
  {
    q: "Kann man mit Freunden online spielen, die woanders sind?",
    a: "Ja. Alle treten vom eigenen Handy aus demselben Raum bei, gesprochen wird über euren Videocall, zum Beispiel Zoom, Discord oder WhatsApp. Guesshh hat keinen eingebauten Sprach- oder Videochat. Die Sequenz-Phase, in der jeder ein Wort zur Beschreibung auf dem Bildschirm beiträgt, eignet sich besonders für Runden auf Distanz.",
  },
  {
    q: "Wie viele Leute können mitspielen?",
    a: "3 bis 25 Spieler pro Raum. Bei großen Gruppen kann der Host mehr als einen Spion festlegen.",
  },
  {
    q: "Gibt es das Spiel auf Deutsch?",
    a: "Ja. Alle Wörter gibt es auf Deutsch, Englisch, Griechisch, Französisch, Italienisch und Spanisch. Der Host wählt die Sprache für den Raum.",
  },
  {
    q: "Ist Guesshh kostenlos?",
    a: "Ja. Kostenlos spielt ihr mit drei Kategorien: Essen & Trinken, Filme & TV und Alltagsgegenstände, mit allen Einstellungen. Ein optionaler Premium-Pass schaltet alle 17 Kategorien und 1.390 Wörter frei, ab 2,99 € für 3 Tage.",
  },
];

export default function PartyspieleGruppenPage() {
  return (
    <SeoPageLayout
      path="/seo/de/partyspiele-fuer-gruppen"
      updated="2026-12-14"
      title="Partyspiele für Gruppen: Gemeinsam spielen, direkt im Browser"
      subtitle="Spieleabend, WG-Party oder Videocall mit Freunden: Mit Guesshh seid ihr in einer Minute startklar. 3 bis 25 Spieler, keine App zum Herunterladen, kein Konto."
      lang="de"
      playButtonText="Jetzt Kostenlos Spielen"
      backButtonText="Zurück zur Startseite"
      faqs={faqs}
      related={[
        { label: "Giochi di Gruppo (Italiano)", href: "/seo/it/giochi-da-fare-in-gruppo" },
        { label: "Jeux Entre Amis (Français)", href: "/seo/fr/jeux-entre-amis" },
        { label: "Juegos para Jugar con Amigos (Español)", href: "/seo/es/juegos-para-jugar-con-amigos" },
        { label: "Παιχνίδια με Φίλους (Ελληνικά)", href: "/seo/el/paixnidia-me-filous" },
        { label: "Games to Play With Friends (English)", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>Gruppenspiele auf einen Blick</h2>
      <ul>
        <li><strong>Ganz ohne Material:</strong> Wer bin ich?, Wahrheit oder Pflicht, Stille Post.</li>
        <li><strong>Mit Stift und Papier:</strong> Stadt Land Fluss, Galgenmännchen.</li>
        <li><strong>Aus dem Spieleschrank:</strong> Die Werwölfe von Düsterwald, Activity, Tabu, Codenames.</li>
        <li><strong>Mit dem Handy, auch online:</strong> Gruppenspiele wie Guesshh, bei denen jeder sein eigenes Display nutzt.</li>
      </ul>
      <p>
        Ihr sucht Gruppenspiele online oder eine Partyspiel-App ohne Download, die alle sofort öffnen können? Genau
        dafür ist Guesshh gemacht.
      </p>

      <h2>Warum Social-Deduction-Spiele in Gruppen so gut ankommen</h2>
      <p>
        Brettspiele sind toll, aber oft dauert allein das Erklären der Regeln eine halbe Stunde. Bei
        Social-Deduction-Spielen gibt es nur eine Frage: Wer von euch blufft? Die Regeln sind in einer Minute erklärt,
        jeder ist in jeder Runde beteiligt, und eine Runde dauert nur wenige Minuten. Der Haken bei vielen digitalen
        Varianten: Alle müssen erst eine App installieren und sich registrieren, bevor es losgeht.
      </p>

      <h2>Guesshh: Partyspiel für Gruppen, ganz ohne App-Download</h2>
      <p>Guesshh ist eine Alternative zu Spyfall oder Werwolf, die ihr einfach auf dem Handy spielt:</p>
      <ul>
        <li><strong>Kein Download:</strong> Eine Person erstellt den Raum, die anderen geben den 6-stelligen Buchstabencode ein oder scannen den QR-Code und sind sofort dabei.</li>
        <li><strong>3 bis 25 Spieler:</strong> passt zum Pärchenabend genauso wie zur großen Geburtstagsfeier.</li>
        <li><strong>Mehrere Spione:</strong> In großen Runden sorgt ein zweiter Spion für noch mehr Misstrauen.</li>
        <li><strong>Ein Handy reicht:</strong> Kein Netz für alle? Dann reicht ihr einfach ein Gerät herum.</li>
        <li><strong>Komplett auf Deutsch:</strong> Alle Wörter sind übersetzt, der Host wählt die Sprache des Raums.</li>
      </ul>

      <h2>So wird gespielt</h2>
      <ol>
        <li>Alle bekommen dasselbe geheime Wort auf ihr Display, nur der Spion nicht.</li>
        <li>Reihum stellt jeder einem Mitspieler eine Frage zum Wort.</li>
        <li>Mit euren Antworten zeigt ihr, dass ihr das Wort kennt, ohne es zu verraten. Denn der Spion hört mit.</li>
        <li>Wenn die Diskussionszeit (1 bis 10 Minuten) abgelaufen ist, stimmt ihr ab, wer der Spion ist.</li>
        <li>Wird der Spion enttarnt, bekommt er eine letzte Chance: Errät er das Wort, gewinnt er trotzdem.</li>
      </ol>

      <h3>Eine Beispielrunde</h3>
      <p>
        Die Kategorie ist Essen &amp; Trinken, das Wort lautet <strong>Brezel</strong>. Lena fragt Jonas: &bdquo;Wo
        bekommst du das am liebsten?&ldquo; Jonas: &bdquo;Beim Bäcker, frisch am Morgen.&ldquo; Jonas fragt Tim, den
        Spion: &bdquo;Mit oder ohne Butter?&ldquo; Tim hat keine Ahnung und sagt: &bdquo;Kommt drauf an, wie hungrig
        ich bin.&ldquo; Das passt auf fast jedes Essen und klingt verdächtig vage. Die Gruppe stimmt für Tim, doch er
        hat gut zugehört: Bäcker, Butter, morgens. Jetzt hat er einen Versuch, das Wort zu erraten.
      </p>

      <h2>Spiele mit Freunden online: so klappt es auf Distanz</h2>
      <p>
        Freunde in anderen Städten? Startet einen Videocall über Zoom, Discord oder WhatsApp, teilt den Raumcode im Chat
        und jeder tritt vom eigenen Handy aus bei. Aktiviert dazu die <strong>Sequenz-Phase</strong>: Vor der Diskussion
        fügt jeder Spieler live ein Wort zur Beschreibungskette auf dem Bildschirm hinzu. So redet niemand
        durcheinander, und auch bei wackeliger Verbindung bleibt das Spiel fair.
      </p>

      <h2>Die richtigen Einstellungen für jede Gruppengröße</h2>
      <table>
        <thead>
          <tr>
            <th>Gruppe</th>
            <th>Empfehlung</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3 oder 4 Spieler</td>
            <td>Ein Spion, 3 Minuten Diskussionszeit, Einfacher Modus für die erste Runde.</td>
          </tr>
          <tr>
            <td>5 bis 10 Spieler</td>
            <td>Ein Spion, 5 Minuten Diskussionszeit, Modus Standard.</td>
          </tr>
          <tr>
            <td>Mehr als 10 Spieler</td>
            <td>Zwei oder mehr Spione und eine längere Diskussionszeit, damit alle zu Wort kommen.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Im <strong>Einfachen Modus</strong> sieht der Spion einen kleinen Hinweis zum Wort, ideal für Einsteiger. Im
        Modus <strong>Standard</strong> sieht er gar nichts und muss sich voll aufs Bluffen verlassen.
      </p>

      <h2>Kostenlos oder Premium</h2>
      <p>
        Ihr spielt kostenlos und mit allen Einstellungen, und zwar mit drei Kategorien:{" "}
        <strong>Essen &amp; Trinken</strong>, <strong>Filme &amp; TV</strong> und{" "}
        <strong>Alltagsgegenstände</strong>. Der Premium-Pass ist freiwillig: Er schaltet alle 17 Kategorien, 1.390
        Wörter und den Zufallsmodus frei, ab 2,99 € für 3 Tage. Praktisch, wenn ihr ihn nur für eine Party braucht.
      </p>
    </SeoPageLayout>
  );
}
