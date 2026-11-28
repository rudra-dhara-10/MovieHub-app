import React from "react";
import { Route, Routes } from "react-router-dom";
import Movie from "../src/components/Movie";
import Home from "../src/components/Home";
import SingleMovie from "../src/components/SingleMovie";
import Error from "../src/components/Error";

const App = () => {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="movie/:id" element={<SingleMovie />} />
        <Route path="*" element={<Error />} />
      </Routes>
  );
};

export default App;
