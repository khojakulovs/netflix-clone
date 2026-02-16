import "./TitleCards.css";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function TitleCards({ title, category }) {
  const [moviesData, setMoviesData] = useState([]);

  const cardsRef = useRef();

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkOGRiMjJiZTQ4MDdmMTFmMTIzYThiNjU0N2VlNzBmNCIsIm5iZiI6MTc3MTIyMzg1OS4wODksInN1YiI6IjY5OTJiYjMzNjIwZjhmMjM2MjA2NTc0NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uNhSWyQQpZ86kuDLJHIs6kGo4TL7pwjZYmLM4G2M37A",
    },
  };

  // HandleWheel
  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`,
      options,
    )
      .then((res) => res.json())
      .then((res) => setMoviesData(res.results))
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>

      <div className="card-list" ref={cardsRef}>
        {moviesData.map((card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p>{card.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default TitleCards;
