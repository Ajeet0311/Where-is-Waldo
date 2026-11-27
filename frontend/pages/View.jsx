import { useRef, useState } from "react";
import beach from "../assets/beach.jpeg";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import "../styles/view.css";

function checkChar(x, y, charX, charY, charRadius) {
  const distX = charX - x;
  const distY = charY - y;

  const clickedCircle = distX * distX + distY * distY;

  return clickedCircle <= charRadius;
}

export default function View() {
  const [waldo, setWaldo] = useState(false);
  const [welda, setWelda] = useState(false);
  const [odlaw, setOdlaw] = useState(false);
  const [wizard, setWizard] = useState(false);

  const imgRef = useRef(null);

  const allFound = waldo && welda && odlaw && wizard;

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

      if (!welda) {
        if (checkChar(x, y, 1989, 684, 900)) {
          setWelda(true);
          console.log("Found Welda");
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
        <p>Found waldo? {waldo ? "yes" : "no"}</p>
        <p>Found welda? {welda ? "yes" : "no"}</p>
        <p>Found odlaw? {odlaw ? "yes" : "no"}</p>
        <p>Found wizard? {wizard ? "yes" : "no"}</p>

        {allFound && <p>You found them all!</p>}
      </div>
    </div>
  );
}
