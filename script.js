document.addEventListener("DOMContentLoaded", function () {

const searchInput = document.getElementById("searchInput");
const books = document.querySelectorAll(".book-card");

searchInput.addEventListener("input", function () {

    const value = this.value.toLowerCase().trim();

    books.forEach(book => {

        const title = book.getAttribute("data-title").toLowerCase();
        const author = book.getAttribute("data-author").toLowerCase();

        if (title.includes(value) || author.includes(value)) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }

    });

});

});