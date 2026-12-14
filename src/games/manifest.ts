import type { PortalDestination } from "@/components/PortalLoader";
import { firePortal } from "@/hooks/useLoader";

/** Every playable game, in the order the sidebar and the /games page show them.
 *  A game is a section "games/<slug>"; opening it plays its portal, then leaves
 *  the SPA for the game's own page at /games/<slug>/. */
export const GAMES: ReadonlyArray<{ slug: string; destination: PortalDestination }> = [
  { slug: "arczero", destination: "> arczero standby" },
  { slug: "tic-tac-toe", destination: "> tic tac toe standby" },
  { slug: "dots-and-boxes", destination: "> dots & boxes standby" },
  { slug: "guess-the-number", destination: "> guess the number standby" },
  { slug: "snake", destination: "> snake standby" },
];

export const gameSection = (slug: string) => `games/${slug}`;

/** The game a section opens, or undefined if the section is not a game. */
export const gameForSection = (section: string) =>
  GAMES.find((g) => gameSection(g.slug) === section);

export function openGame(slug: string) {
  const game = GAMES.find((g) => g.slug === slug);
  if (!game) return;
  firePortal({
    destination: game.destination,
    sessionKey: `ncs_portal_seen_${slug}`,
    onComplete: () => {
      window.location.href = `/games/${slug}/`;
    },
  });
}
