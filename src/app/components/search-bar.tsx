// components/SearchBar.tsx
"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchResult {
  id: number;
  type: "person" | "file" | "folder";
  name: string;
  subText?: string;
  status?: string;
  highlight?: string;
}

const mockResults: SearchResult[] = [
  {
    id: 1,
    type: "person",
    name: "Randall Johnsson",
    status: "Active now",
    highlight: "Rand",
  },
  {
    id: 2,
    type: "folder",
    name: "Random Michal Folder",
    subText: "12 Files · Edited 12m ago",
    highlight: "Rand",
  },
  {
    id: 3,
    type: "file",
    name: "crative_file_frandkies.jpg",
    subText: "Photos/Assets · Edited 12m ago",
    highlight: "frand",
  },
  {
    id: 4,
    type: "person",
    name: "Kristinge Karand",
    status: "Active 2d ago",
    highlight: "Rand",
  },
  {
    id: 5,
    type: "file",
    name: "files_krande_michelle.avi",
    subText: "Videos · Added 12m ago",
    highlight: "krand",
  },
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.length > 0) {
      setResults(mockResults.filter((item) => item.name.toLowerCase().includes(value.toLowerCase())));
    } else {
      setResults([]);
    }
  };

  const highlightMatch = (text: string, keyword: string) => {
    if (!keyword) return text;
    const regex = new RegExp(`(${keyword})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-[#FEE7CE] rounded px-0.5">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className="w-full max-w-lg mx-auto mt-10 shadow-md bg-white p-3 rounded-lg">
      {/* Search Input */}
      <div className="relative flex items-center rounded-lg px-3 py-2">
        <Search className="w-8 h-8 text-gray-400" />
        <input
          type="text"
          placeholder="Searching is easier"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="ml-2 w-full border-none outline-none text-gray-800 text-xl font-medium placeholder:font-normal"
        />
        {query ? (
          <button onClick={() => handleSearch("")} className="underline text-black text-sm cursor-pointer">
            Clear
          </button>
        ) : (
          <div className="shrink-0 flex items-center gap-2">
            <div className="keyboard-switch">
              <span className="text-xs text-gray-400">s</span>
            </div>
            <span className="text-xs text-gray-400">quick access</span>
          </div>
        )}
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-3 rounded-xl border bg-white">
          {results.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer border-b last:border-none">
              {/* Icon */}
              <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600">
                {item.type === "person" && "👤"}
                {item.type === "folder" && "📁"}
                {item.type === "file" && "📄"}
              </div>

              {/* Text */}
              <div>
                <p className="font-medium text-gray-900">{highlightMatch(item.name, query)}</p>
                {item.subText && <p className="text-sm text-gray-500">{item.subText}</p>}
                {item.status && <p className="text-sm text-green-600">{item.status}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
