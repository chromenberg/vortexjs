import { PlayerManager } from "./managers/Players.js";
import { API } from "./rest/API.js";

export class VortexJS {
	#token: string;
	#api: API;
	public players: PlayerManager;
	constructor(token?: string) {
		this.#token = token ?? "";
		this.#api = new API(this);
		this.players = new PlayerManager(this);
	}

	get api(): API {
		return this.#api;
	}

	get token(): string {
		return this.#token;
	}


}
