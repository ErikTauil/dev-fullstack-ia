import './Loading.css'

export function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true" />
      <p className="loading__message">Carregando streamers...</p>
    </div>
  )
}
