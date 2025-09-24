import { createBrowserRouter, RouterProvider } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import "./App.css";

import AuthLayout from "./layouts/AuthLayout";
import ProtectedAuthRoute from "./ProtectedRoutes/ProtectedAuthRoute";
import LoginPage from "./Pages/LoginPage";
import RegisterPage from "./Pages/RegisterPage";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoutes/ProtectedRoute";
import NotFoundPage from "./Pages/NotFoundPage";
import HomePage from "./Pages/HomePage";
import MoviePage from "./Pages/MoviePage";
import TVShowPage from "./Pages/TVShowPage";
import TVDetails from "./Pages/TVDetails";
import MovieDetails from "./Pages/MovieDetails";
import WatchlistPage from "./Pages/WatchlistPage";
import SearchPage from "./Pages/SearchPage";
import AboutPage from "./Pages/AboutPage";

const router = createBrowserRouter([
  {
    path: "",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <ProtectedAuthRoute>
            <LoginPage />
          </ProtectedAuthRoute>
        ),
      },
      {
        path: "register",
        element: (
          <ProtectedAuthRoute>
            <RegisterPage />
          </ProtectedAuthRoute>
        ),
      },
    ],
  },
  {
    path: "",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "movie",
        element: (
          <ProtectedRoute>
            <MoviePage />
          </ProtectedRoute>
        ),
      },
      {
        path: "movie/:id",
        element: (
          <ProtectedRoute>
            <MovieDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "show",
        element: (
          <ProtectedRoute>
            <TVShowPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "show/:id",
        element: (
          <ProtectedRoute>
            <TVDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "watchlist",
        element: (
          <ProtectedRoute>
            <WatchlistPage />
          </ProtectedRoute>
        ),
      },
      { path: "about", element: <AboutPage /> },
      {
        path: "search",
        element: (
          <ProtectedRoute>
            <SearchPage />
          </ProtectedRoute>
        ),
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
function Toast() {
  const [toasts, setToasts] = useState([]);
  const lastRef = useRef({ message: "", ts: 0 });
  useEffect(() => {
    function onToast(e) {
      const now = Date.now();
      const message = e.detail?.message || "";
      // Drop duplicates fired in quick succession (dev StrictMode/HMR noise)
      if (
        message &&
        lastRef.current.message === message &&
        now - lastRef.current.ts < 400
      ) {
        return;
      }
      lastRef.current = { message, ts: now };
      const toast = { id: now + Math.random(), ...e.detail };
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toast.id));
      }, 2000);
    }
    window.addEventListener("toast", onToast);
    return () => window.removeEventListener("toast", onToast);
  }, []);
  return (
    <div className="fixed top-4 right-4 space-y-2 z-[1000]">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-2 rounded shadow text-white ${
            t.type === "success" ? "bg-pink-600" : "bg-gray-700"
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toast />
    </>
  );
}

export default App;
