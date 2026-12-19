import { useRef } from 'react';
import BookCard from '../components/BookCard.jsx';

function Bookshelf() {

    const carouselRef = useRef(null);

    const scrollBooks = (direction) => {
        const carousel = carouselRef.current;

        carousel.scrollBy({
            left: direction * carousel.clientWidth
        });
    };

    const books = [
        { id: 1, title: "Animal Farm", author: "George Orwell" },
        { id: 2, title: "Project Hail Mary", author: "Andy Weir" },
        { id: 3, title: "Heated Rivalry", author: "Rachel Reid" },
        { id: 4, title: "1984", author: "George Orwell" },
        { id: 5, title: "The Alchemist", author: "Paulo Coelho" },
        { id: 6, title: "Dune", author: "Frank Herbert" }
    ];

    return (
        <>
            <section className="hero">
                <h1>Welcome to Musr</h1>
                <p>Fighting Illiteracy One Book At a Time.</p>
            </section>

            <section className="bookshelf">
                <div className="section-heading">
                    <h2>My Bookshelf</h2>

                    <div className="carousel-controls">
                        <button onClick={() => scrollBooks(-1)}
                            aria-label="Previous books">
                            &larr;
                        </button>

                        <button onClick={() => scrollBooks(1)}
                            aria-label="Next books">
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
                        />
                    ))}
                </div>
            </section>
        </>
    );
}

export default Bookshelf;