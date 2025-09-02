function Card({ titulo, contenido }) {
  return (
    <div className="card">
      <div className="card-top">{contenido}</div>
      <div className="card-bottom">{titulo}</div>
    </div>
  );
}

export default Card;
