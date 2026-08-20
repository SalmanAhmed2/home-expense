const DB_NAME = "reviewsDB";
const STORE_NAME = "reviews";

const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;
      db.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
    };

    request.onsuccess = (event: any) => resolve(event.target.result);
    request.onerror = (error) => reject(error);
  });
};

const addReview = (
  review: any,
  setLoading: any,
  setBmName: any,
  setIsCustomer: any,
  setAgeGender: any,
  setRate: any,
  setIsSubmit: any,
  // setDetecting: any
) => {
  return openDB().then((db: any) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const req = store.add(review);
    req.onsuccess = () => {
      setTimeout(() => {
        setLoading(false);
        setBmName();
        setRate(0);
        setIsCustomer("");
        setAgeGender({ age: 0, gender: "" });
        setIsSubmit(true);
        // setDetecting(true);
        // message.success("Review submitted successfully!");
      }, 1000);
      setTimeout(() => {
        setIsSubmit(false);
        // window.location.reload()
      }, 5000);
    };
  });
};
const clearReviews = () => {
  return openDB().then((db: any) => {
    return new Promise((resolve: any, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = (error: any) => reject(error);
    });
  });
};
const getReviews = () => {
  return openDB().then((db: any) => {
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = (event: any) => resolve(event.target.result);
      request.onerror = (error: any) => reject(error);
    });
  });
};
export { addReview, getReviews, clearReviews };
