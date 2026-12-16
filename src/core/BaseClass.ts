import type { VortexJS } from "../vortexjs/VortexJS.js";

export class Base {
	#client: VortexJS;
	constructor(client: VortexJS) {
		this.#client = client;
	}

	protected get client(): VortexJS {
		return this.#client;
	}
}