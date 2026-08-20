const DB_NAME = "entriesDB";
const STORE_NAME = "entries";

const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;
      db.createObjectStore(STORE_NAME, { autoIncrement: true });
    };

    request.onsuccess = (event: any) => resolve(event.target.result);
    request.onerror = (error) => reject(error);
  });
};

const updateCount = async (count: number) => {
  try {
    openDB()
      .then((db: any) => {
        const transaction = db.transaction(STORE_NAME, "readwrite");
        const store = transaction.objectStore(STORE_NAME);

        return store.get(1);
      })
      .then(() => {
        console.log("update function running-----------");

        // If there's no record, initialize with a count of 0
        openDB().then((db: any) => {
          const transaction = db.transaction(STORE_NAME, "readwrite");
          const store = transaction.objectStore(STORE_NAME);
          const request = store?.getAll();
          request.onsuccess = (event: any) => {
            const data = event.target.result;
            console.log({ data });

            if (data?.length) {
              store.clear();
              store.add({ count });
            } else {
              store.add({ count: 1 });
            }
          };
        });
      });
  } catch (error) {
    console.error("Error replacing data:", error);
  }
};

const getCount = async () => {
  try {
    const db: any = await openDB();
    const transaction = db.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = (event: any) => {
        const data = event.target.result;
        resolve(data);
      };
      request.onerror = (error: any) => reject(error);
    });
  } catch (error) {
    console.error("Error opening database:", error);
  }
};
export { updateCount, getCount };
