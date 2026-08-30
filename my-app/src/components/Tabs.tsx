interface TabsProps {
    active: "books" | "movies";
    onChange : (tab: "books" | "movies") => void;
    booksCount: number
    moviesCount: number

}

const Tabs = ({active, onChange, booksCount, moviesCount}: TabsProps) => {
  return (
    <div>
        <button onClick={() => onChange("books")}>Books {moviesCount}</button>
        <button onClick={() => onChange("movies")}>Movies {booksCount}</button>
    </div>
  )
}

export default Tabs