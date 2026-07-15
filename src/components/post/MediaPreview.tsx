import { Media } from '../../types/index'

interface MediaPreviewProps {
  media: Media[]
  onRemove: (id: string) => void
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({ media, onRemove }) => {
  if (media.length === 0) return null

  return (
    <div className="media-preview">
      <h3>Attached Media ({media.length})</h3>
      <div className="media-grid">
        {media.map((m) => (
          <div key={m.id} className="media-item">
            {m.type === 'image' ? (
              <img src={m.url} alt={m.name} />
            ) : (
              <video controls src={m.url} />
            )}
            <div className="media-info">
              <p>{m.name}</p>
              <button
                type="button"
                onClick={() => onRemove(m.id)}
                className="btn-remove"
                title="Remove media"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
