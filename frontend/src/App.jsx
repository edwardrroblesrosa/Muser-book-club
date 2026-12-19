import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router';

import './App.css';
import Bookshelf from './pages/Bookshelf.jsx';
import ReadingLog from './pages/ReadingLog.jsx';

function App() {

    const [books, setBooks] = useState([
        { id: 1, title: "Animal Farm", author: "George Orwell" },
        { id: 2, title: "Project Hail Mary", author: "Andy Weir" },
        { id: 3, title: "Heated Rivalry", author: "Rachel Reid" },
        { id: 4, title: "1984", author: "George Orwell" },
        { id: 5, title: "The Alchemist", author: "Paulo Coelho" },
        { id: 6, title: "Dune", author: "Frank Herbert" }
    ]);

    function addBook(book) {
        setBooks(previousBooks => [
            { ...book, id: crypto.randomUUID() },
            ...previousBooks
        ]);
    }

    return (
        <div className="app">

            <header className="navbar">
                <h1>biblio.</h1>

                <nav>
                    <NavLink to="/">My Bookshelf</NavLink>
                    <NavLink to="/reading-log">Reading Log</NavLink>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Bookshelf
                                books={books}
                                onAddBook={addBook}
                            />
                        }
                    />

                    <Route
                        path="/reading-log"
                        element={<ReadingLog />}
                    />
                </Routes>
            </main>

        </div>
    );
}

export default App;