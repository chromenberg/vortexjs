export type WithID<T> = T & Indexed; 

/**
 * Represents any data type that can be identified using an ID
 */
export interface Indexed {
	id: ID;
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

export type If<Condition, TrueType, FalseType> = Condition extends true
  ? TrueType
  : FalseType;

export type Constructor = new (...args: any[]) => {}
export type ID = number;