import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { playUrl } from "@/lib/play-link"

const PATH = "/undercover-game-online"

const DESCRIPTION =
  "How to play Undercover and Who Is the Spy, with Mr. White, word pairs and rules, plus how to play an Undercover-style word game online in your browser."

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "Undercover Game Online: Play Who Is the Spy in Your Browser",
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/undercover-game-online",
    title: "Undercover Game Online: Play Who Is the Spy in Your Browser | Guesshh",
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Social Deduction Party Game" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    creator: "@guesshh",
    title: "Undercover Game Online: Play Who Is the Spy in Your Browser | Guesshh",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
}

const faqs = [
  {
    q: "Can you play the Undercover game online with friends?",
    a: "Yes. You can play an Undercover-style word game online in the browser with Guesshh. One person creates a room and shares a 6-letter code or QR code, and everyone joins from their own phone or computer. There is no download and no account. If you are not in the same place, talk over your own call on Zoom, Discord or WhatsApp.",
  },
  {
    q: "What is Mr. White in Undercover?",
    a: "In most versions of Undercover, Mr. White is a player who gets no word at all. They have to listen to everyone else's descriptions and bluff their way through. If Mr. White is voted out, they usually get one chance to guess the civilians' word. The spy in Guesshh plays a very similar role: they get no word, and a caught spy gets one guess at it.",
  },
  {
    q: "Is Undercover the same as Who Is the Spy?",
    a: "They belong to the same family of party word games. Who Is the Spy is the English name for the Chinese game 谁是卧底, and Undercover is the name the game is widely known by in France and in many phone apps. The core idea is the same in most versions: most players share one word, the undercover has a similar but different word, and the group votes to find them.",
  },
  {
    q: "How many players do you need for Undercover?",
    a: "Most versions work best with about 4 to 10 players, with more undercovers added as the group grows. Guesshh supports 3 to 25 players in one room, and the host can set more than one spy for big groups.",
  },
  {
    q: "What are good word pairs for Undercover?",
    a: "Good pairs are close enough to share many clues but different in at least one clear way. Examples: Coffee and Tea, Cat and Dog, Beach and Pool, Guitar and Violin, Train and Bus, Pancake and Waffle, Lemon and Lime, Cinema and Theatre.",
  },
  {
    q: "Is Guesshh free?",
    a: "Yes. You can play full games of Guesshh for free in the browser with no account. Free games use three categories: Food & Drinks, Movies & TV and Everyday Objects, and every setting works. An optional Premium pass unlocks all 17 categories, 1,390 words and Random mode, from €2.99 for three days.",
  },
  {
    q: "Is Guesshh an Undercover app?",
    a: "No. Guesshh is a separate game and is not affiliated with any Undercover or Who Is the Spy app. It is a browser spy word game in the same spirit, with its own rules.",
  },
]

export default function UndercoverGameOnlinePage() {
  return (
    <SeoPageLayout
      path={PATH}
      updated="2026-12-14"
      faqs={faqs}
      title="Undercover Game Online: How to Play Who Is the Spy in Your Browser"
      subtitle="The classic Undercover rules, Mr. White, word pairs and games like Undercover, plus how to play an Undercover-style round online with friends in Guesshh. 3 to 25 players, no app, no account."
      related={[
        { label: "Imposter Game Online", href: "/impostor-game-online" },
        { label: "Chameleon Game Online", href: "/chameleon-game-online" },
        { label: "Games Like Spyfall", href: "/games-like-spyfall" },
        { label: "Online Social Deduction Game", href: "/online-social-deduction-game" },
      ]}
    >
      <h2>Undercover Game Online: The Short Answer</h2>
      <ul>
        <li>
          <strong>Undercover</strong> (also called <strong>Who Is the Spy</strong>) is a party word game: most players
          share a word, one player has a similar but different word, and the group votes to find them.
        </li>
        <li>
          To play an <strong>Undercover game online</strong> in the browser, you can use Guesshh: create a room, share
          the code, and play over your own video or voice call.
        </li>
        <li>
          The honest difference: in Guesshh the spy gets <strong>no word</strong>, which is closer to playing as Mr.
          White than as the undercover.
        </li>
        <li>
          No app or table to hand? You can play the classic version with paper slips. The rules are below.
        </li>
      </ul>
      <p>
        <em>
          Guesshh is a separate game and is not affiliated with any Undercover or Who Is the Spy app.
        </em>
      </p>

      <h2>What Is the Undercover Word Game?</h2>
      <p>
        Undercover is a hidden-role word game that is played widely as a phone app and around the table. In China it is
        known as 谁是卧底, usually translated as <strong>Who Is the Spy</strong>, and it is also very popular in France.
        Rules vary a little between versions, but in most versions there are three roles:
      </p>
      <ul>
        <li>
          <strong>Civilians:</strong> the majority. They all get the same word, for example <em>Coffee</em>.
        </li>
        <li>
          <strong>The undercover:</strong> gets a similar but different word, for example <em>Tea</em>. In many versions
          they are not told that they are the undercover, so they may think they are a civilian.
        </li>
        <li>
          <strong>Mr. White:</strong> an optional role in many versions. Mr. White gets no word at all and has to bluff
          from what others say.
        </li>
      </ul>
      <p>
        Players describe their word in turn, then vote someone out. Rounds repeat until the civilians have found
        everyone hiding among them, or the hidden players have survived long enough to win.
      </p>

      <h2>How to Play Undercover (the Classic Rules)</h2>
      <ol>
        <li>Deal the roles. Most players get the civilian word, one or two get the undercover word, and optionally one player is Mr. White.</li>
        <li>Going around the circle, each player says one short description of their word. It must be true for their word, but vague enough not to give it away.</li>
        <li>After everyone has spoken, discuss and vote. The player with the most votes is out and, in most versions, reveals their role.</li>
        <li>If Mr. White is voted out, they usually get one guess at the civilians&rsquo; word. A correct guess wins it for them.</li>
        <li>Keep playing rounds of describing and voting. The civilians win when every undercover and Mr. White is out. The hidden players win if they last until only a few players remain.</li>
      </ol>
      <p>
        The fun comes from the undercover not knowing who they are. If your word is <em>Tea</em> and everyone around you
        keeps mentioning mornings and caffeine, you might think you fit right in, until someone says
        &ldquo;espresso&rdquo;.
      </p>

      <h3>How to Play Undercover With No App</h3>
      <p>You only need paper, a pen and one person who sits out as the game master:</p>
      <ol>
        <li>The game master picks a word pair and writes one word on each slip: the civilian word on most slips, the undercover word on one or two, and a blank slip for Mr. White if you want one.</li>
        <li>Fold the slips, shuffle them and hand one to each player. Everyone reads their slip privately.</li>
        <li>Play the rounds of describing and voting as above. The game master keeps track of who is out and reveals the words at the end.</li>
      </ol>

      <h3>Example Word Pairs</h3>
      <p>Good pairs share a lot but differ in one clear way. Try these:</p>
      <ul>
        <li>Coffee / Tea</li>
        <li>Cat / Dog</li>
        <li>Beach / Pool</li>
        <li>Guitar / Violin</li>
        <li>Train / Bus</li>
        <li>Pancake / Waffle</li>
        <li>Lemon / Lime</li>
        <li>Cinema / Theatre</li>
      </ul>

      <h2>Undercover vs Guesshh</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Undercover (most versions)</th>
            <th>Guesshh</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Roles</td>
            <td>Civilians, undercover, often Mr. White</td>
            <td>Players and one or more spies</td>
          </tr>
          <tr>
            <td>What the odd player gets</td>
            <td>A similar word (undercover) or no word (Mr. White)</td>
            <td>No word in Standard mode; a hint in Easy Mode</td>
          </tr>
          <tr>
            <td>Clue style</td>
            <td>Each player describes their word in turn</td>
            <td>Questions and discussion, with an optional typed Description Phase</td>
          </tr>
          <tr>
            <td>Rounds</td>
            <td>Several rounds, one player eliminated each time</td>
            <td>One vote at the end of a round; a caught spy gets one guess at the word</td>
          </tr>
          <tr>
            <td>Players</td>
            <td>Varies by version; small to mid-size groups</td>
            <td>3 to 25 in one room</td>
          </tr>
          <tr>
            <td>Devices</td>
            <td>Usually a phone app, or paper slips</td>
            <td>Any modern browser on phone, tablet or computer, or pass-and-play on one device</td>
          </tr>
          <tr>
            <td>Cost</td>
            <td>Many apps are free to start; it varies</td>
            <td>Free to play; optional Premium for more categories</td>
          </tr>
        </tbody>
      </table>
      <p>
        So Guesshh is not a word-pair game. There is no similar-word mode, and the spy always knows they are the spy.
        If your group loves the Mr. White role, Guesshh will feel familiar. If you specifically want the &ldquo;am I the
        undercover?&rdquo; feeling, play the classic version with paper slips.
      </p>

      <h2>How to Play an Undercover-Style Round in Guesshh</h2>
      <ol>
        <li>
          <strong>Create a room</strong> at play.guesshh.com. No download or account needed.
        </li>
        <li>
          <strong>Share the code.</strong> Friends join with the 6-letter room code or by scanning the QR code. Playing
          remotely? Start a call on Zoom, Discord or WhatsApp, since Guesshh has no built-in voice chat.
        </li>
        <li>
          <strong>Pick a category</strong>, such as Food &amp; Drinks, Movies &amp; TV or Everyday Objects, and the room
          language.
        </li>
        <li>
          <strong>Check your role.</strong> Everyone sees the secret word except the spy.
        </li>
        <li>
          <strong>Optional Description Phase:</strong> each player adds one word to a live chain of clues before the
          discussion. This is the closest thing to Undercover&rsquo;s describing round, and it works well over video
          calls.
        </li>
        <li>
          <strong>Discuss</strong> until the timer runs out. The host sets it from 1 to 10 minutes.
        </li>
        <li>
          <strong>Vote</strong> for the player you think is the spy.
        </li>
        <li>
          <strong>The spy&rsquo;s final guess:</strong> if the spy is caught, they get one guess at the word. Guessing
          right still wins the round for them, just like Mr. White.
        </li>
      </ol>
      <p>
        Rounds take a few minutes, so you can play several in a row. For big groups the host can set more than one spy.
        New players can start in Easy Mode, where the spy sees a hint instead of nothing, which plays a little more like
        being the undercover with a related word.
      </p>

      <h3>Tips If You Are Used to Undercover</h3>
      <ul>
        <li>Give clues that prove you know the word without naming it, just as you would when describing in Undercover.</li>
        <li>As the spy, listen to the first few clues before you commit to anything.</li>
        <li>Since there is one vote per round, discuss before voting rather than eliminating someone early.</li>
      </ul>

      <h2>Games Like Undercover</h2>
      <p>If your group enjoys Undercover, these hidden-role word and party games are worth a look:</p>
      <ul>
        <li>
          <strong>Spyfall:</strong> everyone knows a location except the spy, and players question each other. Our{" "}
          <a href="/games-like-spyfall">games like Spyfall</a> guide covers the wider family.
        </li>
        <li>
          <strong>The Chameleon:</strong> a board game where everyone except the chameleon knows the secret word from a grid
          of words on one topic, and each player says one word to show they know it. See{" "}
          <a href="/chameleon-game-online">how to play the Chameleon game online</a>.
        </li>
        <li>
          <strong>Insider:</strong> a guessing game where the group asks yes-or-no questions to find a word, and one
          secret insider already knows it and steers the group.
        </li>
        <li>
          <strong>Werewolf:</strong> the classic hidden-role game for larger groups, with night and day phases and
          voting, usually run by a moderator.
        </li>
      </ul>
      <p>
        For more on the genre, read our guide to the{" "}
        <a href="/online-social-deduction-game">online social deduction game</a>, or the{" "}
        <a href="/impostor-game-online">imposter game online</a> page for the closest match to Guesshh&rsquo;s rules.
      </p>

      <h2>Free to Play, in Six Languages</h2>
      <p>
        You can play full games of Guesshh for free, with no account. Free games use{" "}
        <strong>Food &amp; Drinks</strong>, <strong>Movies &amp; TV</strong> and <strong>Everyday Objects</strong>, and
        every setting works in them. An optional Premium pass unlocks all 17 categories, 1,390 words and Random mode,
        from &euro;2.99 for three days. Words come in English, Greek, German, French, Italian and Spanish, and the host
        picks one language for the room.
      </p>

      <p>
        <a href={playUrl("/undercover-game-online", "cta")} target="_blank" rel="noopener noreferrer">
          Start a free game now &rarr;
        </a>
      </p>
    </SeoPageLayout>
  )
}
