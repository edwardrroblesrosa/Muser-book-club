function AddBookForm({ onAddBook }) {

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        const book = {
            title: formData.get("title").trim(),
            author: formData.get("author").trim(),
            genre: formData.get("genre").trim(),
            ISBN: formData.get("ISBN").trim()
        };

        if (!book.title || !book.author) {
            return;
        }

        onAddBook(book);
        form.reset();
    }

    return (
        <section className="add-book-section">
            <h2>Add a Book</h2>

            <form className="add-book-form" onSubmit={handleSubmit}>

                <label>
                    Book Title
                    <input name="title" type="text" required />
                </label>

                <label>
                    Author
                    <input name="author" type="text" required />
                </label>

                <label>
                    Genre
                    <input name="genre" type="text" />
                </label>

                <label>
                    ISBN
                    <input name="ISBN" type="text" />
                </label>

                <button type="submit">
                    + Add to Bookshelf
                </button>

            </form>
        </section>
    );
}

export default AddBookForm;