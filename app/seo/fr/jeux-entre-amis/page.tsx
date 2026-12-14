import SeoPageLayout from "@/components/SeoPageLayout";
import { Metadata } from "next"
import { localeAlternates } from "@/lib/seo";

const TITLE = "Jeux en Ligne Entre Amis : Gratuit, Sans Téléchargement"
const DESCRIPTION =
  "Un jeu en ligne entre amis, en soirée ou en appel vidéo : gratuit, dans le navigateur, de 3 à 25 joueurs, sans application à télécharger et sans compte."

export const metadata: Metadata = {
  alternates: localeAlternates("/seo/fr/jeux-entre-amis"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "fr_FR",
    url: "https://guesshh.com/seo/fr/jeux-entre-amis",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – jeu en ligne entre amis" }],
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
    q: "Quel jeu en ligne faire avec des amis sans rien installer ?",
    a: "Guesshh se lance directement dans le navigateur. Une personne crée le salon, les autres le rejoignent avec un code de 6 lettres ou en scannant le QR code. Pas de téléchargement, pas de compte, de 3 à 25 joueurs.",
  },
  {
    q: "Guesshh ressemble-t-il à Undercover ?",
    a: "L'idée est proche : presque tout le monde partage le même mot secret et le groupe doit démasquer celui qui ne l'a pas. Dans Guesshh, l'Espion ne reçoit aucun mot (ou seulement un indice en Mode facile) et, s'il est démasqué, il peut encore gagner en devinant le mot.",
  },
  {
    q: "Est-ce un jeu comme Gartic Phone ?",
    a: "Pas tout à fait. Gartic Phone est un jeu de dessin, alors que Guesshh est un jeu de mots et de bluff : on pose des questions, on discute et on vote. Les deux se jouent dans le navigateur, mais l'ambiance est différente.",
  },
  {
    q: "Peut-on jouer à distance, chacun chez soi ?",
    a: "Oui. Chacun rejoint le même salon depuis son téléphone et vous parlez sur votre appel habituel (Zoom, Discord, WhatsApp). Guesshh n'a pas de chat vocal intégré. La Phase de Séquence, où chacun ajoute un mot à une description affichée à l'écran, est idéale en visio.",
  },
  {
    q: "Combien de joueurs peuvent participer ?",
    a: "De 3 à 25 joueurs dans le même salon. Avec un grand groupe, l'hôte peut ajouter plusieurs Espions.",
  },
  {
    q: "Le jeu est-il en français ?",
    a: "Oui. Tous les mots existent en français, anglais, grec, allemand, italien et espagnol. L'hôte choisit la langue du salon.",
  },
  {
    q: "Est-ce gratuit ?",
    a: "Oui, on joue gratuitement avec trois catégories : Nourriture & Boissons, Films & Séries et Objets du quotidien, avec tous les réglages. Un pass Premium facultatif débloque les 17 catégories et 1 390 mots, à partir de 2,99 € pour 3 jours.",
  },
];

export default function JeuxEntreAmisPage() {
  return (
    <SeoPageLayout
      path="/seo/fr/jeux-entre-amis"
      updated="2026-12-14"
      title="Jeux en Ligne Entre Amis : le Jeu de Soirée sur Téléphone"
      subtitle="Chez vous, au bar ou en appel vidéo, lancez une partie en une minute depuis le navigateur. De 3 à 25 joueurs, sans application à télécharger et sans compte."
      lang="fr"
      playButtonText="Jouer Gratuitement"
      backButtonText="Retour à l'Accueil"
      faqs={faqs}
      related={[
        { label: "Giochi di Gruppo (Italiano)", href: "/seo/it/giochi-da-fare-in-gruppo" },
        { label: "Juegos para Amigos (Español)", href: "/seo/es/juegos-para-jugar-con-amigos" },
        { label: "Partyspiele für Gruppen (Deutsch)", href: "/seo/de/partyspiele-fuer-gruppen" },
        { label: "Παιχνίδια με Φίλους (Ελληνικά)", href: "/seo/el/paixnidia-me-filous" },
        { label: "Games to Play With Friends (English)", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>Les jeux entre amis en un coup d&rsquo;œil</h2>
      <ul>
        <li><strong>Sans matériel :</strong> le jeu du ni oui ni non, Action ou Vérité, le jeu du mime.</li>
        <li><strong>Avec une boîte :</strong> Les Loups-Garous de Thiercelieux, Time&rsquo;s Up, Dixit, Codenames.</li>
        <li><strong>En ligne, même à distance :</strong> des jeux comme Guesshh, où chacun joue sur son propre écran.</li>
      </ul>
      <p>
        Vous cherchez un jeu de soirée que tout le monde peut ouvrir tout de suite, sans rien installer ? C&rsquo;est
        exactement l&rsquo;idée de Guesshh.
      </p>

      <h2>Pourquoi les jeux de bluff marchent si bien en groupe</h2>
      <p>
        Les jeux de société classiques sont géniaux, mais il faut sortir la boîte, lire les règles et tout installer. Un
        jeu de déduction sociale, lui, s&rsquo;explique en une minute : il suffit de trouver qui ment. Tout le monde parle
        à chaque tour, on rit des réponses trop vagues et une manche ne dure que quelques minutes. Si vous aimez Undercover
        ou les Loups-Garous, vous retrouverez ce plaisir de soupçonner vos amis. Le seul frein habituel : obliger chacun à
        télécharger une application et à créer un compte.
      </p>

      <h2>Guesshh : un jeu en ligne entre amis, sans téléchargement</h2>
      <p>Guesshh reprend l&rsquo;esprit de Spyfall ou d&rsquo;Undercover, mais se joue directement sur le téléphone :</p>
      <ul>
        <li><strong>Rien à installer :</strong> une personne crée le salon, les autres tapent le code de 6 lettres ou scannent le QR code et entrent aussitôt.</li>
        <li><strong>De 3 à 25 joueurs :</strong> parfait pour un dîner à quatre comme pour une grosse soirée.</li>
        <li><strong>Plusieurs Espions :</strong> dans un grand groupe, ajoutez un deuxième Espion pour plus de chaos.</li>
        <li><strong>Un seul téléphone :</strong> pas de réseau pour tout le monde ? Faites passer le même téléphone.</li>
        <li><strong>En français :</strong> tous les mots sont traduits et l&rsquo;hôte choisit la langue du salon.</li>
        <li><strong>Comme une appli :</strong> ajoutez Guesshh à l&rsquo;écran d&rsquo;accueil pour le retrouver en un geste.</li>
      </ul>

      <h2>Comment jouer</h2>
      <ol>
        <li>Chacun reçoit le même mot secret sur son écran, sauf l&rsquo;Espion.</li>
        <li>À tour de rôle, chaque joueur pose une question à un autre joueur à propos du mot.</li>
        <li>Les réponses doivent prouver que vous connaissez le mot sans le rendre trop évident : l&rsquo;Espion écoute.</li>
        <li>Quand le minuteur (de 1 à 10 minutes) arrive à zéro, tout le monde vote pour désigner l&rsquo;Espion.</li>
        <li>Si l&rsquo;Espion est démasqué, il a une dernière chance : s&rsquo;il devine le mot, il gagne quand même.</li>
      </ol>

      <h3>Un exemple de manche</h3>
      <p>
        La catégorie est Nourriture &amp; Boissons et le mot est <strong>Raclette</strong>. Léa demande à Hugo :
        &laquo;&nbsp;Tu en manges plutôt quand ?&nbsp;&raquo; Hugo : &laquo;&nbsp;L&rsquo;hiver, quand on est
        nombreux.&nbsp;&raquo; Hugo se tourne vers Camille, qui est l&rsquo;Espionne : &laquo;&nbsp;Tu en reprendrais
        une deuxième fois ?&nbsp;&raquo; Camille, qui n&rsquo;a aucune idée du mot : &laquo;&nbsp;Ça dépend avec
        qui.&nbsp;&raquo; Une réponse qui marche pour n&rsquo;importe quel plat : le groupe vote pour Camille, mais elle a
        tout écouté et tente sa chance sur le mot.
      </p>

      <h2>Jouer en ligne avec des amis à distance</h2>
      <p>
        Pour jouer avec des amis éloignés, lancez un appel sur Zoom, Discord ou WhatsApp, partagez le code du salon et
        chacun rejoint la partie depuis son téléphone. Les salons sont privés : seuls ceux qui ont le code ou le QR code
        peuvent entrer, sans inconnus. Activez la <strong>Phase de Séquence</strong> : avant la discussion, chaque
        joueur ajoute un mot à la chaîne de description en direct sur l&rsquo;écran. Personne ne parle en même temps et
        la partie reste fluide, même avec une connexion moyenne.
      </p>

      <h2>Les bons réglages selon votre groupe</h2>
      <table>
        <thead>
          <tr>
            <th>Groupe</th>
            <th>Conseil</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>3 ou 4 joueurs</td>
            <td>Un Espion, minuteur de 3 minutes, Mode facile pour une première partie.</td>
          </tr>
          <tr>
            <td>5 à 10 joueurs</td>
            <td>Un Espion, minuteur de 5 minutes, mode Standard.</td>
          </tr>
          <tr>
            <td>Plus de 10 joueurs</td>
            <td>Deux Espions ou plus et un minuteur plus long, pour que chacun ait le temps de parler.</td>
          </tr>
        </tbody>
      </table>

      <h2>Gratuit ou Premium</h2>
      <p>
        On joue gratuitement, avec tous les réglages, dans trois catégories : <strong>Nourriture &amp; Boissons</strong>,{" "}
        <strong>Films &amp; Séries</strong> et <strong>Objets du quotidien</strong>. Le pass Premium est facultatif : il
        débloque les 17 catégories, 1 390 mots et le mode Aléatoire, à partir de 2,99 € pour 3 jours, pratique pour une
        seule soirée.
      </p>
    </SeoPageLayout>
  );
}
