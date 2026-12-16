import { Player } from "../structs/Player.js";
import type { VortexJS } from "../VortexJS.js";
import { CachedManager } from "./CachedManager.js";

export class PlayerManager extends CachedManager {
	constructor(parent: VortexJS) {
		super(parent);
	}


	public async get(id: number) {
		return new Player(this.client, await this.api.getUser(id));
	}
	public getPlayerById(id: number) {
		return this.get(id);
	}

	public getPlayerByName(name: string): Promise<Player> {
		return new Promise((res, err) => {
			// comment to show a little bit of seperation so it doesnt look ass
			this.api.searchUser(name)
				.then((data) => {
					if (data.length === 0) {
						err("no players with username: " + name);
						return;
					}
		
					this.get(data[0]?.id)
						.then(user => res(user));
				}).catch(err);
		});
	}
}
