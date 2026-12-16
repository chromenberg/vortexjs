import type { Named } from "./BaseTypes.js";

export enum AccessorySlot {
	
}

/**
 * An accessory that is sold within the catalog
 */
export interface Accessory extends Named {
	description: string;
};

