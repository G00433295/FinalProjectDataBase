import api from "../api";

function MysteryJersey() {
  function orderJersey(e) {
    e.preventDefault();

    const order = Object.fromEntries(new FormData(e.target));

    api.post("/mystery", order)
      .then(response => alert(response.data.message))
      .catch(error => {
        alert(error.response?.data?.message || "Order failed");
      });
  }

  return (
    <div className="mystery-page">
      <h1>Mystery GAA Jersey</h1>
      <p>Your jersey will remain a surprise until delivery!</p>

      <div className="mystery-box">
        <div className="mystery-picture">
          <h1>?</h1>
          <h2>Mystery Jersey</h2>
        </div>

        <form onSubmit={orderJersey}>
          <label>Size</label>
          <select name="size">
            <option>S</option>
            <option>M</option>
            <option>L</option>
            <option>XL</option>
            <option>XXL</option>
          </select>

          <label>Province</label>
          <select name="province">
            <option>Any</option>
            <option>Connacht</option>
            <option>Munster</option>
            <option>Leinster</option>
            <option>Ulster</option>
          </select>

          <label>Jersey Type</label>
          <select name="type">
            <option>Any</option>
            <option>Home</option>
            <option>Away</option>
          </select>

          <label>County to Avoid</label>
          <input name="countyToAvoid" placeholder="Optional" />

          <label>Budget</label>
          <select name="budget">
            <option value="60">€60</option>
            <option value="65">€65</option>
            <option value="70">€70</option>
            <option value="75">€75</option>
            <option value="80">€80</option>
          </select>

          <button>Order Mystery Jersey</button>
        </form>
      </div>
    </div>
  );
}

export default MysteryJersey;