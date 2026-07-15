import { Post, DraftPost, Media } from '../types/index'

const STORAGE_KEY = 'social_posts'

export const PostService = {
  // Create
  createPost: (post: DraftPost): Post => {
    const newPost: Post = {
      id: Date.now().toString(),
      content: post.content,
      platforms: post.platforms,
      media: post.media,
      isDraft: post.isDraft,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    const posts = PostService.getAllPosts()
    posts.push(newPost)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    return newPost
  },

  // Read
  getAllPosts: (): Post[] => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  },

  getPostById: (id: string): Post | null => {
    const posts = PostService.getAllPosts()
    return posts.find((p) => p.id === id) || null
  },

  getDrafts: (): Post[] => {
    return PostService.getAllPosts().filter((p) => p.isDraft)
  },

  getPublished: (): Post[] => {
    return PostService.getAllPosts().filter((p) => !p.isDraft)
  },

  // Update
  updatePost: (id: string, updates: Partial<DraftPost>): Post | null => {
    const posts = PostService.getAllPosts()
    const index = posts.findIndex((p) => p.id === id)
    if (index === -1) return null

    posts[index] = {
      ...posts[index],
      ...updates,
      updatedAt: new Date(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    return posts[index]
  },

  // Delete
  deletePost: (id: string): boolean => {
    const posts = PostService.getAllPosts()
    const filtered = posts.filter((p) => p.id !== id)
    if (filtered.length === posts.length) return false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    return true
  },

  // Media operations
  addMedia: (postId: string, media: Media): Post | null => {
    const posts = PostService.getAllPosts()
    const post = posts.find((p) => p.id === postId)
    if (!post) return null

    post.media.push(media)
    post.updatedAt = new Date()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    return post
  },

  removeMedia: (postId: string, mediaId: string): Post | null => {
    const posts = PostService.getAllPosts()
    const post = posts.find((p) => p.id === postId)
    if (!post) return null

    post.media = post.media.filter((m) => m.id !== mediaId)
    post.updatedAt = new Date()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    return post
  },
}
