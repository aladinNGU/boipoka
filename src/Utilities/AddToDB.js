const getStoredBook = () => {
  const storeBookString = localStorage.getItem("readlist");
  if (storeBookString) {
    const storedBookData = JSON.parse(storeBookString);
    return storedBookData;
  } else {
    return [];
  }
};

const addToStoredDB = (id) => {
  const storedBookData = getStoredBook();
  if (storedBookData.includes(id)) {
    alert("Data already exist");
  } else {
    storedBookData.push(id);
    // console.log(storedBookData);
    const data = JSON.stringify(storedBookData);
    localStorage.setItem("readlist", data);
  }
};

export { addToStoredDB, getStoredBook };
