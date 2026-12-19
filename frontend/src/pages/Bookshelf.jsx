import { useRef } from 'react';

import BookCard from '../components/BookCard.jsx';
import AddBookForm from '../components/AddBookForm.jsx';

function Bookshelf({ books, onAddBook }) {

    const carouselRef = useRef(null);

    function scrollBooks(direction) {
        const carousel = carouselRef.current;

        carousel.scrollBy({
            left: direction * carousel.clientWidth
        });
    }

    return (
        <>
            <section className="hero">
                <h1>Welcome to biblio</h1>
                <p>Fighting Illiteracy One Book At a Time.</p>
            </section>

            <AddBookForm onAddBook={onAddBook} />

            <section className="bookshelf">

                <div className="section-heading">
                    <h2>My Bookshelf</h2>

                    <div className="carousel-controls">
                        <button
                            aria-label="Previous books"
                            onClick={() => scrollBooks(-1)}
                        >
                            &larr;
                        </button>

                        <button
                            aria-label="Next books"
                            onClick={() => scrollBooks(1)}
                        >
                            &rarr;
                        </button>
                    </div>
                </div>

                <div className="book-grid" ref={carouselRef}>
                    {books.map((book) => (
                        <BookCard
                            key={book.id}
                            title={book.title}
                            author={book.author}
                            genre={book.genre}
                        />
                    ))}
                </div>

            </section>
        </>
    );
}

export default Bookshelf;