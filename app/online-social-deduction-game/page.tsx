import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { playUrl } from "@/lib/play-link"

const PATH = "/online-social-deduction-game"

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "Online Social Deduction Game: Free, 3–25 Players",
  description:
    "Play a free online social deduction game in your browser: one secret spy hides among friends. Ask, bluff and vote. 3–25 players, no download. Play now.",
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/online-social-deduction-game",
    title: "Online Social Deduction Game: Free, 3–25 Players | Guesshh",
    description:
      "Play a free online social deduction game in your browser: one secret spy hides among friends. Ask, bluff and vote. 3–25 players, no download. Play now.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Social Deduction Party Game" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    creator: "@guesshh",
    title: "Online Social Deduction Game: Free, 3–25 Players | Guesshh",
    description:
      "Play a free online social deduction game in your browser: one secret spy hides among friends. Ask, bluff and vote. 3–25 players, no download. Play now.",
    images: ["/og-image.png"],
  },
}

const faqs = [
  {
    q: "What is an online social deduction game?",
    a: "It is a party game played over the internet where players have hidden roles. Most players are innocents who share information, and one or more players are spies or impostors who must blend in. Players talk, bluff and vote to find the liar.",
  },
  {
    q: "Can I play a social deduction game online for free?",
    a: "Yes. Guesshh is free to play in a browser with no account and no download. A Premium plan adds more word categories, but the core game is free.",
  },
  {
    q: "How many players do I need?",
    a: "Guesshh needs at least 3 players and supports up to 25 in a single room. Larger groups can add more than one spy.",
  },
  {
    q: "Do I need a narrator or game master?",
    a: "No. The game assigns roles, runs the timer and counts the votes automatically, so everyone gets to play.",
  },
  {
    q: "Can we play remotely on Zoom or Discord?",
    a: "Yes. Turn on the Description Phase so every player types a clue, then discuss and vote while on a call.",
  },
  {
    q: "What are the best social deduction games online?",
    a: "Guesshh, browser versions of Werewolf, Mafia and Secret Hitler, fan-made Spyfall sites and Among Us are the best-known options. They differ in length, player count and whether you need to install anything, so pick by group size and how long you want to play.",
  },
  {
    q: "Can I play an online multiplayer social deduction game on my phone?",
    a: "Yes. Guesshh is built for phones and runs in Safari or Chrome. Each player joins the room on their own device, and you can add it to your home screen as a web app if you like.",
  },
  {
    q: "Can I play with people I do not know?",
    a: "Guesshh rooms are joined with a code, so you play with whoever you share it with. Many groups post the code in a Discord server or community chat and play over voice.",
  },
]

export default function OnlineSocialDeductionGamePage() {
  return (
    <SeoPageLayout
      path={PATH}
      faqs={faqs}
      title="Online Social Deduction Game: Free for 3–25 Players"
      subtitle="Bluff your way to victory or interrogate your friends to uncover the truth. The classic hidden-role experience, modernised for your phone."
      related={[
        { label: "Games Like Spyfall", href: "/games-like-spyfall" },
        { label: "Impostor Game Online", href: "/impostor-game-online" },
        { label: "Spyfall Alternative", href: "/seo/en/spyfall-alternative" },
        { label: "More Games to Play With Friends", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>What Is a Social Deduction Game?</h2>
      <p>
        A social deduction game is a party game where players are given hidden roles. Most players are{" "}
        <strong>innocents</strong> who share a secret word or goal. One or more players are the{" "}
        <strong>spy or impostor</strong>, trying to blend in, lie and manipulate the group without being caught. The
        fun comes from talking: questions, accusations, alibis and the moment someone realises who has been lying.
      </p>

      <h2>How an Online Game Works</h2>
      <ol>
        <li>One player opens Guesshh and taps <strong>Create</strong> to open a room.</li>
        <li>The host shares the 6-letter code or QR code. Everyone joins from their own phone or computer.</li>
        <li>The host picks a category and starts. Each player privately sees either the secret word or &ldquo;You are the Spy.&rdquo;</li>
        <li>Players take turns asking and answering questions. Innocents prove they know the word without giving it away.</li>
        <li>Everyone votes. If the spy is caught, they get one last guess at the word to steal the win.</li>
      </ol>
      <p>
        See the full <a href="/how-to-play">how to play guide</a> for settings such as multiple spies, difficulty and
        timers.
      </p>

      <h2>Why Guesshh Works as an Online Hidden-Role Game</h2>
      <p>
        Classic games such as Mafia or Werewolf need a dedicated narrator and lots of setup. Guesshh removes that
        friction. The game handles roles, timers and voting, so <strong>everyone gets to play</strong> instead of
        someone being stuck running the game.
      </p>
      <ul>
        <li>
          <strong>No narrator needed:</strong> everything runs in the browser. Create a room and start.
        </li>
        <li>
          <strong>Description Phase:</strong> players type clues before reading them out. It stops copying and works well
          for remote play on Zoom or Discord.
        </li>
        <li>
          <strong>Scales to big groups:</strong> up to 25 players, with extra spies for larger rooms.
        </li>
        <li>
          <strong>Adjustable difficulty:</strong> change the spy difficulty and the timer to match your group.
        </li>
        <li>
          <strong>No download, no account:</strong> works on iPhone, Android and desktop browsers.
        </li>
      </ul>

      <h2>Social Deduction Games Online Compared</h2>
      <table>
        <thead>
          <tr>
            <th>Game</th>
            <th>Hidden roles</th>
            <th>Needs a narrator?</th>
            <th>Install</th>
            <th>Typical length</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Guesshh</td>
            <td>Innocents and one or more spies</td>
            <td>No, the game runs it</td>
            <td>None, browser</td>
            <td>A few minutes per round</td>
          </tr>
          <tr>
            <td>Werewolf / Mafia (browser versions)</td>
            <td>Villagers, wolves or mafia, special roles</td>
            <td>Usually, some versions automate it</td>
            <td>Varies</td>
            <td>Long</td>
          </tr>
          <tr>
            <td>Secret Hitler (browser versions)</td>
            <td>Liberals and a hidden fascist team</td>
            <td>No</td>
            <td>None for web versions</td>
            <td>Long</td>
          </tr>
          <tr>
            <td>Spyfall (fan web versions)</td>
            <td>Players and one spy</td>
            <td>No</td>
            <td>None</td>
            <td>Short</td>
          </tr>
          <tr>
            <td>Among Us</td>
            <td>Crewmates and impostors</td>
            <td>No</td>
            <td>App or game install</td>
            <td>Medium</td>
          </tr>
        </tbody>
      </table>
      <p>
        For notes on each of these and a few tabletop picks, see our list of{" "}
        <a href="/games-like-spyfall">games like Spyfall</a>. If you specifically want the impostor format, read about
        the <a href="/impostor-game-online">impostor game you can play online</a>.
      </p>

      <h2>Playing Online Multiplayer Social Deduction on a Call</h2>
      <p>
        Hidden-role games depend on conversation, so the call matters as much as the game. A few habits make online
        rounds feel as tense as sitting around a table:
      </p>
      <ol>
        <li>Get everyone on the same voice or video call before you create the room.</li>
        <li>Turn on the Description Phase so every player types a clue first. It stops people copying each other.</li>
        <li>Go around in a fixed order when reading clues aloud so nobody is talked over.</li>
        <li>Use the timer. A 3 to 5 minute discussion keeps rounds tight on a call.</li>
        <li>Keep cameras on if you can. Reading faces is half the fun.</li>
      </ol>

      <h2>Friends, Communities and Strangers</h2>
      <p>
        Every Guesshh game takes place in a room that players join with a 6-letter code or QR code, so the host decides
        who plays. That suits a fixed group of friends, a Discord server running a game night, or a meetup where you
        show the QR code on a screen. When the group is new to each other, start with one spy and an easy category so
        everyone learns the rhythm before the bluffing gets serious.
      </p>

      <h2>Hosting a Social Deduction Night</h2>
      <p>
        Social deduction games are a good anchor for a longer evening: start with a quick warm-up, play a few spy
        rounds while energy is high, then finish with something lighter. Our guide on{" "}
        <a href="/blog/how-to-host-game-night">how to host a game night</a> covers planning, and our{" "}
        <a href="/party-games-for-groups">party games for groups</a> list has ideas for the rest of the night.
      </p>

      <h2>Tips for Your First Game</h2>
      <ul>
        <li>Start with 5 or 6 players and one spy so the rounds stay tense.</li>
        <li>Ask questions that are specific enough to catch a bluff, but not so specific that they give away the word.</li>
        <li>As the spy, listen first. The best bluffs repeat what others said in different words.</li>
        <li>Do not accuse in the first minute. Wait for someone to hesitate.</li>
      </ul>

      <h2>Ready to Play?</h2>
      <p>
        <a href={playUrl("/online-social-deduction-game", "cta")} target="_blank" rel="noopener noreferrer">
          Create a free room and find the spy &rarr;
        </a>
      </p>
    </SeoPageLayout>
  )
}
