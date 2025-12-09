import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../Utilities/AddToDB";
import Book from "../Books/Book";

const ReadList = () => {
  const [readList, setReadList] = useState([]);
  const [sort, setSort] = useState("");
  const data = useLoaderData();
  //   console.log(data);

  useEffect(() => {
    const storedBooksData = getStoredBook();
    const convertedStoreBooks = storedBooksData.map((id) => parseInt(id));
    // console.log(convertedStoreBooks);
    const myReadList = data.filter((book) =>
      convertedStoreBooks.includes(book.bookId)
    );
    setReadList(myReadList);
  }, []);

  const handleSort = (type) => {
    setSort(type);
    if (type === "pages") {
      const sortedByPage = [...readList].sort(
        (a, b) => a.totalPages - b.totalPages
      );
      setReadList(sortedByPage);
    }
    if (type === "ratings") {
      const sortedByRatings = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortedByRatings);
    }
  };

  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">Sort By: {sort ? sort : ""}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={() => handleSort("pages")}>Pages</a>
          </li>
          <li>
            <a onClick={() => handleSort("ratings")}>Rates</a>
          </li>
        </ul>
      </details>
      <Tabs>
        <TabList>
          <Tab>My read list</Tab>
          <Tab>My wishlist</Tab>
        </TabList>

        <TabPanel>
          <h2>My Read List: {readList.length}</h2>
          <div className="flex flex-wrap">
            {readList.map((book) => (
              <Book key={book.bookId} book={book}></Book>
            ))}
          </div>
        </TabPanel>
        <TabPanel>
          <h2>My whish list</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;
