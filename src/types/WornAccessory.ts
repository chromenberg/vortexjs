import type { Accessory, AccessorySlot } from "./Accessory.js";

export interface WornAccessory {
	accessoryType: AccessorySlot;
	accessory: Accessory;
}