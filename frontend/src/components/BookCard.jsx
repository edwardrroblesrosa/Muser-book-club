function BookCard({ title, author, genre }) {
    return (
        <div className="book-card">
            <div className="book-details">
                <h3>{title}</h3>
                <p>{author}</p>
            </div>

            <span className="book-genre">
                {genre || "Uncategorized"}
            </span>
        </div>
    );
}

export default BookCard;