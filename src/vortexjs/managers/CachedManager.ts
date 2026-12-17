import { Cache, Sweeper } from "../../core/Cache.js";
import type { Named } from "../../types/BaseTypes.js";
import type { VortexJS } from "../VortexJS.js";
import { BaseManager } from "./BaseManager.js";

export class CachedManager<K, V> extends BaseManager {
	protected _cache: Cache<K, V>;
	constructor(client: VortexJS, name?: string) {
		super(client);
		
		this._cache = new Cache();
		const sweeper = new Sweeper(client, this._cache);
		
		this.client.sweepers.batch.add({
			cb: sweeper.run,
			ctx: sweeper,
		});
	}

	protected _build(data: any) {
		throw new Error("build was not implemented in child of CachedManager");
	}

	protected _fetch(id: number) {
		throw new Error("fetch was not implemented in child of CachedManager");
	}
	
	public async fetch(key: K): Promise<V> {
		if (!this._cache.has(key)) {
			console.log(`${key} is not in cache`)
			const player = this._build(await this._fetch(key as number)) as unknown as Named
			this._cache.add(key, player as V);
			
			return this._cache.get(key) as V; // returned as V because this will never be undefined
		}
		console.log(`${key} is in cache`)
		return this._cache.get(key) as V; // also returned as V because this will never be undefined
	}

	public get cache(): Cache<K, V> {
		return this._cache;
	}
}