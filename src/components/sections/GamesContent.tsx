import React from "react";
import { firePortal } from "@/hooks/useLoader";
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

// The four classics are pygame games built for the browser with pygbag and
// served from public/games/<slug>/. Each card wears its game's own look.
const CLASSICS: {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  facets: string;
  theme: CardTheme;
}[] = [
  {
    slug: "tic-tac-toe",
    title: "TIC TAC TOE",
    tagline: "chalkboard edition",
    description:
      "the first game anyone learns, on a blackboard in chalk. the 3x3 grid for two, and bigger boards for three or four players where you need four in a row.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#f3e7a1",
      border: "rgba(236, 233, 222, 0.35)",
      background: "#25332e",
      fontFamily: '"Comic Sans MS", "Segoe Print", cursive',
      titleTracking: "0.08em",
      body: "rgba(236, 233, 222, 0.8)",
      dim: "rgba(236, 233, 222, 0.55)",
    },
  },
  {
    slug: "dots-and-boxes",
    title: "DOTS & BOXES",
    tagline: "notebook edition",
    description:
      "the back-of-the-notebook game from school. draw a line, close a box, take another turn. the grid grows with the number of players.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#262c46",
      border: "rgba(38, 44, 70, 0.35)",
      background: "#f8f6ee",
      fontFamily: '"Segoe Print", "Comic Sans MS", cursive',
      titleTracking: "0.06em",
      body: "rgba(38, 44, 70, 0.85)",
      dim: "rgba(38, 44, 70, 0.6)",
    },
  },
  {
    slug: "guess-the-number",
    title: "GUESS THE NUMBER",
    tagline: "safe-cracker edition",
    description:
      "a number from 1 to 100 is locked in the safe. take turns turning the dial; every guess narrows the range for everyone. crack it first, three times, to win.",
    facets: "2-4 players · vs computer · online with a room code · ratings",
    theme: {
      accent: "#d4ac58",
      border: "rgba(212, 172, 88, 0.4)",
      background: "#1c2128",
      fontFamily: '"Trebuchet MS", sans-serif',
      titleTracking: "0.08em",
      body: "rgba(236, 230, 214, 0.8)",
      dim: "rgba(236, 230, 214, 0.5)",
    },
  },
  {
    slug: "snake",
    title: "SNAKE",
    tagline: "pocket lcd edition",
    description:
      "the old phone game on a green screen, now with up to four snakes on one board. last snake moving wins. online, everyone plays live on the same board.",
    facets: "2-4 snakes · vs computer · live online · ratings",
    theme: {
      accent: "#222e1a",
      border: "rgba(34, 46, 26, 0.45)",
      background: "#acc67e",
      fontFamily: '"Courier New", monospace',
      titleTracking: "0.2em",
      body: "rgba(34, 46, 26, 0.85)",
      dim: "rgba(34, 46, 26, 0.6)",
    },
  },
];

const GamesContent = () => {
  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    firePortal({
      destination: "> arczero standby",
      sessionKey: "ncs_portal_seen_arczero",
      onComplete: () => {
        window.location.href = "/games/arczero/";
      },
    });
  };

  return (
  <>
    <SEO
      title="games — niruddeshjatra"
      description="games i built. arczero is a physics-based missile interception puzzle. plus four classics redone for up to four players, online."
      path="/games"
    />
  <div className="animate-fade-in font-mono max-w-xl mx-auto px-4 py-6 pb-16 sm:pb-4 text-foreground/85">
    <div className="pl-2 mb-6">
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>games/</p>
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>things i made that you can play.</p>
      <p className="text-sm mb-1"><span className="text-phosphor">&gt; </span>each one is its own world, deployed separately.</p>
    </div>

    <div className="text-phosphor-dim text-sm mt-10 mb-4 font-mono">// deployed</div>

    <SectionCard
      eyebrow="DEPLOYED"
      title="ARCZERO"
      tagline="physics-based missile interception"
      description="a two-minute physics puzzle disguised as an arcade reflex game. you read a falling parabola, launch a rising one, and meet them in the air — one shot at a time, one second of commitment at a time."
      facets="10 levels · daily challenge · leaderboards · endless mode"
      cta="▶ PLAY"
      href="/games/arczero/"
      onClick={handlePlayClick}
      ariaLabel="play arczero"
      theme={ARCZERO_THEME}
    />

    <div className="text-phosphor-dim text-sm mt-10 mb-2 font-mono">// classics, redone</div>
    <p className="pl-2 text-phosphor-dim text-xs font-mono leading-relaxed mb-4">
      made in python with pygame. the first visit downloads the game engine
      (about 10 mb), so give it a moment; after that they start fast.
    </p>

    {CLASSICS.map((game) => (
      <SectionCard
        key={game.slug}
        eyebrow="PLAYABLE"
        title={game.title}
        tagline={game.tagline}
        description={game.description}
        facets={game.facets}
        cta="▶ PLAY"
        href={`/games/${game.slug}/`}
        ariaLabel={`play ${game.title.toLowerCase()}`}
        theme={game.theme}
      />
    ))}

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
