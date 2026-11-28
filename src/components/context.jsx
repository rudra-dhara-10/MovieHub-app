import React, { useContext, useEffect, useState } from "react";

const API_URL = `https://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}`;

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [movie, setMovie] = useState([]);
  const [isError, setIsError] = useState({
    show: false,
    msg: "",
  });
  const [query, setQuery] = useState("Harry ")

  const getMovies = async (url) => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);

      if (data.Response === "True") {
        setMovie(data.Search || []);
        setIsError({ show: false, msg: "" });
      } else {
        setMovie([]); // clear the old movies result
        setIsError({
          show: true,
          msg: data.Error || "Something went wrong",
        });
      }
    } catch (error) {
      setIsError({
        show: true,
        msg: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true); // show the loading state
    let timeOut = setTimeout(() => {
      getMovies(`${API_URL}&s=${query}`);
    }, 500);

    return () => clearTimeout(timeOut)
  }, [query]);

  return (
    <AppContext.Provider value={{ isLoading, isError, movie, query, setQuery}}>
      {children}
    </AppContext.Provider>
  );
};

const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider, useGlobalContext, API_URL };