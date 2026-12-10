import { useState, useEffect } from "react";
import api from "../api";

function AddJersey() {
  const [jerseys, setJerseys] = useState([]);
  const [mysteryOrders, setMysteryOrders] = useState([]);

  useEffect(() => {
    api.get("/myjerseys")
      .then(response => setJerseys(response.data))
      .catch(error => alert(error.response?.data?.message || "Error"));

    api.get("/mysteryorders")
      .then(response => setMysteryOrders(response.data))
      .catch(error => console.log(error));
  }, []);

  function removeJersey(id) {
    api.delete("/myjerseys/" + id)
      .then(() => {
        setJerseys(jerseys.filter(jersey => jersey._id !== id));
      })
      .catch(error => alert(error.response?.data?.message || "Error"));
  }

  function removeMystery(id) {
    api.delete("/mysteryorders/" + id)
      .then(() => {
        setMysteryOrders(mysteryOrders.filter(order => order._id !== id));
      })
      .catch(error => alert(error.response?.data?.message || "Error"));
  }

  return (
    <div className="jersey-catalogue">
      <h1>My Jerseys</h1>

      <p>{jerseys.length + mysteryOrders.length} jerseys saved</p>

      <div className="jersey-grid">
        {jerseys.map(jersey => (
          <div className="jersey-card" key={jersey._id}>
            <img src={jersey.image} alt={jersey.county} />

            <h2>{jersey.county}</h2>
            <p>{jersey.type} Jersey</p>
            <p>Size: {jersey.size}</p>
            <h3>€{jersey.price}</h3>

            <button onClick={() => removeJersey(jersey._id)}>
              Remove Jersey
            </button>
          </div>
        ))}

        {mysteryOrders.map(order => (
          <div className="jersey-card" key={order._id}>
            <div className="mystery-card-image">?</div>

            <h2>Mystery Jersey</h2>
            <p>Province: {order.province}</p>
            <p>Type: {order.type}</p>
            <p>Size: {order.size}</p>
            <h3>Budget: €{order.budget}</h3>

            <button onClick={() => removeMystery(order._id)}>
              Remove Jersey
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AddJersey;