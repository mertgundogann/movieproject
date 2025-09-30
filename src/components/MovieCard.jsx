function MovieCard({ title, year, img }) {
  return (
    <div className="movie-card">
      <div className="movie">
        <img src={img} alt="" />
        <div className="info">
        <h2>{title}<span> ♥</span></h2>
        <p>{year}</p></div>
      </div>
    </div>
  );
}
export default MovieCard;