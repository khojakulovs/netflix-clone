import "./Player.css";
import back_icon from "../assets/back_arrow_icon.png";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Player() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkOGRiMjJiZTQ4MDdmMTFmMTIzYThiNjU0N2VlNzBmNCIsIm5iZiI6MTc3MTIyMzg1OS4wODksInN1YiI6IjY5OTJiYjMzNjIwZjhmMjM2MjA2NTc0NCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uNhSWyQQpZ86kuDLJHIs6kGo4TL7pwjZYmLM4G2M37A",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options,
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results[0]))
      .catch((err) => console.error(err));
  }, []);

  console.log(apiData);

  return (
    <div className="player">
      <img src={back_icon} alt="" onClick={() => navigate(-2)} />
      <iframe
        width={"90%"}
        height={"90%"}
        src={`https://www.youtube.com/embed/${apiData.key}`}
        allowFullScreen
        title="trailer"
      ></iframe>
      <div className="play-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
}

export default Player;
