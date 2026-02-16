import Navbar from "../components/Navbar";
import home_banner from "../assets/hero_banner.jpg";
import hero_title from "../assets/hero_title.png";
import "./Home.css";
import play_icon from "../assets/play_icon.png";
import info_icon from "../assets/info_icon.png";
import TitleCards from "../components/TitleCards";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <div className="hero">
        <img src={home_banner} alt="" className="banner-img" />

        <div className="hero-caption">
          <img src={hero_title} alt="" className="caption-img" />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti et
            incidunt quod natus perferendis? Est similique temporibus, vel
            doloremque sequi nulla quis. Ad, odit distinctio!
          </p>

          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />
              Play
            </button>
            <button className="btn btn-dark">
              <img src={info_icon} alt="" />
              More Info
            </button>
          </div>

          <TitleCards />
        </div>
      </div>

      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"} category={'top_rated'}/>
        <TitleCards title={"Only on Netflix"} category={'popular'}/>
        <TitleCards title={'Upcoming'} category={'upcoming'}/>
        <TitleCards title={'Top Pics for You'} category={'now_playing'}/>
      </div>

      {/* Footer */}
      <Footer/>
    </div>
  );
}

export default Home;
