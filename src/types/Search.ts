import type { RawPlayer } from "./Player.js";

// when you search a player, the friendship_status is actually just status
// another classic example of "why the fuck did halo make that design choice"
// this api sucks...
export type UserSearchResult = Pick<RawPlayer, "id" | "username" | "friendship_status">;