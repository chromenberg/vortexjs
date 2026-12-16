import type { Collection } from "../../core/Collection.js";
import type { VortexJS } from "../VortexJS.js";

export class BaseManager<T> {
	// private data: Collection<string, T>;
	protected client: VortexJS;
	protected api: typeof this.client.api;
	
	constructor(client: VortexJS) {
		this.client = client;
		this.api = client.api;
	}
}