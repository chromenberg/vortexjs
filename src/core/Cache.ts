import type { VortexJS } from "../vortexjs/VortexJS.js";
import { Base } from "./BaseClass.js";
import { Collection } from "./Collection.js";

export type CachedItem<T> = {
	age: string; // time when the item was inserted into the cache
	store: T;
};

class Cache<K, V> {
	private data: Collection<K, CachedItem<V>>;
	constructor() {
		this.data = new Collection();
	}

	public get(key: K): V | undefined {
		return this.data.get(key)?.store;
	}

	public has(key: K): boolean {
		return this.data.has(key);
	}

	public sweep() {
		
	}
}

type SweeperOpts = {
	interval: number; // cache sweep interval in minutes
	size:     number;
	ttl: 			number;
}



class Sweeper<K, V> extends Base {
	private interval: number;
	private size: number;
	private ttl: number;
	private cache: Cache<K, V>;
	constructor(client: VortexJS, cache: Cache<K, V>, opts: SweeperOpts) {
		super(client);
		
		this.interval = (opts.interval ?? 10) * 60; // minutes * 60
		this.size 		= opts.size;
		this.ttl = opts.ttl;
		
		this.cache = cache;
	}
	
	public run() {
		
	}
}

class TtlCache extends Cache {
	
}