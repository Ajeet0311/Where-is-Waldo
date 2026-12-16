import { Link } from "react-router";
import { useEffect, useState } from "react";
import "../styles/home.css";

export default function Home() {
  const [scenes, setScenes] = useState([]);
  const [loading, setLoading] = useState(true);

  function getSrc(entity, who) {
    if (entity === "scene") {
      return `../../assets/scenes/${who}.jpeg`;
    } else if (entity === "char") {
      return `../../assets/characters/${who}.jpg`;
    } else return "";
  }

  useEffect(() => {
    const fetchScenes = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/scene/all`);

        if (!res.ok) {
          throw new Error(`HTTP error: ${res.status}`);
        }

        const data = await res.json();
        setScenes(data.allScenes);
      } catch (error) {
        console.error("Failed to fetch scenes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchScenes();
  }, []);

  if (loading)
    return (
      <div className="status-msg">
        <p>Fetching scenes...</p>
      </div>
    );
  if (!loading && scenes.length === 0) {
    return (
      <div className="status-msg">
        <p>No scenes available for now.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="home">
        {scenes.map((scene) => (
          <Link key={scene.id} to={`/view/${scene.slug}`}>
            <div className="waldo-card">
              <h1>{scene.title}</h1>
              <img
                className="waldo-card-img"
                src={getSrc("scene", scene.slug)}
                alt={scene.title}
              />
              <div className="waldo-card-info">
                <h3>Find</h3>
                <div className="card-char">
                  {scene.characters.forEach((char) => (
                    <img src={getSrc("char", char.name)} alt={char.name} />
                  ))}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
