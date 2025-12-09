import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utilities/AddToDB";

const BookDetails = () => {
  // const id = useParams();
  // destructuring of object {id: '2'}
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  console.log(singleBook);
  const { bookName, image } = singleBook;

  const handleMarkAsRead = (id) => {
    // Store Id
    // Where to store (get data by JOSN.parse)
    // array or collection
    // if book already exist, show a alert
    // if the book not exist then push in the collection or array
    // set the data in the local storage (set data by JSON.stringify)
    addToStoredDB(id);
  };
  return (
    <div>
      <h1>Book Details</h1>
      <img className="w-56 h-96" src={image} alt="" />
      <h3>{bookName}</h3>
      <button onClick={() => handleMarkAsRead(id)} className="btn btn-info m-2">
        Mark as Read
      </button>
      <button className="btn btn-success m-2">Add to Wishlist</button>
    </div>
  );
};

export default BookDetails;
