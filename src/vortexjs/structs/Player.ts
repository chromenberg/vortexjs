import type { RawPlayer, Status } from "@type/Player.js";
import type { VortexJS } from "../VortexJS.js";
import { Base } from "@core/BaseClass.js";
import { PlayerManager } from "../managers/Players.js";
import type { PartialPlayer } from "./partial/Player.js";
import type { ID } from "@type/BaseTypes.js";
import type { FriendManager } from "../managers/Friends.js";

export class Player extends Base {
	// i do not care about users changing stuff right now
	public readonly name: string;
	public readonly id: ID;
	public readonly previousNames?: string[];
	public bio: string;

	public friends?: FriendManager;
	public followers?: Player[];
	public following?: Player[];

	public visits: number;
	public status?: Status;
	public created?: Date;
	public lastOnline?: Date;

	private _friends?: PartialPlayer[];
	
	constructor(client: VortexJS, player: RawPlayer) {
		super(client);

		this.name = player.username;
		this.id = player.id;
		// TODO: groups should link to a group manager
		// this.groups =

		// Friends returns partial data and is only gathered when requested
		// friends should be empty until fetch is ran, where it gets the partial friends
		// then the full friend can be constructed
		this.friends = this.client.friends;
		// this.followers =
		// this.following =

		this.visits = player.visits;
		this.bio = player.bio;
	}
}