import Link from "next/link"
import SeoPageLayout from "@/components/SeoPageLayout"
import type { Metadata } from "next"
import { JsonLd } from "@/components/json-ld"
import { playUrl } from "@/lib/play-link"

const PATH = "/games-like-spyfall"

const TITLE = "Games Like Spyfall: 11 Picks, Free Online to Tabletop"
const DESCRIPTION =
  "11 games like Spyfall compared by players, round length and where you play: free browser picks, options for 10+ players, and table games like The Chameleon."

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/games-like-spyfall",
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
    q: "What are the best games like Spyfall?",
    a: "Good picks are Guesshh (a free browser spy game for 3 to 25 players), The Chameleon, Insider, Who Is the Spy (Undercover), One Night Ultimate Werewolf, Werewolf or Mafia, Secret Hitler, The Resistance: Avalon, Fakin' It and Among Us. They all mix a hidden role, a group discussion and a vote.",
  },
  {
    q: "Is there a free online version of Spyfall?",
    a: "Several fan-made web versions of Spyfall exist. If you want a similar game with no setup, Guesshh is free in the browser: one player creates a room and the others join with a 6-letter code or a QR code. No download or account is needed.",
  },
  {
    q: "What are some games like Chameleon?",
    a: "If you like The Chameleon, try Guesshh (same idea, everyone but the spy shares a secret word, played in the browser), Who Is the Spy or Undercover (the odd player out gets a slightly different word), Insider (the group guesses a word while one player secretly steers them) and Spyfall itself. All of them are short word-based rounds.",
  },
  {
    q: "What are some games like Secret Hitler?",
    a: "The closest games to Secret Hitler are The Resistance and The Resistance: Avalon, which use the same teams-with-secret-traitors structure, plus Werewolf and Mafia. One Night Ultimate Werewolf is a shorter option. If you want something lighter for a quick round between longer games, a spy word game like Guesshh takes a few minutes.",
  },
  {
    q: "What are good games like imposter to play with friends?",
    a: "Among Us is the best-known impostor game, but it needs an install. Without a download, Guesshh runs in any browser: everyone gets the same secret word except the imposter, you ask questions, then vote. Friends on a video call can use the Description Phase, where everyone types a clue first. Werewolf, Mafia and Who Is the Spy also work well with friends in person.",
  },
  {
    q: "What is the best Spyfall-like game for large groups?",
    a: "Guesshh supports up to 25 players in one room and lets the host add more than one spy. Werewolf and Mafia also handle big groups but usually need a narrator. Many tabletop spy games are designed for about 8 players or fewer.",
  },
  {
    q: "Which games like Spyfall work online without downloads?",
    a: "Guesshh and browser versions of Spyfall and Secret Hitler run in a normal web browser. Among Us needs an install, Jackbox games need the host to own the pack, and The Chameleon, Insider and Avalon are physical games.",
  },
]

const games = [
  "Guesshh",
  "The Chameleon",
  "Insider",
  "Who Is the Spy (Undercover)",
  "Fakin' It (Jackbox)",
  "One Night Ultimate Werewolf",
  "Werewolf and Mafia",
  "Secret Hitler",
  "The Resistance: Avalon",
  "Among Us",
  "Spyfall (original)",
]

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Games like Spyfall",
  itemListElement: games.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
}

const comparison = [
  { game: "Guesshh", players: "3–25", round: "A few minutes", where: "Browser (phone, tablet, computer)", twist: "Shared secret word, spy guesses it" },
  { game: "The Chameleon", players: "About 3–8", round: "Short", where: "Physical card game", twist: "One-word clues from a topic grid" },
  { game: "Insider", players: "About 4–8", round: "Short", where: "Physical card game", twist: "Yes/no questions, hidden helper" },
  { game: "Who Is the Spy / Undercover", players: "About 4–10+", round: "Short", where: "In person or apps", twist: "Spy gets a similar word" },
  { game: "Fakin' It", players: "About 3–6", round: "Short", where: "Jackbox, phones as controllers", twist: "Actions and votes, not questions" },
  { game: "One Night Ultimate Werewolf", players: "About 3–10", round: "About 10 minutes", where: "Physical game with app narrator", twist: "One night, roles swap" },
  { game: "Werewolf / Mafia", players: "About 7–20+", round: "Long", where: "In person; online versions exist", twist: "Elimination over several rounds" },
  { game: "Secret Hitler", players: "5–10", round: "Most of an evening", where: "Physical; browser versions exist", twist: "Hidden teams, policy votes" },
  { game: "The Resistance: Avalon", players: "5–10", round: "About 30 minutes+", where: "Physical card game", twist: "Hidden teams, mission votes" },
  { game: "Among Us", players: "About 4–15", round: "10–15 minutes", where: "Installed app or game", twist: "Tasks, sabotage, impostors" },
  { game: "Spyfall", players: "About 3–8", round: "Short", where: "Physical; fan-made web versions", twist: "Secret location, not a word" },
]

export default function GamesLikeSpyfallPage() {
  return (
    <SeoPageLayout
      path={PATH}
      faqs={faqs}
      title="Games Like Spyfall: 11 Spy and Hidden-Role Games Compared"
      subtitle="Players, round length, where you play and how each one differs from Spyfall, from free browser games to table games for a long night."
      related={[
        { label: "Guesshh vs Spyfall", href: "/seo/en/spyfall-alternative" },
        { label: "Online Social Deduction Game", href: "/online-social-deduction-game" },
        { label: "Impostor Game Online", href: "/impostor-game-online" },
        { label: "Games to Play With Friends", href: "/seo/en/games-to-play-with-friends" },
      ]}
    >
      <JsonLd data={itemList} />

      <h2>Quick Picks: The Best Games Like Spyfall</h2>
      <ul>
        <li>
          <strong>Best free online:</strong> Guesshh. It runs in the browser, rooms open with a 6-letter code or QR
          code, and there is no download or account. (It is our game, so weigh that, but it is the closest match to
          Spyfall online.)
        </li>
        <li>
          <strong>Best for big groups:</strong> Guesshh for up to 25 players with more than one spy, or Werewolf and
          Mafia if you have a narrator.
        </li>
        <li>
          <strong>Best at a table:</strong> The Chameleon for quick word rounds, Insider for small groups, or Who Is
          the Spy with nothing but paper.
        </li>
        <li>
          <strong>Best for long strategy nights:</strong> Secret Hitler or The Resistance: Avalon.
        </li>
      </ul>

      <h2>What Makes a Game &ldquo;Like Spyfall&rdquo;?</h2>
      <p>
        In Spyfall, everyone except one player knows the location, and the spy has to work it out from the questions
        people ask. Games in the same family share three things: a hidden role, a discussion where players try to prove
        they are in the know, and a vote at the end.
      </p>
      <p>
        The ones closest to Spyfall are short word games where one player is missing information. Further out are
        team games with secret traitors, which take longer and reward strategy over quick questions. For the genre as a
        whole, see our guide to the <a href="/online-social-deduction-game">online social deduction game</a>.
      </p>

      <h2>Games Like Spyfall Compared</h2>
      <div className="not-prose overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm text-slate-300">
          <thead>
            <tr className="border-b border-white/20 text-white">
              <th className="py-2 pr-3 font-semibold">Game</th>
              <th className="py-2 pr-3 font-semibold">Players</th>
              <th className="py-2 pr-3 font-semibold">Round length</th>
              <th className="py-2 pr-3 font-semibold">Where you play</th>
              <th className="py-2 font-semibold">Twist vs Spyfall</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.game} className="border-b border-white/10 align-top">
                <td className="py-2 pr-3 font-medium text-white">{row.game}</td>
                <td className="py-2 pr-3">{row.players}</td>
                <td className="py-2 pr-3">{row.round}</td>
                <td className="py-2 pr-3">{row.where}</td>
                <td className="py-2">{row.twist}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Player counts for the other games are typical ranges; editions and versions differ, so check the box or app
        before game night.
      </p>

      <h2>11 Games Like Spyfall, One by One</h2>

      <h3>1. Guesshh</h3>
      <p>
        <strong>Players:</strong> 3 to 25. <strong>Round:</strong> a few minutes. <strong>Where:</strong> any modern
        browser on a phone, tablet or computer, or pass-and-play on one device.
      </p>
      <p>
        Everyone except the spy (also called the imposter) sees the same secret word. You ask each other questions,
        then vote. A caught spy gets one guess at the word, and guessing right still wins. The difference from Spyfall:
        a word from a category (Food &amp; Drinks, Movies &amp; TV, Everyday Objects in free games) instead of a
        location, more than one spy for big rooms, an Easy Mode where the spy sees a hint, and a Description Phase
        where each player types a clue first, which helps on a video call. There is no built-in voice chat, so remote
        groups use Zoom, Discord or WhatsApp alongside it. Premium is optional and unlocks 14 more categories.{" "}
        <a href={playUrl("/games-like-spyfall", "inline")} target="_blank" rel="noopener noreferrer">
          Play Guesshh free
        </a>
        .
      </p>
      <p>
        Coming from Spyfall? Our page on <a href="/seo/en/spyfall-alternative">switching from Spyfall to Guesshh</a>{" "}
        maps each Spyfall rule to its Guesshh equivalent and suggests settings for your first game.
      </p>

      <h3>2. The Chameleon</h3>
      <p>
        <strong>Players:</strong> about 3 to 8. <strong>Round:</strong> short. <strong>Where:</strong> physical card
        game.
      </p>
      <p>
        Everyone sees a secret word on a topic grid except the chameleon. Each player gives a one-word clue, then the
        group votes. Different from Spyfall: one clue each instead of open questioning, so rounds are fast and the
        chameleon can still win by guessing the word.
      </p>
      <p>
        Want a Chameleon-style round without the box? See{" "}
        <Link href="/chameleon-game-online">how to play a Chameleon-style game online</Link>.
      </p>

      <h3>3. Insider</h3>
      <p>
        <strong>Players:</strong> about 4 to 8. <strong>Round:</strong> short. <strong>Where:</strong> physical card
        game.
      </p>
      <p>
        A Master and a secret Insider both know the word, and the rest of the group asks yes-or-no questions to guess
        it in time. Then everyone votes on who the Insider was. Different from Spyfall: the hidden player knows the
        answer and is quietly helping, not hunting for it.
      </p>

      <h3>4. Who Is the Spy (Undercover)</h3>
      <p>
        <strong>Players:</strong> about 4 and up. <strong>Round:</strong> short. <strong>Where:</strong> in person
        with paper slips, or through Undercover-style apps.
      </p>
      <p>
        Most players get one word and the spy gets a similar but different one, such as two related foods. Players
        describe their word in turn and vote someone out. Different from Spyfall: in many versions the spy does not
        know they are the spy at first, so everyone has to read the others carefully.
      </p>
      <p>
        For rules, word pairs and how to play it in the browser, read{" "}
        <Link href="/undercover-game-online">Undercover game online</Link>.
      </p>

      <h3>5. Fakin&rsquo; It (Jackbox)</h3>
      <p>
        <strong>Players:</strong> about 3 to 6. <strong>Round:</strong> short. <strong>Where:</strong> a Jackbox
        Party Pack, with phones as controllers; the host needs to own the pack.
      </p>
      <p>
        One player does not see the task (raise your hand, point at someone, hold up fingers) and has to fake it.
        Different from Spyfall: it is about physical reactions in the room rather than questions and answers.
      </p>

      <h3>6. One Night Ultimate Werewolf</h3>
      <p>
        <strong>Players:</strong> about 3 to 10. <strong>Round:</strong> around 10 minutes. <strong>Where:</strong>{" "}
        physical game, with a free companion app that narrates.
      </p>
      <p>
        Everyone gets a role, a single night phase happens with eyes closed, and roles can be swapped. Then the group
        has one discussion and one vote. Different from Spyfall: no secret word, and you may not even be sure of your
        own role by the end.
      </p>

      <h3>7. Werewolf and Mafia</h3>
      <p>
        <strong>Players:</strong> best with larger groups, often 7 or more. <strong>Round:</strong> long, with
        several night and day phases. <strong>Where:</strong> in person with cards or paper; online versions exist.
      </p>
      <p>
        A secret group eliminates everyone else one by one while the town tries to find them. Different from Spyfall:
        players are knocked out over many rounds, and it usually needs a narrator, though some online versions
        automate that role.
      </p>

      <h3>8. Secret Hitler</h3>
      <p>
        <strong>Players:</strong> 5 to 10. <strong>Round:</strong> most of an evening. <strong>Where:</strong>{" "}
        physical game; free browser versions exist.
      </p>
      <p>
        Hidden teams with a political theme pass laws while the fascists try to stay hidden. Different from Spyfall:
        you deduce from votes and policy choices over a long game, not from quick questions.
      </p>

      <h3>9. The Resistance: Avalon</h3>
      <p>
        <strong>Players:</strong> 5 to 10. <strong>Round:</strong> about half an hour or more. <strong>Where:</strong>{" "}
        physical card game.
      </p>
      <p>
        Loyal knights and hidden minions go on missions, and the minions try to make them fail. Special roles such as
        Merlin add more to figure out. Different from Spyfall: team play and voting patterns, and there is no word or
        location to guess.
      </p>

      <h3>10. Among Us</h3>
      <p>
        <strong>Players:</strong> up to about 15. <strong>Round:</strong> roughly 10 to 15 minutes.{" "}
        <strong>Where:</strong> installed app or game on phone, PC or console.
      </p>
      <p>
        Crewmates do tasks on a ship while impostors sabotage and eliminate them, and meetings end in a vote.
        Different from Spyfall: movement and tasks on a map, not conversation alone. If you want the impostor feeling
        with no download, see our <a href="/impostor-game-online">impostor game online</a> guide.
      </p>

      <h3>11. Spyfall (the original)</h3>
      <p>
        <strong>Players:</strong> about 3 to 8. <strong>Round:</strong> short. <strong>Where:</strong> physical card
        game; fan-made web versions exist.
      </p>
      <p>
        Still worth knowing. The original works well in person, and fan-made web versions exist for online play.
        Their features vary, so try one before you invite everyone.
      </p>

      <h2>Which Game Like Spyfall Should You Pick?</h2>
      <ul>
        <li>
          <strong>You want to start in under a minute, for free:</strong> Guesshh, in the browser.
        </li>
        <li>
          <strong>You have 10 or more players:</strong> Guesshh (up to 25, with several spies) or Werewolf and Mafia.
        </li>
        <li>
          <strong>You are playing over a video call:</strong> Guesshh with the Description Phase on.
        </li>
        <li>
          <strong>You liked The Chameleon:</strong> Who Is the Spy, Insider or Guesshh.
        </li>
        <li>
          <strong>You liked Secret Hitler:</strong> The Resistance: Avalon or One Night Ultimate Werewolf.
        </li>
        <li>
          <strong>You are around a table:</strong> The Chameleon, Insider or One Night Ultimate Werewolf.
        </li>
      </ul>
      <p>
        Not set on a spy game? Our <a href="/party-games-for-groups">party games for groups</a> list covers drawing,
        word and team games sorted by group size, and{" "}
        <a href="/blog/how-to-host-game-night">how to host a game night</a> helps you plan the rest of the evening.
      </p>
    </SeoPageLayout>
  )
}
