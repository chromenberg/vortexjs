import type { VortexJS } from "../VortexJS.js";

export class Base {
	#client: VortexJS;
	constructor(client: VortexJS) {
		this.#client = client;
	}

	protected get client(): VortexJS {
		return this.#client;
	}
}