interface AlertProps {
  message: string
  type: 'success' | 'error' | 'info'
  onClose: () => void
}

export const Alert: React.FC<AlertProps> = ({ message, type, onClose }) => {
  return (
    <div className={`alert alert-${type}`}>
      <p>{message}</p>
      <button onClick={onClose} className="alert-close">
        ✕
      </button>
    </div>
  )
}
