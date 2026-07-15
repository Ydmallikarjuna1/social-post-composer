import { Media } from '../types/index'

export const MediaService = {
  uploadFile: (file: File): Promise<Media> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const media: Media = {
          id: Date.now().toString(),
          name: file.name,
          type: file.type.startsWith('image') ? 'image' : 'video',
          url: e.target?.result as string,
        }
        resolve(media)
      }
      reader.readAsDataURL(file)
    })
  },

  validateFile: (file: File): { valid: boolean; error?: string } => {
    const maxSize = 5 * 1024 * 1024 // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'video/mp4']

    if (file.size > maxSize) {
      return { valid: false, error: 'File size exceeds 5MB limit' }
    }

    if (!allowedTypes.includes(file.type)) {
      return { valid: false, error: 'File type not supported' }
    }

    return { valid: true }
  },
}
