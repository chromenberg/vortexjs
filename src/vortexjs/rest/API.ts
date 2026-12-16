import axios from "axios";
import type { VortexJS } from "../VortexJS.js";
import type { RawPlayer } from "../../types/Player.js";
import type { UserSearchResult } from "../../types/Search.js";

const baseURL = "https://playvortex.io";
const baseRoute = baseURL + "/api";

function didFail() {
	
}
export class API {
	#config: any = {};
	#client: VortexJS;
	constructor(client: VortexJS) {
		this.#client = client;
	}

	setUserAgent(agent: string): this {
		this.#config.agent = agent;
		return this;
	}
	
	get config(): any {
		return this.#config;
	}
	
	async get(route: string) {
		return new Promise((res, err) => {
			axios.get(baseRoute+route, {
				// httpsAgent: this.config.agent,
				headers: {
					"Authorization": this.#client.token,
					"User-Agent": this.config.agent,
				} 
			}).then(data => {
					res(data.data);
				})
				.catch(data => {
					if (data.response) {
						console.log("error occurred");
					}
					err();
				});
		});
	}

	initCatalog() {
		return this.get("/catalog/init");
	}

	catalogItem(id: number) {
		return this.get(`/catalog/item/${id}`);
	}

	catalogItemListings(id: number) {
		return this.get(`/catalog/item/${id}/listings`);
	}

	/**
	 * Returns the users being followed by someone
	 * @param id - target user id
	 */
	userFollowing(id: number) {
		return this.get(`/following/${id}`);
	}

	userFriends(id: number) {
		return this.get(`/friends/${id}`);
	}

	userFollowers(id: number) {
		return this.get(`/followers/${id}`);
	}

	getUserThumbnail(id: number) {
		return this.get(`/assets/thumbnails/${id}`);
	}

	getUserGroups(id: number) {
		return this.get(`/groups/user/${id}`);
	}

	getGroupMembers(id: number) {
		return this.get(`/groups/${id}/members`)
	}

	getGroups() {
		return this.get(`/groups`);
	}

	getUser(id: number): Promise<RawPlayer> {
		return this.get(`/users/${id}`) as Promise<RawPlayer>;
	}

	getUserOutfit(id: number) {
		return this.get(`/users/${id}/outfit`);
	}

	searchUser(name: string): Promise<UserSearchResult[]> {
		return this.get(`/users/search?q=${name}`) as Promise<UserSearchResult[]>;
	}
}