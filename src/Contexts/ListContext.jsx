import React, { createContext, useState, useContext, useEffect } from "react";

const WatchlistContext = createContext();

export const WatchlistProvider = ({ children }) => {
    const [watchlist, setWatchlist] = useState([]);

    // Load from localStorage
    useEffect(() => {
        try {
            const saved = localStorage.getItem("watchlist");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) setWatchlist(parsed);
            }
        } catch {
            //
        }
    }, []);

    // Persist to localStorage whenever watchlist changes
    useEffect(() => {
        try {
            localStorage.setItem("watchlist", JSON.stringify(watchlist));
        } catch {
            // 
        }
    }, [watchlist]);

    const addToWatchlist = (movie) => {
        let added = false;
        setWatchlist((prev) => {
            if (prev.find((m) => m.id === movie.id)) return prev;
            added = true;
            return [...prev, movie];
        });
        if (added) {
            // fire and forget toast event
            window.dispatchEvent(
                new CustomEvent("toast", {
                    detail: {
                        type: "success",
                        message: `${movie.title} added to your list`,
                    },
                })
            );
        } else {
            window.dispatchEvent(
                new CustomEvent("toast", {
                    detail: {
                        type: "info",
                        message: `${movie.title} is already in your list`,
                    },
                })
            );
        }
    };

    const removeFromWatchlist = (id) => {
        setWatchlist((prev) => {
            const target = prev.find((m) => m.id === id);
            const next = prev.filter((m) => m.id !== id);
            if (target) {
                window.dispatchEvent(
                    new CustomEvent("toast", {
                        detail: {
                            type: "success",
                            message: `${target.title} removed from your list`,
                        },
                    })
                );
            }
            return next;
        });
    };

    return (
        <WatchlistContext.Provider
            value={{ watchlist, addToWatchlist, removeFromWatchlist }}
        >
            {children}
        </WatchlistContext.Provider>
    );
};

export const useWatchlist = () => useContext(WatchlistContext);
