import React from "react";
import { Download } from "lucide-react";
import { openGame } from "@/games/manifest";
import SEO from "../SEO";
import SectionCard, { type CardTheme } from "./SectionCard";

// ArcZero announces itself in its own palette, not the site's phosphor tokens.
// Deliberate — see CLAUDE.md. Only the card *structure* is shared.
const ARCZERO_THEME: CardTheme = {
  accent: '#44aaff',
  border: 'rgba(68, 170, 255, 0.4)',
  background: 'rgba(10, 10, 15, 0.92)',
  fontFamily: '"Courier New", monospace',
  titleTracking: '0.15em',
  body: 'rgba(255, 255, 255, 0.7)',
  dim: 'rgba(255, 255, 255, 0.5)',
};

// The four classics are pygame games built for the browser with pygbag in the
// games repo; vercel.json forwards /games/<slug>/ to its deployment. Every card shares ArcZero's type and its
// dark, see-through card; each game keeps its identity through its accent
// colour and a faint texture (chalk smudge, ruled paper, brushed steel, LCD
// pixels). Text colours were checked against the card for WCAG AA contrast.
const GAME_FONT = '"Courier New", monospace';

interface Game {
  slug: string;
  title: string;
  eyebrow: string;
  tagline: string;
  description: string;
  facets: string;
  theme: CardTheme;
}

// built in the games repo (build.py --apk) and attached to its latest release
const APK_RELEASES = "https://github.com/NiruddeshJatra/games/releases/latest/download";

const GAMES: Game[] = [
  {
    slug: "arczero",
    title: "ARCZERO",
    eyebrow: "ORIGINAL",
    tagline: "physics-based missile interception",
    description:
      "a two-minute physics puzzle disguised as an arcade reflex game. you read a falling parabola, launch a rising one, and meet them in the air — one shot at a time, one second of commitment at a time.",
    facets: "10 levels · daily challenge · leaderboards · endless mode",
    theme: ARCZERO_THEME,
  },
  {
    slug: "tic-tac-toe",
    title: "TIC TAC TOE",
    eyebrow: "CLASSIC · REDONE",
    tagline: "chalkboard edition",
    description:
      "the first game anyone learns, on a blackboard in chalk. the 3x3 grid for two, and bigger boards for three or four players where you need four in a row.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#f3e7a1",
      border: "rgba(243, 231, 161, 0.35)",
      background: "rgba(22, 40, 33, 0.86)",
      pattern:
        "radial-gradient(ellipse at 18% 12%, rgba(236, 233, 222, 0.08), transparent 45%), radial-gradient(ellipse at 85% 85%, rgba(236, 233, 222, 0.06), transparent 40%)",
      fontFamily: GAME_FONT,
      titleTracking: "0.12em",
      body: "rgba(236, 233, 222, 0.85)",
      dim: "rgba(236, 233, 222, 0.62)",
    },
  },
  {
    slug: "dots-and-boxes",
    title: "DOTS & BOXES",
    eyebrow: "CLASSIC · REDONE",
    tagline: "notebook edition",
    description:
      "the back-of-the-notebook game from school. draw a line, close a box, take another turn. the grid grows with the number of players.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#a0baff",
      border: "rgba(160, 186, 255, 0.35)",
      background: "rgba(22, 28, 52, 0.86)",
      pattern:
        "linear-gradient(to right, transparent 10px, rgba(255, 110, 110, 0.25) 10px, rgba(255, 110, 110, 0.25) 11px, transparent 11px), repeating-linear-gradient(to bottom, transparent 0 21px, rgba(160, 186, 255, 0.07) 21px 22px)",
      fontFamily: GAME_FONT,
      titleTracking: "0.12em",
      body: "rgba(244, 242, 232, 0.85)",
      dim: "rgba(244, 242, 232, 0.62)",
    },
  },
  {
    slug: "guess-the-number",
    title: "GUESS THE NUMBER",
    eyebrow: "CLASSIC · REDONE",
    tagline: "safe-cracker edition",
    description:
      "a number from 1 to 100 is locked in the safe. take turns turning the dial; every guess narrows the range for everyone. crack it first, three times, to win.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#e0b860",
      border: "rgba(224, 184, 96, 0.38)",
      background: "rgba(30, 34, 42, 0.88)",
      pattern:
        "linear-gradient(to bottom, rgba(224, 184, 96, 0.08), transparent 35%), repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.025) 0 1px, transparent 1px 3px)",
      fontFamily: GAME_FONT,
      titleTracking: "0.08em",
      body: "rgba(236, 230, 214, 0.85)",
      dim: "rgba(236, 230, 214, 0.62)",
    },
  },
  {
    slug: "snake",
    title: "SNAKE",
    eyebrow: "CLASSIC · REDONE",
    tagline: "pocket lcd edition",
    description:
      "the old phone game on a green screen, now with up to four snakes on one board. last snake moving wins. online, everyone plays live on the same board.",
    facets: "2-4 snakes · vs computer · live online · ratings",
    theme: {
      accent: "#acd66e",
      border: "rgba(172, 214, 110, 0.35)",
      background: "rgba(18, 28, 12, 0.88)",
      pattern:
        "repeating-linear-gradient(0deg, rgba(172, 214, 110, 0.05) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(172, 214, 110, 0.05) 0 1px, transparent 1px 4px)",
      fontFamily: GAME_FONT,
      titleTracking: "0.2em",
      body: "rgba(214, 232, 186, 0.85)",
      dim: "rgba(214, 232, 186, 0.62)",
    },
  },
];

// the pygame classics have android apps; arczero doesn't
const ANDROID = new Set(["tic-tac-toe", "dots-and-boxes", "guess-the-number", "snake"]);

const GamesContent = () => {
  // Every game opens through the same portal ArcZero uses: a scramble into
  // "<game> standby", then the game's own page.
  const play = (game: Game) => (e: React.MouseEvent) => {
    // a new-tab or new-window click keeps the link's own behaviour
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openGame(game.slug);
  };

  return (
  <>
    <SEO
      title="games — niruddeshjatra"
      description="games i built. arczero is a physics-based missile interception puzzle. plus four classics redone for up to four players, online."
      path="/games"
    />
  <div className="animate-fade-in font-mono max-w-xl lg:max-w-5xl mx-auto px-4 py-6 pb-16 sm:pb-4 text-foreground/85">
    <div className="pl-2 mb-6">
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>games/</p>
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>things i made that you can play.</p>
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>each one is its own world, with its own look.</p>
    </div>

    <div className="text-phosphor-dim text-sm mt-10 mb-2 font-mono">// play</div>
    <p className="pl-2 text-phosphor-dim text-xs font-mono leading-relaxed mb-5 max-w-xl">
      the four classics are made in python with pygame. the first visit
      downloads the game engine (about 10 mb), so give it a moment; after that
      they start fast.
    </p>

    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {GAMES.map((game) => (
        <SectionCard
          key={game.slug}
          eyebrow={game.eyebrow}
          title={game.title}
          tagline={game.tagline}
          description={game.description}
          facets={game.facets}
          cta="▶ PLAY"
          href={`/games/${game.slug}/`}
          onClick={play(game)}
          ariaLabel={`play ${game.title.toLowerCase()}`}
          theme={game.theme}
          titleSize="clamp(1.35rem, 4vw, 1.85rem)"
          playable
          fill
          corner={ANDROID.has(game.slug) && (
            // a 44px tap area (the mobile minimum) around a smaller 30px drawn box
            <a
              href={`${APK_RELEASES}/${game.slug}.apk`}
              aria-label={`download ${game.title.toLowerCase()} for android`}
              title="android app (.apk)"
              className="group/apk -mr-[7px] -mb-[3px] flex items-center justify-center w-11 h-11 focus-visible:outline-none"
              style={{ color: game.theme?.accent }}
            >
              <span
                className="flex items-center justify-center w-[30px] h-[30px] border rounded-[2px] transition-[filter] duration-150 group-hover/apk:brightness-150 group-focus-visible/apk:ring-1"
                style={{ borderColor: game.theme?.accent }}
              >
                <Download size={14} aria-hidden="true" />
              </span>
            </a>
          )}
        />
      ))}
    </div>

    <div className="text-phosphor-dim text-sm mt-10 mb-4 font-mono">// in development</div>

    <div className="pl-2 mb-4 opacity-70">
      <p className="text-phosphor-dim text-sm font-mono mb-1">
        word-grid (codename)
      </p>
      <p className="text-phosphor-dim text-xs font-mono leading-relaxed">
        a classic paper-and-pencil word game from childhood, redone.
        in head only for now.
      </p>
    </div>

    <div className="text-phosphor-dim text-sm mt-10 mb-3 font-mono">// the rule</div>

    <div className="pl-2">
      <p className="text-foreground/85 text-sm leading-relaxed mb-4 pr-12 sm:pr-2">
        every game is its own world. its own repo, its own visual
        language. this page is the doorway.
      </p>
    </div>
  </div>
  </>
  );
};

export default GamesContent;
