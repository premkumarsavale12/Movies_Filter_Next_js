"use client"

import { useState, useEffect } from "react";
import axios from "axios";
import "./style.css"

const APIURL = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [search, setSearch] = useState("");

    const changeTheSearch = (event) => {
        debugger;
        setSearch(event.target.value);
    };

    const fetchMovies = async (url) => {
        debugger;
        try {
            const response = await axios.get(url);
            setMovies(response.data.results);
            console.log(response.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (search === "") {
            fetchMovies(APIURL);
        } else {
            fetchMovies(SEARCHAPI + search);
        }
    }, [search]);

    return (
        <div className="container">
            <input
                type="search"
                value={search}
                onChange={changeTheSearch}
                placeholder="Search movies..."
                className="searchInput"
            />

            {movies.length === 0 ? (
                <div className="loading">Loading...</div>
            ) : (
                <div className="moviesGrid">
                    {movies.map((movie) => (
                        <div key={movie.id} className="movieCard">
                            <img
                                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                alt={movie.title}
                                className="movieImage"
                            />
                            <h2 className="movieTitle">{movie.title}</h2>
                            <p className="movieRating">Rating: {movie.vote_average}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
