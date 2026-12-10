import { useState } from "react";
import api from "../api";

function JerseyCard(props) {
  const [size, setSize] = useState("S");
  const [message, setMessage] = useState("");

  let price = 60;

  if (size === "M") price = 65;
  if (size === "L") price = 70;
  if (size === "XL") price = 75;
  if (size === "XXL") price = 80;

  function addJersey() {
    api.post("/myjerseys", {
      county: props.county,
      type: props.type,
      image: props.image,
      size,
      price
    })
    .then(() => setMessage("Jersey Added"))
    .catch(() => setMessage("Error adding jersey"));
  }

  return (
    <div className="jersey-card">
      <img src={props.image} alt={props.county} />

      <h2>{props.county}</h2>
      <p>{props.type} Jersey</p>

      <select value={size} onChange={e => setSize(e.target.value)}>
        <option>S</option>
        <option>M</option>
        <option>L</option>
        <option>XL</option>
        <option>XXL</option>
      </select>

      <h3>€{price}</h3>

      <button onClick={addJersey}>Add Jersey</button>

      <p>{message}</p>
    </div>
  );
}

export default JerseyCard;