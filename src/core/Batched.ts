export type BatchedItem<T> = {
	cb: T;
	ctx?: Object;
};

export type ConstructorBatchItem = BatchedItem<VoidFunction> | VoidFunction;

export class Batched {
	private data: BatchedItem<VoidFunction>[] = [];
	constructor(cbs?: ConstructorBatchItem[]) {
		cbs?.forEach(this.add);
	}

	public async runAsync() {
		for await (const item of this.data) {
			item.cb.call(item.ctx);
		};
	}
	
	public run() {
		for (const item of this.data) {
			item.cb.call(item.ctx);
		};
	}

	public add(item: ConstructorBatchItem) {
		if (typeof item === "function") {
			this.data.push(Batched.toBatchedItem(item));
		} else {
			this.data.push(item);
		}
	}
	
	static toBatchedItem<I>(item: I, ctx?: Object): BatchedItem<I>  {
		return {
			cb: item,
			ctx: Object
		};
	} 

	*[Symbol.iterator]() {
		for (const item of this.data) {
			yield item;
		}
	}

	async *[Symbol.asyncIterator]() {
		for (const item of this.data) {
			yield await item; 
		}
	}
}