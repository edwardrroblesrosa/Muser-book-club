import BookCard from '../components/BookCard.jsx';

function ReadingLog() {

    const completedBooks = [
        { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
        { id: 2, title: "Of Mice and Men", author: "John Steinbeck" }
    ];

    return (
        <section className="reading-log">

            <h1>My Reading Log</h1>
            <p>Books completed: {completedBooks.length}</p>

            <div className="reading-log-grid">
                {completedBooks.map((book) => (
                    <BookCard
                        key={book.id}
                        title={book.title}
                        author={book.author}
                    />
                ))}
            </div>

        </section>
    );
}

export default ReadingLog;