# MediaShelf

MediaShelf is a small project built with React and TypeScript.

The app lets users manage books and movies, add new items, mark them as finished, and search by title.

I used `useState` to manage the app data, `useEffect` for `localStorage` and loading, and `useRef` for input focus and storing the last added item.

The app uses a generic `GenericList<T>` component for both books and movies.

The data is saved in `localStorage`, so it stays after refreshing the page.

I also added conditional rendering for loading, empty lists, and no search results.

No `any` type is used in the project.
