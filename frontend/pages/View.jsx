import { useRef, useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import "../styles/view.css";

import beach from "../assets/scenes/beach.jpeg";
import waldoPic from "../assets/characters/waldo.jpg";
import wendaPic from "../assets/characters/wenda.jpg";
import wizardPic from "../assets/characters/wizard.jpg";
import odlawPic from "../assets/characters/odlaw.jpg";

function checkChar(x, y, charX, charY, charRadius) {
  const distX = charX - x;
  const distY = charY - y;

  const clickedCircle = distX * distX + distY * distY;

  return clickedCircle <= charRadius;
}

export default function View() {
  const [waldo, setWaldo] = useState(false);
  const [wenda, setwenda] = useState(false);
  const [odlaw, setOdlaw] = useState(false);
  const [wizard, setWizard] = useState(false);

  const imgRef = useRef(null);

  const allFound = waldo && wenda && odlaw && wizard;

  function handleCoordinates(e) {
    if (allFound) {
      console.log("Already found'em all!");
      return;
    }

    const img = imgRef.current;
    const rect = img.getBoundingClientRect();

    const x = Math.floor(
      ((e.clientX - rect.left) / rect.width) * img.naturalWidth,
    );
    const y = Math.floor(
      ((e.clientY - rect.top) / rect.height) * img.naturalHeight,
    );

    console.log(`X : ${x} Y : ${y}`);

    if (x && y) {
      if (!waldo) {
        if (checkChar(x, y, 1585, 636, 2500)) {
          setWaldo(true);
          console.log("Found Waldo");
        }
      }

      if (!wenda) {
        if (checkChar(x, y, 1989, 684, 900)) {
          setwenda(true);
          console.log("Found wenda");
        }
      }

      if (!odlaw) {
        if (checkChar(x, y, 272, 604, 2500)) {
          setOdlaw(true);
          console.log("Found Odlaw");
        }
      }

      if (!wizard) {
        if (checkChar(x, y, 694, 606, 2500)) {
          setWizard(true);
          console.log("Found Wizard");
        }
      }
    }
  }

  return (
    <div className="img-cont">
      <div className="game-map" onDoubleClickCapture={handleCoordinates}>
        <TransformWrapper
          initialScale={1}
          minScale={1}
          maxScale={10}
          centerOnInit
          wheel={{ step: 0.002 }}
          doubleClick={{ disabled: true }}
        >
          <TransformComponent
            wrapperStyle={{
              maxWidth: "100%",
              maxHeight: "100%",
            }}
          >
            <img
              ref={imgRef}
              src={beach}
              alt="Waldo in the Beach"
              className="img-container"
            />
          </TransformComponent>
        </TransformWrapper>
      </div>

      <div className="char-check-cont">

        <div className="char-cont">
          <h2>Waldo</h2>
          <img src={waldoPic} alt="Waldo" />
          <div className={waldo ? "check-green" : "check-red"}></div>
        </div>

        <div className="char-cont">
          <h2>Wenda</h2>
          <img src={wendaPic} alt="Wenda" />
          <div className={wenda ? "check-green" : "check-red"}></div>
        </div>

        <div className="char-cont">
          <h2>Wizard</h2>
          <img src={wizardPic} alt="Wizard" />
          <div className={wizard ? "check-green" : "check-red"}></div>
        </div>

        <div className="char-cont">
          <h2>Odlaw</h2>
          <img src={odlawPic} alt="Odlaw" />
          <div className={odlaw ? "check-green" : "check-red"}></div>
        </div>

      </div>

      <div className='view-timer'>

			</div>

      <div>
				{allFound && <h2>You found them all!</h2>}
			</div>
    </div>
  );
}
