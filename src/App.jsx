import { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import Loader from './components/UI/Loader';
import { Home, Blog, BlogPost, ProjectCaseStudy, NotFound } from './routes';

function App() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      <Route element={<RootLayout />}>
        <Route
          index
          element={
            <Suspense fallback={<Loader />}>
              <Home />
            </Suspense>
          }
        />
        <Route
          path="blog"
          element={
            <Suspense fallback={<Loader />}>
              <Blog />
            </Suspense>
          }
        />
        <Route
          path="blog/:slug"
          element={
            <Suspense fallback={<Loader />}>
              <BlogPost />
            </Suspense>
          }
        />
        <Route
          path="projects/:slug"
          element={
            <Suspense fallback={<Loader />}>
              <ProjectCaseStudy />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<Loader />}>
              <NotFound />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
