import type { Metadata } from "next"
import { SeoPageLayout } from "@/components/seo-page-layout"
import { JsonLd } from "@/components/json-ld"
import { playUrl } from "@/lib/play-link"

const TITLE = "Group Games Online: Party Games for Small and Large Groups"
const DESCRIPTION =
  "Group games online and in person, sorted by group size: quick picks for small groups and large groups of 10 to 25, a comparison table and tips for video calls."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/party-games-for-groups" },
  openGraph: {
    type: "website",
    siteName: "Guesshh",
    locale: "en_US",
    url: "https://guesshh.com/party-games-for-groups",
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
    q: "What are the best online party games for large groups?",
    a: "For 10 to 25 people on one call, pick a game where everyone joins one shared room. Guesshh fits 3 to 25 players in one room and lets the host add more than one spy. Kahoot-style quizzes and Gartic Phone also handle big rooms. Jackbox works too, though most of its games cap the active players and let everyone else vote as the audience.",
  },
  {
    q: "What are good free group games?",
    a: "The free classics need nothing at all: charades, Two Truths and a Lie, Mafia or Werewolf, Wink Murder and Fishbowl. Online, Guesshh, Gartic Phone and skribbl.io are free to play in a browser, and Kahoot has a free plan with limits.",
  },
  {
    q: "What are fun games to play with a group of people in the same room?",
    a: "Charades, Fishbowl and Mafia or Werewolf work for almost any group. Codenames and Wavelength are good for 4 to 10 people who like teams. Guesshh also works in one room: everyone joins on their own phone, or you pass a single phone around.",
  },
  {
    q: "What are good interactive games for groups on a video call?",
    a: "Choose games where everyone acts on their own device: Guesshh (each player types a clue, then the group discusses and votes), Gartic Phone, skribbl.io and Kahoot. Talking games like Two Truths and a Lie also work on a call with no app at all.",
  },
  {
    q: "What are good party games to play online with friends?",
    a: "Social deduction games such as Guesshh, drawing games such as Gartic Phone and skribbl.io, quiz games such as Kahoot, and the online version of Codenames. Start a call on Zoom, Discord or WhatsApp, open the game in a browser, and share the room link or code in the chat.",
  },
  {
    q: "Are online group games really free?",
    a: "Many have a free version with paid extras. Guesshh is free to play with three word categories and every setting; an optional Premium plan unlocks the other 14 categories. Jackbox requires the host to buy a pack. Check each game for its current pricing.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export default function PartyGamesForGroupsPage() {
  return (
    <SeoPageLayout
      title="Group Games Online and In Person: Party Games for Groups of 3 to 25"
      description="Quick picks for every group size, from a small table of friends to 25 people on a video call, plus no-equipment classics and tips for running a game with a big crowd."
    >
      <JsonLd data={faqJsonLd} />

      <h2>Quick Picks: Group Games by Size and Setting</h2>
      <p>
        Short on time? Start here, then scroll down for details on each game, including fun online group games for
        when your group can&rsquo;t meet in person.
      </p>
      <ul>
        <li>
          <strong>Small group (3–6), same room:</strong> Codenames, Wavelength or Two Truths and a Lie.
        </li>
        <li>
          <strong>Medium group (6–10), same room:</strong> Mafia or Werewolf, Telestrations, Jackbox on a TV.
        </li>
        <li>
          <strong>Large group (10+):</strong> Fishbowl, charades in teams, or Guesshh with two or more spies.
        </li>
        <li>
          <strong>Very large group (16–25):</strong> Guesshh (up to 25 players in one room), Mafia with a moderator, or
          a Kahoot quiz.
        </li>
        <li>
          <strong>Online, on a video call:</strong> Guesshh, Gartic Phone, skribbl.io, Kahoot or Codenames online.
        </li>
        <li>
          <strong>No equipment at all:</strong> charades, Two Truths and a Lie, Mafia or Werewolf, Wink Murder.
        </li>
      </ul>

      <h2>Group Games at a Glance</h2>
      <p>
        Player counts are rough guides for a good game, not hard limits. Pricing and limits for third-party games
        change, so check each one before your event.
      </p>
      <div className="overflow-x-auto">
      <table>
        <thead>
          <tr>
            <th>Game</th>
            <th>Group size</th>
            <th>Setting</th>
            <th>What you need</th>
            <th>Cost</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Guesshh</td>
            <td>3–25</td>
            <td>Same room or video call</td>
            <td>A browser on each phone, or one shared phone</td>
            <td>Free, optional Premium</td>
          </tr>
          <tr>
            <td>Charades</td>
            <td>6+</td>
            <td>Same room or video call</td>
            <td>Nothing (paper slips optional)</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>Two Truths and a Lie</td>
            <td>4–20</td>
            <td>Same room or video call</td>
            <td>Nothing</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>Mafia / Werewolf</td>
            <td>7–20+</td>
            <td>Best in the same room</td>
            <td>A moderator; cards optional</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>Fishbowl</td>
            <td>8–20+</td>
            <td>Same room</td>
            <td>Paper, pens and a bowl</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>Codenames</td>
            <td>4–10</td>
            <td>Same room or online</td>
            <td>Card game, or the official online version</td>
            <td>Card game paid; online version free</td>
          </tr>
          <tr>
            <td>Wavelength</td>
            <td>4–12</td>
            <td>Same room</td>
            <td>The board game</td>
            <td>Paid</td>
          </tr>
          <tr>
            <td>Jackbox Party Pack</td>
            <td>Usually up to 8 players, plus an audience</td>
            <td>Same room (TV) or streamed on a call</td>
            <td>One copy for the host; players use phones</td>
            <td>Host buys a pack</td>
          </tr>
          <tr>
            <td>Gartic Phone</td>
            <td>4+</td>
            <td>Online</td>
            <td>A browser</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>skribbl.io</td>
            <td>3+</td>
            <td>Online</td>
            <td>A browser</td>
            <td>Free</td>
          </tr>
          <tr>
            <td>Kahoot</td>
            <td>Large groups</td>
            <td>Same room or video call</td>
            <td>One shared screen; players use phones</td>
            <td>Free plan with limits</td>
          </tr>
        </tbody>
      </table></div>

      <h2>Group Games for Small Groups (3–6 Players)</h2>
      <p>Small groups can handle more rules and longer turns, because nobody waits long.</p>
      <h3>Codenames</h3>
      <p>
        Two teams, each with a spymaster who gives one-word clues to link several words on the table. Works with 4 to
        about 8, and there is an official free online version for remote play.
      </p>
      <h3>Wavelength</h3>
      <p>
        One player gives a clue to place a hidden target on a scale such as hot to cold, and the team guesses where it
        sits. Easy to learn and good for conversation.
      </p>
      <h3>Two Truths and a Lie</h3>
      <p>
        Each person says three statements about themselves and the group guesses the lie. Perfect for a group that
        doesn&rsquo;t know each other well yet.
      </p>

      <h2>Party Games for Medium Groups (6–10 Players)</h2>
      <p>This is the sweet spot for most party games for groups: enough people for bluffing and teams, few enough
        that everyone gets a turn.</p>
      <h3>Mafia or Werewolf</h3>
      <p>
        A moderator secretly gives a few players the role of Mafia. Each &ldquo;night&rdquo; they pick a victim; each
        &ldquo;day&rdquo; the town debates and votes someone out. Needs at least 7 people to be interesting. One Night
        Ultimate Werewolf is a shorter commercial version that suits 5 to 10.
      </p>
      <h3>Telestrations</h3>
      <p>
        A word, then a drawing of it, then a guess of the drawing, passed around the circle. Gartic Phone is the
        free browser take on the same idea.
      </p>
      <h3>Jackbox Party Pack</h3>
      <p>
        Mini-games on one TV or laptop screen, with phones as controllers. Most games seat up to 8 players, and extra
        people can join as the audience and vote.
      </p>

      <h2>Party Games for Large Groups (10+ Players)</h2>
      <p>
        With 10 or more people, pick games where many players act at once or play in teams, so nobody waits ten
        minutes for a turn.
      </p>
      <h3>Fishbowl</h3>
      <p>
        Everyone writes a few names on slips of paper. Two teams play three rounds with the same slips: describe it,
        then act it out, then give a single word. The rounds get funnier as everyone learns the slips.
      </p>
      <h3>Charades in teams</h3>
      <p>
        Split into two teams and race the clock. Teams keep everyone involved even when one person is acting.
      </p>
      <h3>Guesshh</h3>
      <p>
        A free browser spy game. Everyone gets the same secret word except the spy, who has to bluff. Players ask each
        other questions, then vote. A caught spy still wins by guessing the word. With a large group the host can set
        more than one spy, so suspicion spreads across the room. Everyone joins with a 6-letter code or QR code, or you
        can pass one phone around.{" "}
        <a href={playUrl("/party-games-for-groups", "inline")} target="_blank" rel="noopener noreferrer">
          Open play.guesshh.com
        </a>{" "}
        to try a round.
      </p>

      <h2>Group Games for Very Large Groups (16–25 Players)</h2>
      <p>
        At this size, even short turns add up. The games that hold up are ones where everyone plays at the same time
        or where a moderator keeps things moving.
      </p>
      <ul>
        <li>
          <strong>Guesshh:</strong> up to 25 players in one room, with several spies and a discussion timer you can set
          from 1 to 10 minutes.
        </li>
        <li>
          <strong>Mafia or Werewolf with a moderator:</strong> add more Mafia players and extra roles as the group
          grows.
        </li>
        <li>
          <strong>Kahoot or another quiz:</strong> everyone answers at once on their phone, so size barely matters.
        </li>
        <li>
          <strong>Two Truths and a Lie in small circles:</strong> split into groups of five and swap the best lies
          at the end.
        </li>
      </ul>

      <h2>Same Room vs Group Games Online</h2>
      <h3>In the same room</h3>
      <p>
        Card and no-equipment games shine here, because people can read faces. Phone-based games work too: in Guesshh
        each player joins on their own phone, or you use pass-and-play on a single device.
      </p>
      <h3>Online, on a video call</h3>
      <p>
        For group games online, start the call first (Zoom, Discord, Google Meet or WhatsApp), then open a browser
        game and share the room code or link in the chat. Games where everyone types or draws on their own device work
        best, because people can&rsquo;t all talk at once. Guesshh has no built-in voice chat, so it runs alongside
        your call, and its Description Phase has each player type a clue before the discussion starts.
      </p>
      <p>
        For more browser games your friends can join from a link, see our list of{" "}
        <a href="/io-games-to-play-with-friends">.io games to play with friends</a> and our wider guide to{" "}
        <a href="/seo/en/games-to-play-with-friends">online games to play with friends</a>.
      </p>

      <h2>No-Equipment Group Games Anyone Can Play</h2>
      <ul>
        <li>
          <strong>Charades:</strong> act out a film, book or phrase without speaking while your team guesses.
        </li>
        <li>
          <strong>Two Truths and a Lie:</strong> three statements, one false; the group votes on the lie.
        </li>
        <li>
          <strong>Mafia / Werewolf:</strong> hidden roles, night and day phases, a moderator who runs the story.
        </li>
        <li>
          <strong>Wink Murder:</strong> one secret &ldquo;murderer&rdquo; eliminates people by winking at them; a
          detective tries to spot who.
        </li>
        <li>
          <strong>20 Questions:</strong> one person thinks of something; everyone else has 20 yes-or-no questions to
          find it.
        </li>
      </ul>

      <h2>How to Run a Group Game With a Big Crowd</h2>
      <ol>
        <li>
          <strong>Explain the rules in one minute, then play a practice round.</strong> People learn faster by playing.
        </li>
        <li>
          <strong>Pick one host.</strong> One person creates the room, reads the rules and keeps time.
        </li>
        <li>
          <strong>Keep rounds short.</strong> A timer stops one debate from eating the whole evening. In Guesshh you can
          set the discussion timer from 1 to 10 minutes.
        </li>
        <li>
          <strong>Scale the hidden roles.</strong> More players means more Mafia, or more spies in Guesshh, so the bluffers
          aren&rsquo;t caught in the first minute.
        </li>
        <li>
          <strong>Give eliminated players a job.</strong> Let them watch, keep score or help moderate the next round.
        </li>
        <li>
          <strong>Make it easy for newcomers.</strong> Start with simple words, or use Guesshh&rsquo;s Easy Mode, which
          gives the spy a hint.
        </li>
        <li>
          <strong>Split when it&rsquo;s too big.</strong> If the group is beyond what one game handles, run two rooms
          and swap players between rounds.
        </li>
      </ol>
      <p>
        Planning the whole evening? Our guide on <a href="/blog/how-to-host-game-night">how to host a game night</a>{" "}
        covers the guest list, food and pacing.
      </p>

      <h2>What to Look for in a Group Game</h2>
      <ul>
        <li>
          <strong>Quick setup.</strong> If it takes longer to explain than to play a round, the energy drops.
        </li>
        <li>
          <strong>Room for late arrivals.</strong> Short rounds let new people join at the next round instead of
          waiting for a long game to end.
        </li>
        <li>
          <strong>Everyone plays at once.</strong> Simultaneous turns, teams or a shared vote keep a big group
          involved.
        </li>
        <li>
          <strong>Fits your setting.</strong> Cards and acting games for a living room; browser games for a call where
          everyone is in a different place.
        </li>
        <li>
          <strong>Right for the crowd.</strong> Mixed ages and new groups need simple rules; close friends can handle
          more bluffing and more complex roles.
        </li>
      </ul>

      <h2>Frequently Asked Questions</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Related Guides</h2>
      <ul>
        <li>
          <a href="/blog/how-to-host-game-night">How to host a game night</a>
        </li>
        <li>
          <a href="/io-games-to-play-with-friends">.io games to play with friends</a>
        </li>
        <li>
          <a href="/seo/en/games-to-play-with-friends">Online games to play with friends</a>
        </li>
        <li>
          <a href="/online-social-deduction-game">Online social deduction games</a>
        </li>
      </ul>

      <h2>Try Guesshh With Your Group</h2>
      <p>
        Guesshh runs in any modern browser for 3 to 25 players, with no download and no account. Create a room, share
        the code, and a round takes a few minutes.
      </p>
      <p>
        <a href={playUrl("/party-games-for-groups", "cta")} target="_blank" rel="noopener noreferrer">
          Create a free room and play with your group &rarr;
        </a>
      </p>
    </SeoPageLayout>
  )
}
