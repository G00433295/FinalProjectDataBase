import { useState, useEffect } from "react";
import api from "../api";
import JerseyCard from "./JerseyCard";

function JerseyCatalogue() {
  const [jerseys, setJerseys] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    api.get("/jerseys")
      .then(response => setJerseys(response.data))
      .catch(error => console.log(error));
  }, []);

  const filteredJerseys = jerseys.filter(jersey =>
    jersey.county.toLowerCase().includes(search.toLowerCase()) &&
    (type === "All" || jersey.type === type)
  );

  return (
    <div className="jersey-catalogue">
      <h1>Browse GAA Jerseys</h1>
      <p>Find your favourite county jersey.</p>

      <div className="jersey-search">
        <input
          type="text"
          placeholder="Search for a county..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="All">All Jerseys</option>
          <option value="Home">Home Jerseys</option>
          <option value="Away">Away Jerseys</option>
        </select>
      </div>

      <p>{filteredJerseys.length} jerseys found</p>

      <div className="jersey-grid">
        {filteredJerseys.map(jersey => (
          <JerseyCard
            key={jersey._id}
            county={jersey.county}
            type={jersey.type}
            image={jersey.image}
          />
        ))}
      </div>
    </div>
  );
}

export default JerseyCatalogue;