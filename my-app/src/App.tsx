
import { useEffect, useRef, useState } from 'react';
import Tabs from './components/Tabs';
import type { Book, Movie } from "./types";
import AddItemForm from './components/AddItemForm';
import GenericList from './components/GenericList';



function App() {
  const [active, setActive] = useState<"books" | "movies">("books")
  const handleChange = (tab: "books" | "movies") => {
  setActive(tab);
};
const [books, setBooks ] = useState<Book[]>(() => {return JSON.parse(
  localStorage.getItem("books") ?? "[]")})

const [movies, setMovies] = useState<Movie[]>(() => {return JSON.parse(
  localStorage.getItem("movies") ?? "[]"
)})

const [search , setSearch] = useState("")
const searchRef = useRef<HTMLInputElement>(null)
const lastAddRef = useRef<string| null>(null)

useEffect(() => {
  localStorage.setItem("books", JSON.stringify(books))}, [books]
)
useEffect(() => {localStorage.setItem("movies", JSON.stringify
  (movies)
)}, [movies])

useEffect(() => {searchRef.current?.focus()}, [active])

const [loading , setLoading] = useState(true)

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false)
  },1000)
  return () => {
    clearTimeout(timer)
  }
}, [])



function handleAddItem(item: Book| Movie){
  lastAddRef.current = item.title
  if ("author" in item){
    setBooks((prev) => [...prev, item])
  }else{
    setMovies((prev) => [...prev , item])
  }
}

function handleToggle<T extends {id: string ; finished: boolean}>(items: T[] , id: string) : T[]{
  return items.map((item) => 
  item.id === id ? {...item , finished: !item.finished} : item)
 
}

function filterByTitle<T extends {title: string}>(items: T[], search: string): T[]{
return items.filter((item) => item.title.toLowerCase().includes(search.toLowerCase())) 
}

const filteredBooks = filterByTitle(books, search)
const filteredMovies = filterByTitle(movies, search)

const booksEmptyMessage =
  books.length === 0
    ? "No books yet"
    : "No search results";

const moviesEmptyMessage =
  movies.length === 0
    ? "No movies yet"
    : "No search results";

if (loading){
  return <p>...loading</p>
}
  return (
    <>
      <h1>MediaShelf</h1>
      <Tabs active={active} onChange={handleChange} booksCount={books.length} moviesCount={movies.length}/>
      <input type="text" ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} placeholder='Search...'/>
       {active === "books" ? (
        <GenericList<Book>
          items={filteredBooks}
          getKey={(book) => book.id}
          emptyMessage={booksEmptyMessage}
          renderItem={(book) => (
            <> 
            <p>
              {book.title} - {book.author}
            </p>
            <input
            type="checkbox"
            checked={book.finished}
            onChange={() => setBooks(handleToggle(books, book.id))

            }
          
            />
           </> 
          )}/>
          
      
      
  
  ) : (
    <GenericList<Movie> 
    items={filteredMovies}
    getKey={(movie) => movie.id}
    emptyMessage={moviesEmptyMessage}
    renderItem={(movie) => (
      <><p>
        {movie.title} - {movie.director}
      </p>
      <input type="checkbox" checked={movie.finished} onChange={() => setMovies(handleToggle(movies, movie.id))} />
      </>
    )}
    />
  )}
      

      <AddItemForm active={active} onSubmit={handleAddItem}/>

      {lastAddRef.current && (<p> Recently added: {lastAddRef.current}</p>)}
      
     

    </>

  )
}

export default App
