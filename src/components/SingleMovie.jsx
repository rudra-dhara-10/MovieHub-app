import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { API_URL } from "./context";

const FALLBACK = "https://placehold.co/300x445?text=No+Poster";

const SingleMovie = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsLoading(true);

    const getMovie = async () => {
      try {
        const response = await fetch(`${API_URL}&i=${id}`);
        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setMovie(null);
        }
      } catch (error) {
        console.log(error);
        setMovie(null);
      } finally {
        setIsLoading(false);
      }
    };

    getMovie();
  }, [id]);

  if (isLoading) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#4a5c6c]">
        <h1 className="text-3xl text-white">Loading...</h1>
      </section>
    );
  }

  if (!movie) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#4a5c6c]">
        <h1 className="text-xl text-white">Movie not found!</h1>
      </section>
    );
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#4a5c6c] px-6 py-10">
      <div className="fade-up flex w-200 h-100 max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#f4f5ff] shadow-lg md:flex-row">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : FALLBACK}
          alt={movie.Title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK;
          }}
          className="h-[420px] w-full object-cover md:w-72"
        />

        <div className="flex flex-col justify-center gap-3 p-8 text-gray-800">
          <h2 className="text-2xl font-semibold text-[#4a5c6c]">
            {movie.Title}
          </h2>
          <p>{movie.Released}</p>
          <p>{movie.Genre}</p>
          <p>{movie.imdbRating} / 10</p>
          <p>{movie.Country}</p>

          <NavLink
            to="/"
            className="mt-4 w-fit rounded-md bg-[#4a5c6c] px-6 py-2 text-white transition hover:bg-[#3a4a58]"
          >
            Go Back
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default SingleMovie;