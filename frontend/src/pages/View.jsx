import { useRef, useState, useEffect } from "react";
import { useParams } from "react-router";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import "../styles/view.css";

export default function View() {
  const { slug } = useParams();

  const [scene, setScene] = useState(undefined);
  const [loading, setLoading] = useState(true);

  const [waldo, setWaldo] = useState(false);
  const [wenda, setWenda] = useState(false);
  const [odlaw, setOdlaw] = useState(false);
  const [wizard, setWizard] = useState(false);

  const charStatus = {
    waldo: waldo,
    wenda: wenda,
    odlaw: odlaw,
    wizard: wizard,
  };

  const imgRef = useRef(null);

  const allFound = waldo && wenda && odlaw && wizard;

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/scene/${slug}`,
        );
        if (res.ok) {
          const data = await res.json();
          setScene(data.scene);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [slug]);

  async function handleCoordinates(e) {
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

    try {
      const res = await fetch(`
				${import.meta.env.VITE_API_URL}/scene/${slug}/check?x=${x}&y=${y}
			`);
      if (res.ok) {
        const data = await res.json();
        // check if hit ? if yes then who ?
        if (data.hit) {
          if (data.name === "waldo") setWaldo(true);
          if (data.name === "wenda") setWenda(true);
          if (data.name === "wizard") setWizard(true);
          if (data.name === "odlaw") setOdlaw(true);
        } else {
          console.log("miss hit");
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  function getSrc(entity, who) {
    if (entity === "scene") {
      return `../../assets/scenes/${who}.jpeg`;
    } else if (entity === "char") {
      return `../../assets/characters/${who}.jpg`;
    } else return;
  }

  if (loading)
    return (
      <div className="status-msg">
        <p>Fetching scenes...</p>
      </div>
    );
  if (!loading && scene === undefined) {
    return (
      <div className="status-msg">
        <p>Scene unavailable.</p>
      </div>
    );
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
              src={getSrc("scene", scene.slug)}
              alt="Waldo in the Beach"
              className="img-container"
            />
          </TransformComponent>
        </TransformWrapper>
      </div>

      <div className="char-check-cont">
        {scene.characters.map((char) => (
          <div key={char.id} className="char-cont">
            <h2>{char.name}</h2>
            <img src={getSrc("char", char.name)} alt={char.name} />
            <div
              className={charStatus[char.name] ? "check-green" : "check-red"}
            ></div>
          </div>
        ))}
      </div>

      <div className="view-timer">Timer</div>

      <div>{allFound && <h2>You found them all!</h2>}</div>
    </div>
  );
}
