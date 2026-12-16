import type { Maybe, Named } from "./BaseTypes.js";
import type { Group } from "./Group.js";

export enum Status {
	Offline,
	Online,
	InStudio,
}

export interface IPlayer extends Named {
	description: Maybe<string>;
	groups: Group[];

	// API sends partial player data (id, name, status)
	// Thats fine... But it should be converted to Player info as soon as possible
	// If needed we can lazily create the player type though
	friends:   IPlayer[]; 
	followers: IPlayer[];
	following: IPlayer[];

	visits: number;
	
	status: Status;
	created: Date;
	lastOnline: Date;
}

export interface RawPlayer extends Named {
	username: string;
	previous_usernames: string[];
	bio: string;

	friend_count: number;
	follower_count: number;
	following_count: number;

	visits: number;

	friendship_status: string;
	follow_status: string;
	online_status: string;
	
	created_at: string;
	last_seen: string;

	// jesus fucking christ why doesnt halo use an array of bools at least
	// even if it would "waste pointers" you chose to use python. its not going to cause any performance drop at all
	is_deleted: boolean;
	is_staff: boolean;
	is_moderator: boolean;
	is_booster: boolean;
	is_content_creator: boolean;
	is_developer: boolean;

	shirt_id: Maybe<number>;
}

// rawfriend is just a really stripped down version of player
export type RawFriend = Pick<RawPlayer, "id" | "username" | "online_status">; 