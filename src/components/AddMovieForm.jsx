import { useState } from 'react'

const initialFormState = {
  title: '',
  description: '',
  posterUrl: '',
  rating: '3.5',
}

function AddMovieForm({ onAddMovie }) {
  const [formState, setFormState] = useState(initialFormState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const title = formState.title.trim()
    const description = formState.description.trim()
    const posterUrl = formState.posterUrl.trim()
    if (!title || !description || !posterUrl) {
      return
    }

    const ratingValue = Number(formState.rating)
    const normalizedRating = Number.isFinite(ratingValue)
      ? Math.min(5, Math.max(0, ratingValue))
      : 0

    onAddMovie({
      id: Date.now(),
      title,
      description,
      posterUrl,
      rating: normalizedRating,
    })

    setFormState(initialFormState)
  }

  return (
    <div className="panel add-form">
      <h2>Ajouter un film</h2>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Titre</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Ex: Dune"
            value={formState.title}
            onChange={handleChange}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Resume court du film."
            value={formState.description}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="posterUrl">URL de l affiche</label>
            <input
              id="posterUrl"
              name="posterUrl"
              type="url"
              placeholder="https://..."
              value={formState.posterUrl}
              onChange={handleChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="rating">Note</label>
            <input
              id="rating"
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={formState.rating}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="add-actions">
          <button type="submit">Ajouter</button>
          <p className="helper">Note entre 0 et 5.</p>
        </div>
      </form>
    </div>
  )
}

export default AddMovieForm
