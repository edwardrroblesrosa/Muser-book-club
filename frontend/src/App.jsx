import './App.css';
import BookCard from './components/BookCard.jsx';

function App() {
    return (
        <div className="app">

            <header className="navbar">
                <h1>musr.</h1>

                <nav>
                    <a href="#bookshelf">My Bookshelf</a>
                </nav>
            </header>

            <main>
                <section className="hero">
                    <h1>Welcome to Musr</h1>
                    <p>Fighting Illiteracy One Book At a Time.</p>
                </section>

                <section className="bookshelf" id="bookshelf">
                    <h2>My Bookshelf</h2>

                    <div className="book-grid">
                        <BookCard
                            title="Animal Farm"
                            author="George Orwell"
                        />

                        <BookCard
                            title="Project Hail Mary"
                            author="Andy Weir"
                        />
                    </div>
                </section>
            </main>

        </div>
    );
}

export default App;