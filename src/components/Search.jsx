import React from "react";
import { useGlobalContext } from "./context";

const Search = () => {
  const { query, setQuery, isError } = useGlobalContext();

  return (
    <div className="flex flex-col items-center gap-4 px-4 pt-8">
      <h2 className="text-3xl font-bold text-gray-800 text-center">
        Search your favourite Movie
      </h2>

      <form
        action="#"
        onSubmit={(e) => e.preventDefault()}
        className="w-full max-w-md"
      >
        <input
          type="text"
          placeholder="Search here"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </form>

      <div className="min-h-[1.5rem]">
        <p className="text-sm font-medium text-red-500">
          {isError ? isError.msg : ""}
        </p>
      </div>
    </div>
  );
};

export default Search;