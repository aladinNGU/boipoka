import { Link } from "react-router";

const Book = ({ book }) => {
  const { bookName, image, author, bookId, rating, totalPages } = book;
  return (
    <Link to={`/bookDetails/${bookId}`}>
      <div className=" w-64 border p-10 rounded-lg m-4">
        <h1>{bookName}</h1>
        <h1>{author}</h1>
        <img className="w-32 h-48" src={image} alt="" />
        <h3>Total Pages: {totalPages}</h3>
        <p>Rating: {rating}</p>
      </div>
    </Link>
  );
};

export default Book;
