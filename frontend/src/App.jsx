import './App.css';
import { Routes, Route, NavLink } from 'react-router';
import Bookshelf from './pages/Bookshelf.jsx';
import ReadingLog from './pages/ReadingLog.jsx';

function App() {
    return (
        <div className="app">

            <header className="navbar">
                <h1>musr.</h1>

                <nav>
                    <NavLink to="/">My Bookshelf</NavLink>
                    <NavLink to="/reading-log">Reading Log</NavLink>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Bookshelf />} />
                    <Route path="/reading-log" element={<ReadingLog />} />
                </Routes>
            </main>

        </div>
    );
}

export default App;