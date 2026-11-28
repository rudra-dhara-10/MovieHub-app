import React from "react";
import { Route, Routes } from "react-router-dom";
import Movie from '../src/components/Home'
import Movie from '../src/components/Movie'
import Movie from '../src/components/SingleMovie'

const MainRouter = () => {
  return (
    <div>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="movie/:id" element={<SingleMovie />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </>
    </div>
  );
};

export default MainRouter;
