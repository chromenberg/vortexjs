import { VortexJS } from "./vortexjs/VortexJS.js";

const client = new VortexJS({
	sweep: {
		interval: 0.5
	},
	agent: "VortexJS: 0.0.1 (CacheNotImplemented)"
});

const player = await client.players.getPlayerByName("evapink");
await client.players.getPlayerByName("evapink");
await client.players.getPlayerByName("evapink");
await client.players.getPlayerByName("evapink");
await client.players.getPlayerByName("evapink");

client.players.get(1);

console.log(player);
