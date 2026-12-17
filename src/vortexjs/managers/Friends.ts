import type { ID } from "@type/BaseTypes.js";
import type { VortexJS } from "../VortexJS.js";
import { CachedManager } from "./CachedManager.js";
import { PartialPlayer } from "../structs/partial/Player.js";

/**
 * Stores a link between 2 players being friends,
 * 
 * The contents of this cache should never be sweeped or sweeped infrequently
 *  
 * @extends CachedManager
 */
export class FriendManager extends CachedManager<ID, ID> {
	constructor(client: VortexJS) {
		super(client, false);
	};

	public add(player: ID, friend: ID) {
		const exists = this.cache.get(friend) === player
			|| this.cache.get(player) === friend;

		if (exists) {
			console.log(`${player} and ${friend} are already friends`);
			return;
		}

		this.cache.add(player, friend);
	}

	//@ts-ignore - ignore override being different
	public override async fetch(player: ID): Promise<Player> {
		return this.client.players.fetch(player);
	}
	
	public async load(player: ID): Promise<PartialPlayer[]> {
		const friends = await this.api.userFriends(player);
		
		return friends.map(friend => {
			this.add(player, friend.id);
			return new PartialPlayer(this.client, friend);
		});		
	}
}