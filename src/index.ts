import { VortexJS } from "./vortexjs/VortexJS.js";

const client = new VortexJS();
client.api.setUserAgent("VortexJS: 0.0.1 (CacheNotImplemented)");

const playerById   = await client.players.get(103023);
const playerByName = await client.players.getPlayerByName("evapink");

console.log(playerById);
console.log(playerByName);
