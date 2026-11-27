import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <Link to={"/view"}>Image View</Link>
    </div>
  );
}
