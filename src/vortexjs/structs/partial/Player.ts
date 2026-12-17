import { Base } from "../../../core/BaseClass.js";
import type { RawFriend } from "../../../types/Player.js";
import type { VortexJS } from "../../VortexJS.js";
import { readonly } from "@deco/Mutability.js";

@readonly
export class PartialPlayer extends Base {
	public readonly id: number;
	public readonly name: string;
	public readonly status: string;
	constructor(client: VortexJS, data: RawFriend) {
		super(client);
		this.id = data.id;
		this.name = data.username;
		this.status = data.online_status;
	}

	/**
	 * Fetches the complete data of the player, this class should be discarded afterwards
	 */
	public async fetch() {
		
	}
}