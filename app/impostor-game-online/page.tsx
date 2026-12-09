import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { playUrl } from "@/lib/play-link"

const PATH = "/impostor-game-online"

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "Impostor Game Online: Free, No App, 3–25 Players",
  description:
    "Play a free impostor (imposter) game online with friends: one player does not know the secret word. Ask, bluff, vote. 3–25 players, no download. Play now.",
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/impostor-game-online",
    title: "Impostor Game Online: Free, No App, 3–25 Players | Guesshh",
    description:
      "Play a free impostor (imposter) game online with friends: one player does not know the secret word. Ask, bluff, vote. 3–25 players, no download. Play now.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Social Deduction Party Game" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    creator: "@guesshh",
    title: "Impostor Game Online: Free, No App, 3–25 Players | Guesshh",
    description:
      "Play a free impostor (imposter) game online with friends: one player does not know the secret word. Ask, bluff, vote. 3–25 players, no download. Play now.",
    images: ["/og-image.png"],
  },
}

const faqs = [
  {
    q: "Is there an impostor game I can play in the browser?",
    a: "Yes. In Guesshh one player is the impostor (called the spy) and does not know the secret word. Everyone else does. It is free, needs no download or account, and runs in any modern browser.",
  },
  {
    q: "How is it different from Among Us?",
    a: "Among Us is a video game with tasks and sabotage that you install. Guesshh is a conversation game: you ask questions and bluff to find the impostor. It needs no install, and it supports up to 25 players.",
  },
  {
    q: "How many people can play?",
    a: "From 3 to 25 players. For bigger rooms you can add more than one impostor.",
  },
  {
    q: "Can we play it over a call?",
    a: "Yes. Turn on the Description Phase so every player types a clue, then talk it through on Zoom, Discord or WhatsApp before voting.",
  },
  {
    q: "Is the impostor game free online?",
    a: "Yes. Guesshh is free to play in the browser with no account. An optional Premium plan adds more than 1,000 words, but you can play full games without it.",
  },
  {
    q: "Can I play an imposter game online with strangers?",
    a: "Guesshh rooms are joined with a 6-letter code or QR code, so you play with whoever you share the code with. To play with new people, post the code in a Discord server, online community or group chat you are part of, and start a voice call so everyone can talk.",
  },
  {
    q: "Can there be more than one impostor?",
    a: "Yes. The host chooses the number of spies. One spy per three players is a good starting point, and larger groups can add more.",
  },
  {
    q: "Do I need my own device?",
    a: "Online, each player uses their own phone or computer. If you only have one phone, use pass-and-play: add player names and pass the device so each person can see their role privately.",
  },
]

export default function ImpostorGameOnlinePage() {
  return (
    <SeoPageLayout
      path={PATH}
      faqs={faqs}
      title="Impostor Game Online: Free, No Download, No App"
      subtitle="One player is the impostor. Everyone else knows the secret word. Ask questions, spot the bluff and vote them out. No download, no account."
      related={[
        { label: "Online Social Deduction Game", href: "/online-social-deduction-game" },
        { label: "Games Like Spyfall", href: "/games-like-spyfall" },
        { label: "How to Play Guesshh", href: "/how-to-play" },
        { label: "Games to Play With Friends", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <h2>What Is an Impostor Game?</h2>
      <p>
        In an impostor game, a group has a secret and one player is trying to fake knowing it. Everyone else has to work
        out who is bluffing before time runs out. It is the same tension that made hidden-role games popular, without
        the need for a game master.
      </p>

      <h2>Play It in Your Browser</h2>
      <p>
        Guesshh turns the idea into a short, loud party game. One person opens a room and shares a 6-letter code or QR
        code. Everyone joins from their phone. Each player privately sees either the secret word or the message that they
        are the impostor, which the game calls the Spy. Then the questions begin.
      </p>
      <ol>
        <li>Create a room at play.guesshh.com and share the code.</li>
        <li>Everyone checks their role privately.</li>
        <li>Take turns asking each other questions about the word.</li>
        <li>Vote for the player you think is the impostor.</li>
        <li>If the impostor is caught, they still win if they guess the word correctly.</li>
      </ol>

      <h2>Guesshh vs Among Us</h2>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>Guesshh</th>
            <th>Among Us</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Install</td>
            <td>None, runs in the browser</td>
            <td>App or game install</td>
          </tr>
          <tr>
            <td>Style</td>
            <td>Questions, bluffing, voting</td>
            <td>Tasks, sabotage, meetings</td>
          </tr>
          <tr>
            <td>Players</td>
            <td>3 to 25</td>
            <td>Up to 15 per lobby</td>
          </tr>
          <tr>
            <td>Round length</td>
            <td>A few minutes</td>
            <td>Longer rounds</td>
          </tr>
        </tbody>
      </table>
      <p>
        They suit different moods. Among Us is a video game. Guesshh is closer to a party game you can start the moment
        everyone is in the same room or the same call.
      </p>

      <h2>Impostor Game Settings</h2>
      <p>The host can tune each game to the group before starting:</p>
      <ul>
        <li>
          <strong>Number of impostors:</strong> one spy for a small group, more for big rooms of up to 25 players.
        </li>
        <li>
          <strong>Difficulty:</strong> in Standard mode the impostor sees nothing. In Easy Mode the impostor sees a hint,
          which is useful for new players.
        </li>
        <li>
          <strong>Discussion timer:</strong> anything from 1 to 10 minutes.
        </li>
        <li>
          <strong>Categories:</strong> such as Food &amp; Drinks, Movies &amp; TV or Places &amp; Travel, or Random.
        </li>
        <li>
          <strong>Description Phase:</strong> each player types a clue before the discussion, which suits video calls.
        </li>
      </ul>

      <h2>Free Imposter Game Online: What You Get</h2>
      <p>
        You can play complete games of Guesshh for free, with no account and no download. The optional
        Premium plan adds a larger word library of more than 1,000 words for groups that play often and want more
        variety.
      </p>

      <h2>Playing With Friends, Communities or Strangers</h2>
      <p>
        Every Guesshh game happens in a room that people join with a code, so you decide who is in it. That makes it easy
        to play with a fixed group of friends, and it also works for meeting new people:
      </p>
      <ul>
        <li>
          <strong>Discord servers and online communities:</strong> post the room code in a channel and start a voice
          chat. Anyone who joins the call can join the game from their browser.
        </li>
        <li>
          <strong>Group chats:</strong> drop the code in a WhatsApp or Telegram group and play whenever enough people are
          around.
        </li>
        <li>
          <strong>Events and meetups:</strong> show the QR code on a screen so everyone in the room can scan it.
        </li>
      </ul>
      <p>
        When you play with people you have just met, turn on the Description Phase. Typed clues give quieter players a
        fair chance and keep the discussion from being dominated by whoever talks loudest.
      </p>

      <h2>Tips for the Impostor</h2>
      <ul>
        <li>Listen first. Let two or three people answer before you say anything.</li>
        <li>Repeat the idea of someone else&rsquo;s answer in different words.</li>
        <li>Avoid being the only vague voice. Add one concrete detail that could fit many words.</li>
        <li>If you are caught, use the last guess. A well-listened impostor can often name the word.</li>
      </ul>

      <h2>Tips for Everyone Else</h2>
      <ul>
        <li>Prove you know the word without saying anything a stranger could repeat back.</li>
        <li>Ask questions that need a specific answer.</li>
        <li>Notice who answers a beat late or copies the last person.</li>
      </ul>

      <h2>More Hidden-Role Games</h2>
      <p>
        If you want to compare the wider genre, read our guide to the{" "}
        <a href="/online-social-deduction-game">online social deduction game</a> format, or our{" "}
        <a href="/party-games-for-groups">party games for groups</a> list for ideas sorted by group size. For a spy
        game that fits into an evening of other games, see{" "}
        <a href="/blog/how-to-host-game-night">how to host a game night</a>. The full rules are in{" "}
        <a href="/how-to-play">how to play Guesshh</a>.
      </p>

      <p>
        <a href={playUrl("/impostor-game-online", "cta")} target="_blank" rel="noopener noreferrer">
          Start a free game now &rarr;
        </a>
      </p>
    </SeoPageLayout>
  )
}
