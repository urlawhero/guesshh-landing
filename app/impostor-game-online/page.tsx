import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { playUrl } from "@/lib/play-link"

const PATH = "/impostor-game-online"

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: "Imposter Game Online: Free to Play With Friends, No App",
  description:
    "Play a free imposter game online with friends: everyone gets the secret word except the imposter. Ask questions, bluff, vote. 3–25 players, no app, no sign-up.",
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/impostor-game-online",
    title: "Imposter Game Online: Free to Play With Friends, No App | Guesshh",
    description:
      "Play a free imposter game online with friends: everyone gets the secret word except the imposter. Ask questions, bluff, vote. 3–25 players, no app, no sign-up.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Social Deduction Party Game" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    creator: "@guesshh",
    title: "Imposter Game Online: Free to Play With Friends, No App | Guesshh",
    description:
      "Play a free imposter game online with friends: everyone gets the secret word except the imposter. Ask questions, bluff, vote. 3–25 players, no app, no sign-up.",
    images: ["/og-image.png"],
  },
}

const faqs = [
  {
    q: "Is there a free imposter game I can play online with friends?",
    a: "Yes. In Guesshh one player is the imposter (the game calls them the spy) and does not know the secret word. Everyone else does. It is free to play, needs no download or account, and runs in any modern browser on phones and computers.",
  },
  {
    q: "What are the rules of the imposter game?",
    a: "Everyone except the imposter sees the same secret word. Players take turns asking each other questions about it, then everyone votes for the player they think is the imposter. If the imposter is voted out and cannot guess the word, the group wins. If the group votes out the wrong person, or the caught imposter guesses the word, the imposter wins.",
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
    q: "Is the imposter game free online?",
    a: "Yes. Guesshh is free to play in the browser with no account. Free games use three categories: Food & Drinks, Movies & TV and Everyday Objects. An optional Premium pass unlocks all 17 categories and 1,390 words, but you never need it to play full games.",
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
    q: "Is it spelled imposter or impostor?",
    a: "Both are correct English spellings of the same word. Imposter is the more common spelling in searches and in Among Us, and impostor is the older dictionary form. The game is the same either way.",
  },
  {
    q: "What words can the imposter get?",
    a: "The secret word comes from the category the host picks, for example Food & Drinks, Movies & TV, Places & Travel, Animals or 80s & 90s Nostalgia. Every word is available in English, Greek, German, French, Italian and Spanish, and the host picks the language for the room.",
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
      title="Imposter Game Online: Free to Play With Friends"
      subtitle="One player is the imposter. Everyone else knows the secret word. Ask questions, spot the bluff and vote them out. 3 to 25 players, in the browser, no account."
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

      <h2>Imposter Game Rules in 30 Seconds</h2>
      <ol>
        <li>Everyone gets the same secret word, except the imposter, who only learns that they are the imposter.</li>
        <li>Going around the group, each player asks someone a question about the word.</li>
        <li>Answers have to prove you know the word without making it obvious, because the imposter is listening.</li>
        <li>When the timer runs out, everyone votes for the player they think is the imposter.</li>
        <li>If the imposter is caught, they get one guess at the word. A correct guess still wins the round.</li>
      </ol>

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

      <h2>An Example Round</h2>
      <p>
        Five friends start a room and pick Food &amp; Drinks. Four of them see the word <strong>Pizza</strong>. Sam sees
        &ldquo;You are the Spy!&rdquo;.
      </p>
      <ul>
        <li><strong>Ana asks Ben:</strong> &ldquo;When would you have this?&rdquo; Ben: &ldquo;Friday night, with a film.&rdquo;</li>
        <li><strong>Ben asks Sam:</strong> &ldquo;Would you share it?&rdquo; Sam, who has no idea: &ldquo;Depends how hungry I am.&rdquo;</li>
        <li><strong>Sam asks Cleo:</strong> &ldquo;Sweet or savoury?&rdquo; Cleo: &ldquo;Savoury, unless you count pineapple.&rdquo;</li>
        <li><strong>Cleo asks Dev:</strong> &ldquo;How does it arrive?&rdquo; Dev: &ldquo;In a flat box.&rdquo;</li>
      </ul>
      <p>
        Sam&rsquo;s answer was the only one that could fit almost any food, so the group votes for Sam. Sam has been
        listening, though: Friday night, pineapple, a flat box. Sam guesses <strong>pizza</strong> and steals the round.
        That last guess is what keeps every round tense until the very end.
      </p>

      <h2>Good Questions to Ask</h2>
      <p>The best questions force an answer that only someone who knows the word could give quickly:</p>
      <ul>
        <li>&ldquo;Where would you find it?&rdquo;</li>
        <li>&ldquo;What would you do right before using it?&rdquo;</li>
        <li>&ldquo;Who would love it, and who would hate it?&rdquo;</li>
        <li>&ldquo;Is it bigger than a shoebox?&rdquo;</li>
        <li>&ldquo;What is the worst thing about it?&rdquo;</li>
      </ul>
      <p>
        Avoid yes-or-no questions early on. They give the imposter a free answer that sounds just as convincing as
        everyone else&rsquo;s.
      </p>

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
        You can play complete games of Guesshh for free, with no account and no download. Free games use three
        categories: <strong>Food &amp; Drinks</strong>, <strong>Movies &amp; TV</strong> and{" "}
        <strong>Everyday Objects</strong>. Every setting, from the number of imposters to the Description Phase, works
        in free games.
      </p>
      <p>
        An optional Premium pass unlocks all 17 categories, 1,390 words and Random mode, from &euro;2.99 for three days,
        which suits a one-off party. The Premium categories are Animals, Places &amp; Travel, Couples &amp;
        Relationships, Pop Culture, Sports, Brands, Technology, Jobs &amp; Professions, 80s &amp; 90s Nostalgia,
        Celebrities, Music, Video Games, Greek Life and Night Mode, which is for adults.
      </p>
      <p>
        Every word comes in six languages: English, Greek, German, French, Italian and Spanish. The host picks the
        language for the room.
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
