import "./Navbar.css";
import logo from "../assets/logo.png";
import search_icon from "../assets/search_icon.svg";
import bell_icon from "../assets/bell_icon.svg";
import profile_icon from "../assets/profile_img.png";
import carret_icon from "../assets/caret_icon.svg";
import { useEffect, useRef } from "react";
import { logOut } from "../firebase";

function Navbar() {
  const navRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add("dark-navbar");
      } else navRef.current.classList.remove("dark-navbar");
    });
  }, []);

  return (
    <div className="navbar" ref={navRef}>
      {/* navbar-start */}
      <div className="navbar-start">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      {/* navbar-end */}
      <div className="navbar-end">
        <img src={search_icon} alt="" className="icons" />
        <p>Children</p>
        <img src={bell_icon} alt="" className="icons" />

        <div className="navbar-profile">
          <img src={profile_icon} alt="" className="profile" />
          <img src={carret_icon} alt="" />
          <div className="dropdown">
            <p onClick={() => logOut()}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
