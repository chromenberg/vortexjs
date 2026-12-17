export function readonly(constructor: Function) {
	console.log(constructor);
	Object.freeze(constructor);
	Object.freeze(constructor.prototype);
}

export function final(constructor: Function) {
	Object.seal(constructor);
	Object.seal(constructor.prototype);
}