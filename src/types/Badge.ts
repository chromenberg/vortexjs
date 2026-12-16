import type { Maybe, Named } from "./BaseTypes.js";
import type { Game } from "./Game.js";

export interface Badge extends Named {
	description: Maybe<string>;
	icon: Maybe<string>;
	rarity: number;
	game: Game;
	awardedAt: number;
}