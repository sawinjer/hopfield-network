import { useEffect, useRef, useState } from "react";
import init, { generate_network } from "../../pkg";

const dbName = "cache";
const tableName = "memmories";

type Memmory = { name: string; data: Uint8Array };

export const useMemmories = () => {
	const [memmories, setMemmories] = useState<Memmory[]>([]);
	const network = useRef<number[][] | undefined>(undefined);

	const onMemmoriesChange = (memmories: Memmory[]) => {
		setMemmories(memmories);
		network.current = generate_network(
			memmories[0].data.length,
			mergeUint8Arrays(memmories.map((memmory) => memmory.data)),
		);
		openDB().then(async (db) => {
			const store = db
				.transaction(tableName, "readwrite")
				.objectStore(tableName);
			const keysRequest = store.getAllKeys();
			keysRequest.onsuccess = async () => {
				for (const key of keysRequest.result) {
					await new Promise((res) => {
						store.delete(key).onsuccess = res;
					});
				}

				for (const memmory of memmories) {
					await new Promise((res) => {
						store.add(memmory.data, memmory.name).onsuccess = res;
					});
				}
			};
		});
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: <yes>
	useEffect(() => {
		openDB().then(async (db) => {
			const store = db
				.transaction(tableName, "readonly")
				.objectStore(tableName);

			const keysRequest = store.getAllKeys();
			keysRequest.onsuccess = async () => {
				const memmories: Memmory[] = [];
				for (const key of keysRequest.result) {
					const memmory = await new Promise<Memmory>((res) => {
						const req = store.get(key);
						req.onsuccess = () => {
							res({ name: key as string, data: req.result });
						};
					});

					memmories.push(memmory);
				}

				init().then(() => {
					network.current = generate_network(
						memmories[0].data.length,
						mergeUint8Arrays(memmories.map((memmory) => memmory.data)),
					);
				});
				setMemmories(memmories);
			};
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return { memmories, setMemmories: onMemmoriesChange, network } as const;
};

function openDB() {
	return new Promise<IDBDatabase>((res) => {
		const DBOpenRequest = window.indexedDB.open(dbName, 1);
		DBOpenRequest.onupgradeneeded = () => {
			DBOpenRequest.result.createObjectStore(tableName);
		};
		DBOpenRequest.onsuccess = () => {
			res(DBOpenRequest.result);
		};
	});
}

function mergeUint8Arrays(arrays: Uint8Array[]) {
	const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
	const result = new Uint8Array(totalLength);

	let offset = 0;
	for (const arr of arrays) {
		result.set(arr, offset);
		offset += arr.length;
	}

	return result;
}
