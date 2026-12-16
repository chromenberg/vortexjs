import type { VortexJS } from "../vortexjs/VortexJS.js";
import { Base } from "./BaseClass.js";
import { Collection } from "./Collection.js";

export type CachedItem<T> = {
	age: string; // time when the item was inserted into the cache
	store: T;
};

export class Cache<K, V> {
	private data: Collection<K, CachedItem<V>>;
	constructor() {
		this.data = new Collection();
	}

	public add(key: K, val: V) {
		this.data.set(key, {
			age: Date.now().toString(),
			store: val
		});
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



export class Sweeper<K, V> extends Base {
	private interval: number;
	private size: number;
	private ttl: number;
	private cache: Cache<K, V>;
	constructor(client: VortexJS, cache: Cache<K, V>, opts?: SweeperOpts) {
		super(client);
		console.log("Set up new sweeper");
		this.interval = (opts?.interval ?? 10) * 60; // minutes * 60
		this.size 		= opts?.size ?? 100;
		this.ttl = (opts?.ttl ?? 60) * 60;
		
		this.cache = cache;
	}
	
	public run() {
		
	}
}

