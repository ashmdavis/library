const myLibrary = [];

// Constructor book function
function Book(title, author, pages, read, bookCover) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.bookCover = bookCover;
    this.id = crypto.randomUUID(); // each book gets a unique ID
    this.info = function () {
        return `<span>${title}</span><br>${author}<br>${pages} pages<br>${read}`
    }
}

// book demos
function bookDemo() {
    const theHungerGames = new Book("The Hunger Games", "Suzanne Collins", "384", "Read", "https://m.media-amazon.com/images/I/71un2hI4mcL._SL1500_.jpg");
    const twilight = new Book("Twilight", "Stephenie Meyer", "416", "Read", "https://m.media-amazon.com/images/I/61hnjkhSdcL._SL1500_.jpg");
    const theHobbit = new Book("The Hobbit", "J.R.R Tolkien", "300", "Not Read", "https://m.media-amazon.com/images/I/712cDO7d73L._SL1500_.jpg");

    myLibrary.push(theHungerGames);
    myLibrary.push(twilight);
    myLibrary.push(theHobbit)
    displayLibrary();
}
bookDemo();

// take user form submission input and submit information into Book object literal
const bookFormSubmission = document.querySelector(".book-form").addEventListener("submit", function (event) {
    event.preventDefault();

    if (event.submitter.value === "submit") {
        const title = document.querySelector("#title").value.trim();
        const author = document.querySelector("#author").value.trim();
        const pages = document.querySelector("#pages").value;
        const read = document.querySelector("#read").value;
        const bookCover = document.querySelector("#cover").value.trim();

        const newBook = new Book(title, author, pages, read, bookCover);

        addBookToLibrary(newBook);
        displayLibrary();
    }  

    event.target.reset();
    bookFormPopUp.classList.remove("open");
});

// store book form submission into the myLibrary array
function addBookToLibrary(newBook) {
    myLibrary.push(newBook);
}

function displayLibrary() {
    const libraryContainer = document.querySelector(".library-container");
    libraryContainer.innerHTML = "";

    myLibrary.forEach((book) => {
        const libraryCard = document.createElement("div");
        libraryCard.id = "library-card";
        libraryContainer.appendChild(libraryCard);

        const libraryBookInfo = document.createElement("div");
        libraryBookInfo.id = "library-card-info";
        libraryBookInfo.innerHTML = book.info();
        libraryCard.append(libraryBookInfo);

        const libraryBookCover = document.createElement("div");
        libraryBookCover.innerHTML = `<img src="${book.bookCover}" alt="${book.title} book cover">`
        libraryBookCover.id = "library-book-cover";
        libraryCard.appendChild(libraryBookCover);
    });
}

const openBookForm = document.getElementById("open-book-form");
const cancelBookForm = document.getElementById("cancel-form");
const bookFormPopUp = document.getElementById("modal");

openBookForm.addEventListener("click", () => {
    bookFormPopUp.classList.add("open");
});
cancelBookForm.addEventListener("click", () => {
    bookFormPopUp.classList.remove("open");
});


