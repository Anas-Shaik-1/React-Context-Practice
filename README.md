# Context API mini projects and Learnings

In this project i made the Theme toggler using tailwindcss and react mainly using the Context API

## Key learnings

-   Peer is used in the tailwind to style the siblings like `peer` is given to the element where you want to apply styling and `peer-focus:outline-non`
-   For adding the dark theme the tailwind had a small problem `@custom-variant dark (&:where(.dark, .dark *));` solved by adding this to index.css this will apply styling if the classes changed
-   Also added the theme in localstorage to save the client choice

## Project Preview

![Dark Mode](images/dark-mode-preview.png)
![Light text](images/light-mode-preview.png)
