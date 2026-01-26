# 📚 Book Library Tracker

This library tracker was created in response to a project presented by The Odin Project. The project came with some requirement but still comes with some creative freedom. As someone who reads a lot of books and keeps track of them, I approached this project as a way to make my own dream library tracker. I kept it minimal yet still effective.

Check out the live demo [here](https://ashmdavis.github.io/library/).

**Built With:** 
- `JavaScript`
- `CSS`
- `HTML5`

## Project Requirements

- Store object literal book objects inside an array.
- Each book object should genereate it's own unique id.
- Write a function that loops through the array and displays each book.
- Create a form allowing users to input new book information.
- Use DOM elements to add a delete button and read status toggle on each book display.

## 📢 Features

- Add new books to library.
- Delete books from library.
- Edit already existing books.
- Add custom book cover art.
- Mark books with read status tags (**read**, **to read**, **unfinished**).
- Give books a star rating. 🌟
- Books saved through `localStorage`

## 🔍 The Process

- I started off by making the book object, the array, and the function that adds to the array. This was key to get done first because it's the basic foundation of the project.
- Next, I created a loop function that will create containers for each object in the array and append them to a library container.
- Once I got that to work, I made a rough sketch of how the ui would be layed out. This was important to do in the early stages because I would be relying a lot on DOM elements to create each of those buttons and containers.
- Each book object got its own delete and edit button which was made possible with the loop function. The unique id on each object made it possible to know which button is linked to which book object.
- The form input was not as complicated as expected. I was able to get the value from each input and set them equal to the respective object key.
- After I got all the requirements done, I decided to add a few ow my own features to make it feel a bit more personal. To get everything to work, it took a lot of time and researsh.

## 💡 What I Learned

This project was the most challenging because there were a lot of things that I've never done before. I had to really practice a lot of problem solving and plan out how elements would be interacted with. 

### 💻 Browser `localHistory`

- I've tried `localHistory` once before but this is the first time I've gotten it to work properly. 

### 📂 Functions and Code Organization

- I have a bit of writing an insane amount of code into one function. It reduce legibiltity and made it difficult to keep track of what was going what. I cleaned up the code by appropriately moving snippets into their own function. My code became more maintainable and added reusability.

### 📎 ACTUALLY Reading Browser Console

- With all the different features I've added, naturally things would clash and code will break. This project really taught me to read my browser console and fix bugs based on exactly what it says. A lot of time could have been saved just for a lot of simple fixes.
- The console tells all and does not lie.

## 📷 Preview

https://github.com/user-attachments/assets/ee57f23a-69ac-45e8-8f9b-a68baaf5e031
