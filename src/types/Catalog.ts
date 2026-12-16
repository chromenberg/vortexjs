import type { Named } from "./BaseTypes.js";

export interface CatalogItem extends Named {
	description: string;
	price: number;
}