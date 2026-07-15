import { useRef } from 'react'
import { Media } from '../../types/index'
import { MediaService } from '../../services/mediaService'

interface MediaUploadProps {
  onMediaAdd: (media: Media) => void
  onError: (error: string) => void
}

export const MediaUpload: React.FC<MediaUploadProps> = ({ onMediaAdd, onError }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const validation = MediaService.validateFile(file)
    if (!validation.valid) {
      onError(validation.error || 'Invalid file')
      return
    }

    try {
      const media = await MediaService.uploadFile(file)
      onMediaAdd(media)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (err) {
      onError('Failed to upload media')
    }
  }

  return (
    <div className="media-upload">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="btn-secondary"
      >
        📎 Add Media (Image/Video)
      </button>
    </div>
  )
}
