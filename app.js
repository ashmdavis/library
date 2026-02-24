let storedBooks = JSON.parse(localStorage.getItem("books"));
let myLibrary = Array.isArray(storedBooks) ? storedBooks : [];

let editMode = false;
let bookBeingEdited = null;
let currentRating = 0;

// library loaded at the beginning of page refresh
displayLibrary();

// book demos are only loaded into local storage once, avoiding duplication at page refresh
if (myLibrary.length === 0) {
    bookDemo();
    localStorage.setItem("books", JSON.stringify(myLibrary));
} else {
    console.log("Loaded existing books.");
}

// Constructor book function
function Book(title, author, pages, read, bookCover, bookRating) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.bookCover = bookCover;
    this.bookRating = bookRating;
    this.id = crypto.randomUUID(); // each book gets a unique ID
}

const openBookForm = document.getElementById("open-book-form");
const cancelBookForm = document.getElementById("cancel-form");
const bookFormPopUp = document.getElementById("modal");
const DEFAULT_COVER = "https://rhbooks.com.ng/wp-content/uploads/2022/03/book-placeholder.png"

// opens "add book" form as a pop up window
openBookForm.addEventListener("click", () => {
    bookFormPopUp.classList.add("open");
});
// closes "add book" form as a pop up window
cancelBookForm.addEventListener("click", () => {
    bookFormPopUp.classList.remove("open");
});

// take user form submission input and submit information into Book object literal
const bookFormSubmission = document.querySelector(".book-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.querySelector("#title").value.trim();
    const author = document.querySelector("#author").value.trim();
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").value;
    const bookCover = document.querySelector("#cover").value.trim() || DEFAULT_COVER;
    const bookRating = currentRating;

    if (!titleInput.validity.valid || !authorInput.validity.valid) {
        showError();
        event.preventDefault();
        return;
    }
    else if (!titleInput.validity.valid && !authorInput.validity.valid) {
        showError();
        event.preventDefault();
        return;
    }

    if (!editMode && event.submitter.value === "submit") {
        // add new book as long as submit button is clicked
        const newBook = new Book(title, author, pages, read, bookCover, bookRating);
        addBookToLibrary(newBook);

    } else {
        const index = myLibrary.findIndex(book => book.id === bookBeingEdited);
        // edits an existing book
        if (index !== -1) {
            myLibrary[index].title = title;
            myLibrary[index].author = author;
            myLibrary[index].pages = pages;
            myLibrary[index].read = read;
            myLibrary[index].bookCover = bookCover;
            myLibrary[index].bookRating = bookRating;
        }
        editMode = false;
        bookBeingEdited = null;
    }

    // reset book form
    event.target.reset();
    // reset star rating
    currentRating = 0;
    updateStarDisplay(document.querySelectorAll("#ratings span"), currentRating);
    // close form pop up
    bookFormPopUp.classList.remove("open");
    // update header to add book state
    document.querySelector("#form-header").innerText = "Add New Book";
    // add new book to local storage
    localStorage.setItem("books", JSON.stringify(myLibrary));
    displayLibrary();
});

// store book form submission into the myLibrary array
function addBookToLibrary(newBook) {
    myLibrary.push(newBook);
}

function displayLibrary() {
    const libraryContainer = document.querySelector(".library-container");
    libraryContainer.innerHTML = "";

    myLibrary.forEach((book) => {
        // book container
        const libraryCard = document.createElement("div");
        libraryCard.classList.add("library-card")
        libraryCard.dataset.id = book.id;
        libraryContainer.appendChild(libraryCard);
        expandBookCard(libraryCard);

        // information about the book
        const libraryBookInfo = document.createElement("div");
        libraryBookInfo.id = "library-card-info";
        libraryBookInfo.innerHTML = `<div><span>${book.title}</span><br>${book.author}<br>${book.pages} pages</div>`
        libraryCard.appendChild(libraryBookInfo);

        //display star rating for each book
        const ratingDisplay = document.createElement("div");
        ratingDisplay.classList.add("book-rating");
        // determine full and empty stars
        const fullStars = book.bookRating ? parseInt(book.bookRating) : 0;
        const emptyStars = 5 - fullStars;
        // build visual star rating
        ratingDisplay.innerHTML = "&#9733;".repeat(fullStars) + `<span class="empty">` + "&#9733;".repeat(emptyStars) + "</span>";
        libraryBookInfo.appendChild(ratingDisplay);

        // container displaying expanded view elements
        expandedCardContainer = document.createElement("div")
        expandedCardContainer.id = "expanded-card-container";
        libraryBookInfo.appendChild(expandedCardContainer);

        // display user read status tag base on input
        const readStatus = document.createElement("div");
        readStatus.id = "read-status";
        expandedCardContainer.appendChild(readStatus);
        displayReadStatusTag(readStatus, book);

        // book cover art
        const libraryBookCover = document.createElement("div");
        libraryBookCover.innerHTML = `<img src="${book.bookCover}" alt="${book.title} book cover">`
        libraryBookCover.id = "library-book-cover";
        libraryCard.appendChild(libraryBookCover);

        // expanded view button container
        const cardButtonContainer = document.createElement("div");
        expandedCardContainer.appendChild(cardButtonContainer);
        cardButtonContainer.id = "card-button-controls";

        // close expanded view button
        const closeActiveCard = document.createElement("button");
        closeActiveCard.id = "close-active-card";
        closeActiveCard.classList.add("card-ui-buttons");
        closeActiveCard.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>`
        cardButtonContainer.appendChild(closeActiveCard);
        closeBookCard(closeActiveCard, libraryCard);

        // delete book button
        const bookDeleteButton = document.createElement("button");
        bookDeleteButton.id = "delete-book";
        bookDeleteButton.classList.add("card-ui-buttons");
        bookDeleteButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>`
        cardButtonContainer.appendChild(bookDeleteButton);
        deleteBook(bookDeleteButton, book);

        // edit book button
        const editCardButton = document.createElement("button");
        editCardButton.id = "edit-card";
        editCardButton.classList.add("card-ui-buttons");
        editCardButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h357l-80 80H200v560h560v-278l80-80v358q0 33-23.5 56.5T760-120H200Zm280-360ZM360-360v-170l367-367q12-12 27-18t30-6q16 0 30.5 6t26.5 18l56 57q11 12 17 26.5t6 29.5q0 15-5.5 29.5T897-728L530-360H360Zm481-424-56-56 56 56ZM440-440h56l232-232-28-28-29-28-231 231v57Zm260-260-29-28 29 28 28 28-28-28Z"/></svg>`
        cardButtonContainer.appendChild(editCardButton);
        editBook(editCardButton, book);
    });
}

function deleteBook(bookDeleteButton, book) {
    bookDeleteButton.addEventListener("click", () => {
        let result = confirm("Are you sure you want to delete this book? This can not be undone.")
        if (result === false) {
            return;
        } else {
            myLibrary = myLibrary.filter(libraryCard => libraryCard.id !== book.id);
            localStorage.setItem("books", JSON.stringify(myLibrary));
            displayLibrary();
        }
    });
}

function editBook(editCardButton, book) {
    editCardButton.addEventListener("click", () => {

        editMode = true;
        bookBeingEdited = book.id;

        // prefill form field with already existing information
        document.querySelector("#title").value = book.title;
        document.querySelector("#author").value = book.author;
        document.querySelector("#pages").value = book.pages;
        document.querySelector("#read").value = book.read;
        document.querySelector("#cover").value = book.bookCover;

        bookFormPopUp.classList.add("open");
        document.querySelector("#form-header").innerText = "Edit Book";
        currentRating = book.bookRating || 0;
        updateStarDisplay(document.querySelectorAll("#ratings span"), currentRating);
    });
}

function displayReadStatusTag(readStatus, book) {
    if (book.read === "read") {
        readStatus.classList.add("read");
        readStatus.innerText = "Read";

    } else if (book.read === "to read") {
        readStatus.classList.add("not-read");
        readStatus.innerText = "To Read";

    } else if (book.read === "unfinished") {
        readStatus.classList.add("did-not-finish");
        readStatus.innerText = "Unfinished";
    }
}

function starRating() {
    const stars = document.querySelectorAll("#ratings span");

    stars.forEach((star) => {
        star.addEventListener("click", (e) => {
            currentRating = parseInt(e.target.dataset.value);

            // Highlight all stars up to the clicked one
            updateStarDisplay(stars, currentRating);
        });

        // highlight temporarily on hover
        star.addEventListener("mouseover", (e) => {
            const hoverValue = parseInt(e.target.dataset.value);
            updateStarDisplay(stars, hoverValue);
        });

        // restore actual rating when mouse leaves
        star.addEventListener("mouseleave", () => {
            updateStarDisplay(stars, currentRating);
        });
    });
}

function updateStarDisplay(stars, value) {
    stars.forEach((s, index) => {
        s.classList.toggle("active", index < value);
    });
}

starRating();

function expandBookCard(libraryCard) {
    libraryCard.addEventListener("click", function () {
        libraryCard.classList.add("expanded");
    });

    // if click outside of active card, remove class
    document.addEventListener("click", e => {
        if (!libraryCard.contains(e.target)) {
            libraryCard.classList.remove("expanded");
        }
    });
}

function closeBookCard(closeActiveCard, libraryCard) {
    closeActiveCard.addEventListener("click", () => {
        setTimeout(() => {
            libraryCard.classList.remove("expanded");
        }, 50);
    });
}

// book demos
function bookDemo() {
    const theHungerGames = new Book("The Hunger Games", "Suzanne Collins", "384", "read", "https://m.media-amazon.com/images/I/71un2hI4mcL._SL1500_.jpg", 4);
    const twilight = new Book("Twilight", "Stephenie Meyer", "416", "read", "https://m.media-amazon.com/images/I/61hnjkhSdcL._SL1500_.jpg", 2);
    const theHobbit = new Book("The Hobbit", "J.R.R Tolkien", "300", "to read", "https://m.media-amazon.com/images/I/712cDO7d73L._SL1500_.jpg");

    myLibrary.push(theHungerGames);
    myLibrary.push(twilight);
    myLibrary.push(theHobbit)

    displayLibrary();
}

// FORM VALIDATION //
const titleInput = document.querySelector("#title");
const titleError = document.querySelector("#title + span.error");

const authorInput = document.querySelector("#author");
const authorError = document.querySelector("#author + span.error");

titleInput.addEventListener("input", () => {
    if (titleInput.validity.valid) {
        titleError.textContent = "";
        titleError.className = "error";
    } else {
        showError();
    }
});

authorInput.addEventListener("input", () => {
    if (authorInput.validity.valid) {
        authorError.textContent = "";
        authorError.className = "error";
    } else {
        showError();
    }
});

function showError() {
    if (titleInput.validity.valueMissing) {
        titleError.textContent = "You need to enter a book title";
        titleError.className = "error active";
    }
    if (authorInput.validity.valueMissing) {
        authorError.textContent = "You need to enter an author name";
        authorError.className = "error active";
    }   
}