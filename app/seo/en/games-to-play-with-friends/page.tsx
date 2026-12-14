import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { localeAlternates } from "@/lib/seo"
import { playUrl } from "@/lib/play-link"

const PATH = "/seo/en/games-to-play-with-friends"

const TITLE = "Online Games to Play With Friends: Free, No Download"
const DESCRIPTION =
  "Free online games to play with friends, no download: drawing games like skribbl.io, word, trivia, social deduction and board games, with a comparison table."

export const metadata: Metadata = {
  alternates: localeAlternates(PATH),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: `https://guesshh.com${PATH}`,
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Guesshh – Social Deduction Party Game" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@guesshh",
    creator: "@guesshh",
    title: `${TITLE} | Guesshh`,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
}

const faqs = [
  {
    q: "What are the best free online games to play with friends?",
    a: "It depends on what your group enjoys. For drawing, skribbl.io and Gartic Phone are the classics. For word games, try a browser version of Codenames. For trivia, Kahoot! works well. For bluffing and social deduction, Guesshh (3-25 players) is free in the browser. For board games, Board Game Arena and Lichess (chess) run in the browser too.",
  },
  {
    q: "How do I find a game everyone in my group can enjoy without downloading anything?",
    a: "Pick a browser game that runs on phones as well as computers, lets guests join with a link or code instead of an account, fits your player count, and has simple rules. Then test it alone for two minutes before you send the link. skribbl.io, Gartic Phone and Guesshh all meet those rules.",
  },
  {
    q: "What are some online games like skribbl.io?",
    a: "Gartic Phone is the closest: it mixes writing and drawing in a telephone-style chain. If your group likes the guessing part more than the drawing, a word game like Codenames or a guessing game like Guesshh, where everyone hunts for the player who does not know the secret word, is a good next step.",
  },
  {
    q: "Which online games with friends work without downloading anything?",
    a: "skribbl.io, Gartic Phone, Kahoot!, browser versions of Codenames, Board Game Arena, Lichess and Guesshh all run in a normal web browser. Jackbox is a partial exception: the host has to own the game, but other players join from their phone browser. Among Us needs an app.",
  },
  {
    q: "Can I play Guess Who online with friends?",
    a: "Guess Who is a board game, and digital versions come and go, so check what is currently available. If you want the same feeling of asking questions to work out a hidden answer, Guesshh is a free browser game where players question each other to find the spy who does not know the secret word.",
  },
  {
    q: "Can I play these games online with strangers?",
    a: "Some games have public rooms, such as skribbl.io, Board Game Arena and Lichess. Guesshh rooms are private and only open with a room code or QR code, so there is no matchmaking with strangers. To find people to play with, join a Discord server or online community for party games and share your room code there.",
  },
  {
    q: "What can we play with friends on a video call?",
    a: "Almost any browser game works if everyone joins the same call on Zoom, Discord or WhatsApp. Guesshh has a Description Phase where each player types a clue before the discussion, which was designed for video calls. skribbl.io and Gartic Phone also work well because each player only needs a browser tab.",
  },
  {
    q: "Do all players need an account?",
    a: "Not for Guesshh. One player creates a room and shares a 6-letter code or QR code, and everyone else joins with no account or download. skribbl.io and Gartic Phone also let guests play without signing up. Other games differ, so check each site.",
  },
]

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free Online Games to Play With Friends (No Download)",
  itemListElement: [
    "skribbl.io",
    "Gartic Phone",
    "Codenames (browser versions)",
    "Jackbox Games",
    "Kahoot!",
    "Guesshh",
    "Spyfall (browser versions)",
    "Secret Hitler (browser version)",
    "Werewolf and Mafia (browser versions)",
    "Board Game Arena",
    "Lichess",
  ].map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
}

const PLAY_HREF = playUrl(PATH, "inline")

export default function GamesWithFriendsPage() {
  return (
    <SeoPageLayout
      path={PATH}
      faqs={faqs}
      updated="2026-12-14"
      title="Online Games to Play With Friends (Free, No Download)"
      subtitle="Free browser games for friends who are online, sorted by the kind of game your group wants: drawing, word and guessing, trivia, social deduction and classic board games."
      related={[
        { label: "IO Games to Play With Friends", href: "/io-games-to-play-with-friends" },
        { label: "Party Games for Groups", href: "/party-games-for-groups" },
        { label: "Online Social Deduction Game", href: "/online-social-deduction-game" },
        { label: "Games Like Spyfall", href: "/games-like-spyfall" },
        { label: "How to Play Guesshh", href: "/how-to-play" },
      ]}
    >
      <JsonLd data={itemList} />

      <h2>Quick Picks: Free Games to Play With Friends Online</h2>
      <p>
        Short on time? Pick the line that sounds like your group. Every game here runs in a web browser, so nobody has
        to install anything (the two exceptions are marked).
      </p>
      <ul>
        <li>
          <strong>You want to draw and laugh:</strong> skribbl.io (draw and guess) or Gartic Phone (drawing telephone).
        </li>
        <li>
          <strong>You like words and clues:</strong> a browser version of Codenames, played in two teams.
        </li>
        <li>
          <strong>You want a quiz:</strong> Kahoot!, with one person hosting the questions.
        </li>
        <li>
          <strong>You like bluffing and accusing each other:</strong> Guesshh, a spy word game for 3 to 25 players.
        </li>
        <li>
          <strong>You want a classic board game:</strong> Board Game Arena, or Lichess for chess.
        </li>
        <li>
          <strong>You want a polished party pack and one person owns it:</strong> Jackbox Games (host needs the game,
          guests join from a phone browser).
        </li>
      </ul>
      <p>
        This page is about friends games online that are free and need no download. If you only want instant .io
        titles, see our list of <a href="/io-games-to-play-with-friends">io games to play with friends</a>. If you are
        planning for a big crowd, our guide to <a href="/party-games-for-groups">party games for groups</a> sorts games
        by group size. We built Guesshh ourselves; we have tried to describe the other games fairly.
      </p>

      <h2>Comparison Table</h2>
      <p>
        Player limits and free tiers change over time, so treat these as a guide and check each site before you send
        the invite.
      </p>
      <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Game</th>
            <th>Genre</th>
            <th>Players</th>
            <th>Needs a download?</th>
            <th>Free?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>skribbl.io</td>
            <td>Drawing and guessing</td>
            <td>Small to medium groups</td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Gartic Phone</td>
            <td>Drawing telephone</td>
            <td>Small to large groups</td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Codenames (browser versions)</td>
            <td>Word clues, teams</td>
            <td>4 or more, in two teams</td>
            <td>No</td>
            <td>Free versions exist</td>
          </tr>
          <tr>
            <td>Jackbox Games</td>
            <td>Party game packs (words, drawing, trivia)</td>
            <td>Varies by game, plus an audience</td>
            <td>Host only; guests use a phone browser</td>
            <td>Host buys a pack; guests play free</td>
          </tr>
          <tr>
            <td>Kahoot!</td>
            <td>Trivia quiz</td>
            <td>Small to large groups</td>
            <td>No</td>
            <td>Free basic plan</td>
          </tr>
          <tr>
            <td>Guesshh</td>
            <td>Social deduction, spy word game</td>
            <td>3 to 25</td>
            <td>No (optional home screen install)</td>
            <td>Yes, optional Premium</td>
          </tr>
          <tr>
            <td>Spyfall (browser versions)</td>
            <td>Social deduction, spy</td>
            <td>Small groups</td>
            <td>No</td>
            <td>Free fan versions exist</td>
          </tr>
          <tr>
            <td>Secret Hitler (browser version)</td>
            <td>Hidden role</td>
            <td>5 to 10</td>
            <td>No</td>
            <td>Free versions exist</td>
          </tr>
          <tr>
            <td>Werewolf / Mafia (browser versions)</td>
            <td>Hidden role</td>
            <td>Usually 6 or more</td>
            <td>No</td>
            <td>Varies</td>
          </tr>
          <tr>
            <td>Board Game Arena</td>
            <td>Classic and modern board games</td>
            <td>Depends on the game</td>
            <td>No</td>
            <td>Free tier, paid membership</td>
          </tr>
          <tr>
            <td>Lichess</td>
            <td>Chess</td>
            <td>2</td>
            <td>No</td>
            <td>Yes</td>
          </tr>
          <tr>
            <td>Among Us</td>
            <td>Impostor game</td>
            <td>Small to medium groups</td>
            <td>Yes (app)</td>
            <td>Free on mobile, paid on PC</td>
          </tr>
        </tbody>
      </table></div>

      <h2>How Do I Find a Game Everyone Can Play Without Downloading Anything?</h2>
      <p>
        The hardest part of game night with remote friends is usually not choosing a game. It is getting everyone into
        it. One person is on an old laptop, one only has a phone, and one refuses to make another account. Use this
        checklist to find a game everyone in your group can enjoy:
      </p>
      <ol>
        <li>
          <strong>It runs in a browser on phones and computers.</strong> If a game only works well with a mouse,
          players on phones will struggle.
        </li>
        <li>
          <strong>Guests join with a link or a code.</strong> No account and no app store means nobody drops out before
          the first round.
        </li>
        <li>
          <strong>It fits your player count.</strong> Count who is coming first, then check the game&rsquo;s room limit.
        </li>
        <li>
          <strong>The rules fit in one sentence.</strong> &ldquo;Draw the word, everyone else guesses&rdquo; works for
          any group. Long rulebooks suit regular game groups better.
        </li>
        <li>
          <strong>It suits your call.</strong> If you are on Zoom, Discord or WhatsApp, pick a game where people talk or
          type, not one that needs everyone to watch the same screen.
        </li>
        <li>
          <strong>Try it alone first.</strong> Open the game yourself for two minutes before you send the link, so you
          can explain it in one go.
        </li>
      </ol>
      <p>
        Most games below pass all six checks. When in doubt, start with something short (a few rounds of skribbl.io or
        Guesshh) and move to a longer game once everyone is in.
      </p>

      <h2>Drawing Games Like skribbl.io</h2>
      <p>
        Drawing games are the easiest win for mixed groups. Nobody needs to be good at drawing; bad drawings are most of
        the fun. They also suit quieter players, who can join in by typing guesses instead of talking.
      </p>

      <h3>skribbl.io</h3>
      <p>
        One player draws a word while everyone else races to type the right guess. Faster guesses score more points. You
        can create a private room and send friends the link, or add your own custom words for inside jokes.
      </p>
      <p>
        <strong>Best for:</strong> any group on a call, including people who do not know each other well.
      </p>

      <h3>Gartic Phone</h3>
      <p>
        The telephone game with drawings. Everyone writes a prompt, the next person draws it, the next person describes
        the drawing, and so on. At the end you watch each chain play back, and it rarely ends where it started. Nobody
        is ranked, so nobody feels left behind.
      </p>
      <p>
        <strong>Best for:</strong> close friends who want to laugh more than compete.
      </p>
      <p>
        Looking for more online games like skribbl? Many of them have .io names, and we cover those on our{" "}
        <a href="/io-games-to-play-with-friends">io games page</a>.
      </p>

      <h2>Word and Guessing Games</h2>
      <p>
        Word games suit groups who like a bit of thinking between the jokes. They work well on video calls because
        everything happens through talking or typing.
      </p>

      <h3>Codenames (Browser Versions)</h3>
      <p>
        Two teams race to find their words on a grid. Each team&rsquo;s spymaster gives one-word clues that link several
        words at once, and the team has to avoid the words that belong to the other side. Free browser versions exist;
        check how many players the one you choose supports.
      </p>
      <p>
        <strong>Best for:</strong> groups of four or more who like puzzles and teamwork.
      </p>

      <h3>Jackbox Games</h3>
      <p>
        Jackbox sells party packs full of short word, drawing and trivia games. Only the host needs to own the game.
        Everyone else opens jackbox.tv in a phone browser and types a room code. On a video call, the host shares their
        screen. Most titles are built for a small group of active players plus an audience.
      </p>
      <p>
        <strong>Best for:</strong> groups where one person already owns a pack.
      </p>

      <h3>If You Searched for &ldquo;Guess Who Online With Friends&rdquo;</h3>
      <p>
        Guess Who is a board game, and digital versions come and go. If what you want is the feeling of asking questions
        until you work out a hidden answer, Guesshh (below) is built on that: everyone asks each other questions about a
        secret word to find out who does not know it.
      </p>

      <h2>Trivia Games</h2>
      <p>
        Trivia gives a group a clear winner and needs almost no explaining. It works best when one person hosts and
        picks topics everyone knows something about.
      </p>

      <h3>Kahoot!</h3>
      <p>
        One person runs a quiz from their computer, and players join on their own phone or browser with a game PIN.
        You can use a ready-made quiz or write your own questions about your friend group. The host needs an account;
        players do not. There is a free basic plan, with paid plans for extra features.
      </p>
      <p>
        <strong>Best for:</strong> birthdays, office socials and groups who like a scoreboard.
      </p>
      <p>
        Jackbox packs also include trivia games, if someone in your group owns one.
      </p>

      <h2>Social Deduction Games</h2>
      <p>
        Social deduction games have a hidden liar or a hidden team, and everyone else has to find them by talking. They
        are the loudest games on this page, and the ones people argue about afterwards. For a deeper guide to the genre,
        see our page on <a href="/online-social-deduction-game">online social deduction games</a>.
      </p>

      <h3>Guesshh</h3>
      <p>
        Guesshh is a free spy game in the browser. Everyone gets the same secret word except the spy (also called the
        imposter). Players ask each other questions to prove they know the word without giving it away, then vote on
        who the spy is. If the spy is caught, they get one guess at the word, and guessing right still wins.
      </p>
      <ul>
        <li>3 to 25 players in one room, and the host can add more than one spy.</li>
        <li>Join with a 6-letter room code or a QR code, or pass one device around.</li>
        <li>No download and no account. Works on phones, tablets and computers.</li>
        <li>
          For remote friends, turn on the Description Phase: everyone types a clue before the discussion, then you talk
          it out on your own Zoom, Discord or WhatsApp call. Guesshh has no built-in voice or video.
        </li>
        <li>
          Free games use three categories (Food &amp; Drinks, Movies &amp; TV, Everyday Objects). Premium is optional and
          unlocks 14 more.
        </li>
      </ul>
      <p>
        Rounds take a few minutes, so it is easy to play &ldquo;just one more&rdquo;.{" "}
        <a href={PLAY_HREF} target="_blank" rel="noopener noreferrer">
          Play Guesshh free
        </a>{" "}
        or read <a href="/how-to-play">how to play</a> first.
      </p>

      <h3>Spyfall (Browser Versions)</h3>
      <p>
        The card game that made the spy format popular. Everyone except the spy knows the location, and the spy has to
        bluff. Fan-made web versions let you play it online. Our{" "}
        <a href="/games-like-spyfall">games like Spyfall</a> page compares the options.
      </p>

      <h3>Secret Hitler (Browser Version)</h3>
      <p>
        A hidden-role game for 5 to 10 players where the liberal majority tries to stop a secret fascist team. Free web
        versions exist. Games are longer and more strategic than a quick spy round, so plan for a full evening.
      </p>

      <h3>Werewolf and Mafia (Browser Versions)</h3>
      <p>
        The ancestors of the genre. A hidden group of werewolves or mafia members picks off the other players, who must
        work out who they are. Traditionally one person narrates; some browser versions handle that for you.
      </p>

      <h3>Among Us</h3>
      <p>
        The best-known impostor game, but it needs an app, so it is slower to start than the browser games here. If
        your friends already have it installed, it is easy to join. For the same impostor feeling with no download, try
        an <a href="/impostor-game-online">impostor game in the browser</a>.
      </p>

      <h2>Classic Board Games Online</h2>
      <p>
        If your group would rather play something familiar, several sites put board and card games in the browser.
      </p>

      <h3>Board Game Arena</h3>
      <p>
        A large library of board and card games, from classics to modern titles, with the rules handled for you. One
        player creates a table and invites the others. There is a free tier, and a paid membership unlocks more games
        and features.
      </p>
      <p>
        <strong>Best for:</strong> groups who like tabletop games and a longer session.
      </p>

      <h3>Lichess (Chess)</h3>
      <p>
        A free, open-source chess site. You can send a friend a link to a game with no account needed, or play with an
        account to keep your games. It is one-on-one, so it suits two friends rather than a whole group.
      </p>
      <p>
        <strong>Best for:</strong> two friends who want a quick game of chess.
      </p>

      <h2>Online Games With Strangers: What to Expect</h2>
      <p>
        Most games on this page are designed for people who already know each other. Some also have public rooms:
        skribbl.io has public games you can jump into, and Board Game Arena and Lichess can match you with other
        players.
      </p>
      <p>
        Guesshh does not. Rooms are private and only open with a room code or QR code, and there is no public
        matchmaking, accounts or friends list. If you want to play a talking game like Guesshh with new people, join a
        Discord server or online community for party games, agree on a time, and share your room code there.
      </p>

      <h2>Which Game for Your Situation?</h2>
      <ul>
        <li>
          <strong>On a video call:</strong> skribbl.io, Gartic Phone, or Guesshh with the Description Phase. Each player
          only needs a browser tab.
        </li>
        <li>
          <strong>Some players only have a phone:</strong> Guesshh, Gartic Phone, Kahoot! and Jackbox are comfortable
          on phones.
        </li>
        <li>
          <strong>Mixed ages or people who don&rsquo;t know each other:</strong> start with a drawing game or a quiz.
        </li>
        <li>
          <strong>A long evening:</strong> Secret Hitler, Werewolf or a few games on Board Game Arena.
        </li>
        <li>
          <strong>More than 10 people:</strong> Guesshh fits up to 25 in one room. For more ideas, see{" "}
          <a href="/party-games-for-groups">party games for groups</a>.
        </li>
      </ul>
      <p>
        Hosting the night yourself? Our guide on <a href="/blog/how-to-host-game-night">how to host a game night</a>{" "}
        covers the guest list, the running order and playing online.
      </p>

      <h2>Start Playing</h2>
      <p>
        Pick a genre, send one link, and start with a short game while people arrive. If your group likes bluffing,{" "}
        <a href={PLAY_HREF} target="_blank" rel="noopener noreferrer">
          open a free Guesshh room
        </a>
        , share the code, and find the spy.
      </p>
    </SeoPageLayout>
  )
}
