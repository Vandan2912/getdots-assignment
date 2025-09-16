import SearchBar from "./components/search-bar";

export default function Home() {
  return (
    <main className="p-6 min-h-screen bg-gray-100 flex justify-center items-center" style={{ fontFamily: "Bari sans" }}>
      <SearchBar />
    </main>
  );
}
