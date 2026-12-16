import type { RawPlayer, Status } from "../../types/Player.js";
import type { VortexJS } from "../VortexJS.js";
import { Base } from "../../core/BaseClass.js";

export class Player extends Base {
	// i do not care about users changing stuff right now
	public readonly name: string;
	public readonly id: number;
	public readonly previousNames?: string[];
	public bio: string;

	public friends?: Player[];
	public followers?: Player[];
	public following?: Player[];

	public visits: number;
	public status?: Status;
	public created?: Date;
	public lastOnline?: Date;
		
	constructor(client: VortexJS, player: RawPlayer) {
		super(client);

		this.name = player.username;
		this.id = player.id;
		// TODO: groups should link to a group manager
		// this.groups =
		
		// this.friends   =
		// this.followers =
		// this.following =

		this.visits = player.visits;
		this.bio = player.bio;
	}
}