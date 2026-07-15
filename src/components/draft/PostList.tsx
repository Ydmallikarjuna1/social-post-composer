import { useState } from 'react'
import { Post } from '../../types/index'
import { PostService } from '../../services/postService'

interface PostListProps {
  posts: Post[]
  onRefresh: () => void
}

export const PostList: React.FC<PostListProps> = ({ posts, onRefresh }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      PostService.deletePost(id)
      onRefresh()
    }
  }

  const handlePublish = (post: Post) => {
    PostService.updatePost(post.id, { isDraft: false })
    onRefresh()
  }

  if (posts.length === 0) {
    return <div className="empty-state">No posts yet. Create your first post!</div>
  }

  return (
    <div className="post-list">
      <h2>Your Posts</h2>
      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <span className={`badge ${post.isDraft ? 'draft' : 'published'}`}>
                {post.isDraft ? 'Draft' : 'Published'}
              </span>
              <span className="post-date">
                {new Date(post.updatedAt).toLocaleDateString()}
              </span>
            </div>

            <p className="post-content">{post.content}</p>

            {post.media.length > 0 && (
              <div className="post-media-count">📎 {post.media.length} media</div>
            )}

            <div className="post-platforms">
              {post.platforms.map((p: string) => (
                <span key={p} className="platform-badge">
                  {p}
                </span>
              ))}
            </div>

            <div className="post-actions">
              <button
                onClick={() => setSelectedId(selectedId === post.id ? null : post.id)}
                className="btn-tertiary"
              >
                {selectedId === post.id ? 'Hide' : 'View'}
              </button>
              {post.isDraft && (
                <button onClick={() => handlePublish(post)} className="btn-primary">
                  Publish
                </button>
              )}
              <button onClick={() => handleDelete(post.id)} className="btn-danger">
                Delete
              </button>
            </div>

            {selectedId === post.id && (
              <div className="post-details">
                <h4>Details</h4>
                <p>
                  <strong>Created:</strong> {new Date(post.createdAt).toLocaleString()}
                </p>
                <p>
                  <strong>Last updated:</strong> {new Date(post.updatedAt).toLocaleString()}
                </p>
                <p>
                  <strong>Characters:</strong> {post.content.length}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
