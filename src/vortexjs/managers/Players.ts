import type { RawPlayer } from "../../types/Player.js";
import { Player } from "../structs/Player.js";
import type { VortexJS } from "../VortexJS.js";
import { CachedManager } from "./CachedManager.js";

// TODO(raine): No longer inherit cachedmanager as its methods can cause some weirdness with the manager
export class PlayerManager extends CachedManager<string, Player> {
	constructor(parent: VortexJS) {
		super(parent);
	}

	protected override _build(data: RawPlayer): Player {
		return new Player(this.client, data);
	}
	protected override _fetch(id: number): Promise<RawPlayer> {
		return this.api.getUser(id);
	}
	public async get(id: number) {
		return await this.fetch(id.toString());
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
