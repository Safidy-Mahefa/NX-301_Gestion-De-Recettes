# NX-301: Gestion de Recettes

A small web app created as an exercise in JavaScript array and object manipulation. The goal of this project is to practice working with dynamic arrays, objects, and DOM manipulation while building a simple recipe management system. The interface is built with Bootstrap for a clean and responsive look.

## What is this project

NX-301 is a **recipe management tool** where users can add, view, modify, and delete recipes. Each recipe contains a title, description, ingredients, preparation steps, and optionally an image. This project is specifically designed as a **learning exercise for working with JavaScript arrays and objects**.

Example:

- Add a new recipe with title "Pasta Carbonara".
- List of recipes dynamically updated on the page.
- Edit or remove recipes using buttons on each card.

## Features

- Add a new recipe (title, image, description, ingredients, preparation steps).  
- Modify an existing recipe directly in the UI.  
- Delete recipes from the list.  
- Display recipes in a responsive card layout using Bootstrap.  
- Fully client-side, with dynamic DOM updates.  
- Simple, readable JavaScript code suitable for learning and experimentation.

## Usage

1. Open `index.html` in a web browser.  
2. Fill the form to add a new recipe.  
3. Click "Add Recipe" to save it to the list.  
4. Use the "Edit" or "Delete" buttons to manage existing recipes.  

If you want to run a lightweight local server for development:  
- From a terminal in the project folder, you can run a simple server:  
  - Python 3: `python -m http.server 8000`  
  - Then open `http://localhost:8000` in your browser.

## How it works (high level)

- Recipes are stored in a **JavaScript array of objects**.  
- Adding a recipe pushes a new object to the array and updates the DOM.  
- Editing a recipe modifies the corresponding object and re-renders the list.  
- Deleting a recipe removes it from the array using `splice` and updates the display.  
- All UI updates are handled dynamically with JavaScript and event listeners.

## Files

- `index.html` — Main UI markup and form.  
- `script.js` — JavaScript logic for managing recipes, handling form submissions, edits, deletions, and DOM updates.  
- `style.css` — Optional styles and Bootstrap overrides.  
- `README.md` — This file.

## Customization

- To change the visual style, edit `style.css` or override Bootstrap classes.  
- To add new fields or functionalities, modify the `recipe` object structure and update the rendering functions in `script.js`.  
- You can also enhance the UX with modal forms, search, filtering, or sorting of recipes.

## Notes

- This project is intentionally kept simple and focused on **practicing arrays, objects, and DOM manipulation in JavaScript**.  
- Bootstrap is used to make it responsive and visually neat without extra CSS overhead.  

Enjoy experimenting with recipes and using this project as a **JavaScript learning exercise**!
