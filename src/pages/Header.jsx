import { link } from "react-router-dom";
export default function Header() {
  return (
    <div style={{ display: "flex", flexDirection: "row" }}>
      <div>Home</div>
      <div>About</div>
      <div>Contact</div>
    </div>
  );
}
