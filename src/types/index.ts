export interface Media {
  id: string
  url: string
  type: 'image' | 'video'
  name: string
}

export interface Post {
  id: string
  content: string
  platforms: string[]
  media: Media[]
  createdAt: Date
  updatedAt: Date
  isDraft: boolean
}

export interface DraftPost extends Omit<Post, 'id' | 'createdAt' | 'updatedAt'> {
  id?: string
}
