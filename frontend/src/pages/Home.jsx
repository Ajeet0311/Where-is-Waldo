import { Link } from "react-router";
import "../styles/home.css";

import waldo from "../../assets/characters/waldo.jpg";
import wenda from "../../assets/characters/wenda.jpg";
import odlaw from "../../assets/characters/odlaw.jpg";
import wizard from "../../assets/characters/wizard.jpg";

import beach from "../../assets/scenes/beach.jpeg";

export default function Home() {
  return (
    <div>
      <div className="home">
        <Link to={"/view"}>
          <div className="waldo-card">
            <h1>Where's Waldo Beach</h1>
            <img
              className="waldo-card-img"
              src={beach}
              alt="waldo beach picture"
            />
            <div className="waldo-card-info">
              <h3>Find</h3>
              <div className="card-char">
                <img src={waldo} alt="Waldo" />
                <img src={wenda} alt="Waldo" />
                <img src={wizard} alt="Waldo" />
                <img src={odlaw} alt="Waldo" />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
