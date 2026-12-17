import type { ID } from "@type/BaseTypes.js";
import type { RawPlayer } from "../../types/Player.js";
import { Player } from "../structs/Player.js";
import type { VortexJS } from "../VortexJS.js";
import { CachedManager } from "./CachedManager.js";

// TODO(raine): No longer inherit cachedmanager as its methods can cause some weirdness with the manager
export class PlayerManager extends CachedManager<ID, Player> {
	constructor(parent: VortexJS) {
		super(parent);
	}

	protected override _build(data: RawPlayer): Player {
		return new Player(this.client, data);
	}
	protected override _fetch(id: number): Promise<RawPlayer> {
		return this.api.getUser(id);
	}
	
	public getPlayerById(id: number) {
		return this.fetch(id);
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
		
					this.fetch(data[0]?.id)
						.then(user => res(user));
				}).catch(err);
		});
	}
}

// NOTE(raine): for a players friends, this can just WeakRef the player in the playermanager i guess, so we dont store more data
export class WeakPlayerManager { };