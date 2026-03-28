function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <div className="panel filter">
      <h2>Filtrer</h2>
      <div className="field">
        <label htmlFor="filter-title">Titre</label>
        <input
          id="filter-title"
          type="text"
          placeholder="Rechercher un titre"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="filter-rating">Note minimale</label>
        <select
          id="filter-rating"
          value={rating}
          onChange={(event) => onRatingChange(Number(event.target.value))}
        >
          <option value="0">Toutes</option>
          <option value="1">1 et +</option>
          <option value="2">2 et +</option>
          <option value="3">3 et +</option>
          <option value="4">4 et +</option>
          <option value="5">5 seulement</option>
        </select>
      </div>
    </div>
  )
}

export default Filter
