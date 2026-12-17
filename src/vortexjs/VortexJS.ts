import { Batched } from "../core/Batched.js";
import { FriendManager } from "./managers/Friends.js";
import { PlayerManager } from "./managers/Players.js";
import { API } from "./rest/API.js";

export type VortexJSOpts = Partial<{
	sweep: Partial<{
		interval: number,
		ttl: number,
		size: number,
	}>,
	agent: string,
}>

export class VortexJS {
	public sweepers: {
		batch: Batched;
		managed: {};
		run: () => void;
	}
	#token: string;
	#api: API;
	public players: PlayerManager;
	
	/**
	 * @private - internal use for player friend data. do not use
	 */
	public friends: FriendManager;
	constructor(opts?: VortexJSOpts) {
		const batch = new Batched();
		this.sweepers = {
			batch: batch,
			managed: {},
			run: () => {
				console.log("[Cache] Beginning cache sweep");
				batch.run();
			},
		};
		
		this.#token = "";
		this.#api = new API(this);
		this.#api.setUserAgent(opts?.agent ?? "VortexJS v0.0.2");
		this.friends = new FriendManager(this);
		this.players = new PlayerManager(this);

		const interval = (opts?.sweep?.interval ?? 10) * 60 * 1000;
		console.log(`[Cache] Sweep interval is ${interval/1000} seconds`);
		setInterval(this.sweepers.run, interval);
	}

	get api(): API {
		return this.#api;
	}

	get token(): string {
		return this.#token;
	}


}
