import React from "react";
import { useGlobalContext } from "./context";
import { NavLink } from "react-router-dom";

const Movie = () => {
  const { movie, isLoading } = useGlobalContext();

  if (isLoading) {
    return <h1 className="text-3xl text-center">Loading...</h1>;
  }

  return (
    <section className="max-w-[1280px] mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {movie.map((curMovie) => {
          const { imdbID, Title, Poster } = curMovie;
          const movieName =
            Title.length > 15 ? `${Title.substring(0, 15)}...` : Title;

          return (
            <NavLink
              to={`/movie/${imdbID}`}
              key={imdbID}
              className="group mx-auto flex h-[390px] w-full max-w-[300px] flex-col items-center rounded-md border-2 border-[#4a5c6c] px-4 pt-4 pb-4 transition-colors duration-300 hover:bg-[#4a5c6c] sm:max-w-none"
            >
              <h2 className="flex h-12 items-center justify-center text-center text-base font-semibold leading-tight text-[#4a5c6c] transition-colors duration-300 group-hover:text-white">
                {movieName}
              </h2>

              <div className="flex flex-1 items-start justify-center pt-3">
                <img
                  src={
                    Poster !== "N/A"
                      ? Poster
                      : "https://via.placeholder.com/200x300?text=No+Poster"
                  }
                  alt={Title}
                  className="h-[280px] w-auto max-w-full rounded-lg object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              </div>
            </NavLink>
          );
        })}
      </div>
    </section>
  );
};

export default Movie;