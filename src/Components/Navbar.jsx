import {
  Navbar as HeroUiNavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
  Button,
} from "@heroui/react";
import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Contexts/AuthContext";
import SearchBar from "./SearchBar";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  function logOut() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  }

  const pathname = location.pathname || "/";
  const isActive = (path) =>
    pathname === path || pathname.startsWith(path + "/");
  const linkClass = (path) =>
    isActive(path)
      ? "text-pink-500"
      : "text-white hover:text-pink-500 transition-colors";

  return (
    <HeroUiNavbar
      className="bg-[#121212] text-white px-6 py-4"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarBrand>
        <Link
          className="text-pink-600 text-2xl font-bold"
          onPress={() => navigate("/")}
        >
          Cinephile
        </Link>
      </NavbarBrand>

      {/* Mobile toggle */}
      <NavbarContent className="sm:hidden" justify="end">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        />
      </NavbarContent>

      {/* Desktop content */}
      <NavbarContent
        justify="end"
        className="hidden sm:flex gap-4 items-center"
      >
        {isLoggedIn ? (
          <>
            <NavbarItem isActive={isActive("/")}>
              <Link
                className={linkClass("/")}
                aria-current={isActive("/") ? "page" : undefined}
                onPress={() => navigate("/")}
              >
                Home
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link
                className={linkClass("/movie")}
                onPress={() => navigate("/movie")}
              >
                Movies
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link
                className={linkClass("/show")}
                onPress={() => navigate("/show")}
              >
                TV Shows
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link
                className={linkClass("/watchlist")}
                onPress={() => navigate("/watchlist")}
              >
                My List
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link
                className={linkClass("/about")}
                onPress={() => navigate("/about")}
              >
                About Us
              </Link>
            </NavbarItem>

            {/* Search */}
            <NavbarItem>
              <SearchBar />
            </NavbarItem>

            {/* Sign Out */}
            <NavbarItem>
              <Button
                onPress={logOut}
                className="bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow hover:opacity-90"
                variant="solid"
              >
                <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
                Logout
              </Button>
            </NavbarItem>
          </>
        ) : (
          <>
            <NavbarItem className="flex">
              <Button
                color="default"
                variant="flat"
                onPress={() => navigate("/login")}
              >
                Login
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button
                color="primary"
                variant="flat"
                onPress={() => navigate("/register")}
              >
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>

      {/* Mobile menu content */}
      <NavbarMenu className="bg-[#121212]">
        {isLoggedIn ? (
          <>
            <NavbarMenuItem>
              <Link
                className={`w-full ${linkClass("/")}`}
                onPress={() => {
                  navigate("/");
                  setIsMenuOpen(false);
                }}
              >
                Home
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link
                className={`w-full ${linkClass("/movie")}`}
                onPress={() => {
                  navigate("/movie");
                  setIsMenuOpen(false);
                }}
              >
                Movies
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link
                className={`w-full ${linkClass("/show")}`}
                onPress={() => {
                  navigate("/show");
                  setIsMenuOpen(false);
                }}
              >
                TV Shows
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link
                className={`w-full ${linkClass("/watchlist")}`}
                onPress={() => {
                  navigate("/watchlist");
                  setIsMenuOpen(false);
                }}
              >
                My List
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link
                className={`w-full ${linkClass("/about")}`}
                onPress={() => {
                  navigate("/about");
                  setIsMenuOpen(false);
                }}
              >
                About Us
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <div className="py-2">
                <SearchBar />
              </div>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Button
                onPress={() => {
                  setIsMenuOpen(false);
                  logOut();
                }}
                className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow hover:opacity-90"
                variant="solid"
              >
                <i className="fa-solid fa-arrow-right-from-bracket mr-2"></i>
                Logout
              </Button>
            </NavbarMenuItem>
          </>
        ) : (
          <>
            <NavbarMenuItem>
              <Button
                className="w-full"
                color="default"
                variant="flat"
                onPress={() => {
                  navigate("/login");
                  setIsMenuOpen(false);
                }}
              >
                Login
              </Button>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Button
                className="w-full"
                color="primary"
                variant="flat"
                onPress={() => {
                  navigate("/register");
                  setIsMenuOpen(false);
                }}
              >
                Sign Up
              </Button>
            </NavbarMenuItem>
          </>
        )}
      </NavbarMenu>
    </HeroUiNavbar>
  );
}
