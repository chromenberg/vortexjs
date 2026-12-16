export type WithID<T> = T & Indexed; 

/**
 * Represents any data type that can be identified using an ID
 */
export interface Indexed {
	id: number;
};

/**
 * Represents any data type that has a name.
 */
export interface Named extends Indexed {
	name: string;
};

/**
 * Declares that type `T` can either be `T` or null; 
 */
export type Maybe<T> = T | null; 