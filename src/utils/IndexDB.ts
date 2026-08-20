const openDatabase = (STORE_NAME: string, DB_VERSION: number) => {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open("ManagerData", DB_VERSION);

    request.onerror = (event: any) => {
      console.error("Error opening indexedDB:", event.target.error);
      reject(event.target.error);
    };

    request.onsuccess = (event: any) => {
      const db = event.target.result; 
      
      resolve(db);
    };

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;      
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    };
  });
};
const replaceData = async (
  data: any,
  STORE_NAME: string,
  DB_VERSION: number
) => {
  try {
    const db: any = await openDatabase(STORE_NAME, DB_VERSION);
    const transaction = db.transaction([STORE_NAME], "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    await store.clear(); // Clear existing data
    await store.add(data); // Add new data

    console.log("Data replaced successfully.");
  } catch (error) {
    console.error("Error replacing data:", error);
  }
};

const getData = async (STORE_NAME: string, DB_VERSION: number) => {
  try {    
    const db: any = await openDatabase(STORE_NAME, DB_VERSION);
    const transaction = db.transaction([STORE_NAME], "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    return new Promise((resolve, reject) => {
      request.onsuccess = (event: any) => {
        const data = event.target.result;
        resolve(data);
      };

      request.onerror = (event: any) => {
        console.error("Error getting data:", event.target.error);
        reject(event.target.error);
      };
    });
  } catch (error) {
    console.error("Error opening database:", error);
  }
};

export { replaceData, getData, openDatabase };
