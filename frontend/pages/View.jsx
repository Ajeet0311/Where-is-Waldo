import { useRef } from "react";
import beach from "../assets/beach.jpeg";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import "../styles/view.css";

export default function View() {
  const imgRef = useRef(null);

  function handleCoordinates(e) {
    console.log("Double Click! Fetching Coordinates .....");

    const img = imgRef.current;
    const rect = img.getBoundingClientRect();

    const x = Math.floor(
      ((e.clientX - rect.left) / rect.width) * img.naturalWidth,
    );
    const y = Math.floor(
      ((e.clientY - rect.top) / rect.height) * img.naturalHeight,
    );

    console.log(`X : ${x} Y : ${y}`);
  }

  return (
    <div className="waldo-beach" onDoubleClickCapture={handleCoordinates}>
      <TransformWrapper
        initialScale={1}
        minScale={1}
        maxScale={10}
        centerOnInit
        wheel={{ step: 0.001 }}
        doubleClick={{ disabled: true }}
      >
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%" }}
          contentStyle={{ width: "100%", height: "100%" }}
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
  );
}
