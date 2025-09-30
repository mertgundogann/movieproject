import MovieCard from "./MovieCard";
import '../css/MovieCard.css'
import { useState } from "react";
function Movie(){
    const[inputValue,setInputValue] = useState("");
    const movies = [
  { id: 1, title: "The Matrix", year: 1999, img: "https://upload.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png" },
  { id: 2, title: "Inception", year: 2010, img: "https://play-lh.googleusercontent.com/kSeBtvMBvS9P9jSwP-bVNmrH8yANJeKZrbxUIiw6zSOpRibxBn1IP7PEHrDeoIz0AmQPddbRPMEgh8KL8ohd" },
  { id: 3, title: "Interstellar", year: 2014, img: "https://play-lh.googleusercontent.com/EqGDMzdQhfV6D-X1-H0f5X6sz-iyk7ofC1PdbohQHxkh-Uxse4VqvIVXXD9iSxTCvut2" },
  { id: 4, title: "The Dark Knight", year: 2008, img: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg"},
  { id: 5, title: "Fight Club", year: 1999, img: "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 6, title: "Pulp Fiction", year: 1994, img: "https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_.jpg" },
  { id: 7, title: "Forrest Gump", year: 1994, img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTNI2SBzYW95C8Wo7zYV3bzVzem58xPnUzsZGLsnLg17mSMgR574acQZpgNK7a5XeF3THjqgQ" },
  { id: 8, title: "The Shawshank Redemption", year: 1994, img: "https://m.media-amazon.com/images/S/pv-target-images/d26b48f88d5398cad86d2fd26d32b258d43e51d4e2f949c3848be69a1e147446.jpg" },
  { id: 9, title: "Gladiator", year: 2000, img: "https://upload.wikimedia.org/wikipedia/tr/8/8d/Gladiator_ver1.jpg" },
  { id: 10, title: "The Godfather", year: 1972, img: "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 11, title: "The Lord of the Rings: The Fellowship of the Ring", year: 2001, img: "https://upload.wikimedia.org/wikipedia/en/f/fb/Lord_Rings_Fellowship_Ring.jpg" },
  { id: 12, title: "The Lord of the Rings: The Two Towers", year: 2002, img: "https://m.media-amazon.com/images/M/MV5BMGQxMDdiOWUtYjc1Ni00YzM1LWE2NjMtZTg3Y2JkMjEzMTJjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" },
  { id: 13, title: "The Lord of the Rings: The Return of the King", year: 2003, img: "https://m.media-amazon.com/images/M/MV5BMTZkMjBjNWMtZGI5OC00MGU0LTk4ZTItODg2NWM3NTVmNWQ4XkEyXkFqcGc@._V1_.jpg" },
  { id: 14, title: "The Social Network", year: 2010, img: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/The_Social_Network_film_poster.png/250px-The_Social_Network_film_poster.png" },
  { id: 15, title: "Avatar", year: 2009, img: "https://upload.wikimedia.org/wikipedia/tr/1/12/Avatar-Film-Posteri.jpg" },
  {id:16, title:"Saving Private Ryan", year:1995, img:"https://upload.wikimedia.org/wikipedia/en/a/ac/Saving_Private_Ryan_poster.jpg"},
   
];
   
    const filteredMovies = inputValue ? movies.filter((movie)=> movie.title.toLowerCase().includes(inputValue.toLowerCase())):movies;

    return(
        <>
        <div className="searchArea">
        <input type="text" className="searchText" placeholder="Film ara" onChange={(e)=>setInputValue(e.target.value)} value={inputValue}/>
        
        </div>
        <div className="movie-list">
        {filteredMovies.length > 0 ? (
            filteredMovies.map((movie)=>(
                <MovieCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                img={movie.img}
                />
            ))
        ):<p style={{color:'red'}}>Film bulunamadı.</p>}
        </div>
        </>
    )
}
export default Movie;