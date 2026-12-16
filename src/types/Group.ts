import type { Maybe, Named } from "./BaseTypes.js";
import type { IPlayer } from "./Player.js";

export interface Group extends Named {
	// NOTE(raine): Im so used to Odin syntax i spent 10 minutes wondering why []Player; didnt work
	description: Maybe<string>;
	memberCount: number;
	members: IPlayer[];
	owner: IPlayer;
	roles: [];
	iconHash: string;
}

export interface RawPlayerGroup extends Named {
	member_count: number;
	// if false then we have to find the user that owns it later
	is_owner: boolean; 
	icon_version: Maybe<string>;
}