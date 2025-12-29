function Card() {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img
        src="https://www.supermasymas.com/blog/wp-content/uploads/2023/09/chocolate-2.jpg"
        className="card-img-top"
        alt="card"
      />
      <div className="card-body">
        <h5 className="card-title">My Card</h5>
        <p className="card-text">
          This is a Bootstrap card in React.
        </p>
        <button className="btn btn-primary">Click</button>
      </div>
    </div>
  );
}

export default Card;
