import { useState } from 'react'
import { Post, Media } from '../../types/index'
import { PLATFORMS } from '../../constants/platforms'
import { PostService } from '../../services/postService'
import { MediaUpload } from './MediaUpload'
import { MediaPreview } from './MediaPreview'

interface PostComposerProps {
  onPostCreated: (post: Post) => void
  initialPost?: Post | null
  onCancel?: () => void
}

export const PostComposer: React.FC<PostComposerProps> = ({
  onPostCreated,
  initialPost,
  onCancel,
}) => {
  const [content, setContent] = useState(initialPost?.content || '')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    initialPost?.platforms || []
  )
  const [media, setMedia] = useState<Media[]>(initialPost?.media || [])
  const [error, setError] = useState<string>('')

  const maxChars = Math.min(
    ...selectedPlatforms
      .map((p) => PLATFORMS.find((pl: { id: string }) => pl.id === p)?.maxCharacters || 280)
      .filter((c) => c > 0)
  ) || 280

  const remaining = maxChars - content.length

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId) ? prev.filter((p) => p !== platformId) : [...prev, platformId]
    )
  }

  const handleMediaAdd = (newMedia: Media) => {
    setMedia((prev) => [...prev, newMedia])
    setError('')
  }

  const handleMediaRemove = (mediaId: string) => {
    setMedia((prev) => prev.filter((m) => m.id !== mediaId))
  }

  const handleSaveDraft = () => {
    if (!content.trim() && media.length === 0) {
      setError('Post cannot be empty')
      return
    }

    if (initialPost) {
      PostService.updatePost(initialPost.id, {
        content,
        platforms: selectedPlatforms,
        media,
        isDraft: true,
      })
    } else {
      PostService.createPost({
        content,
        platforms: selectedPlatforms,
        media,
        isDraft: true,
      })
    }

    onPostCreated({ id: 'temp' } as Post)
  }

  const handlePublish = () => {
    if (!content.trim()) {
      setError('Post content cannot be empty')
      return
    }

    if (selectedPlatforms.length === 0) {
      setError('Select at least one platform')
      return
    }

    if (initialPost) {
      const updated = PostService.updatePost(initialPost.id, {
        content,
        platforms: selectedPlatforms,
        media,
        isDraft: false,
      })
      if (updated) onPostCreated(updated)
    } else {
      const created = PostService.createPost({
        content,
        platforms: selectedPlatforms,
        media,
        isDraft: false,
      })
      onPostCreated(created)
    }
  }

  return (
    <div className="post-composer">
      <h2>{initialPost ? 'Edit Post' : 'Compose Your Post'}</h2>

      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value)
            setError('')
          }}
          placeholder="What's on your mind?"
          className="post-textarea"
          rows={6}
        />
        <div className="char-counter">
          <span>Characters: {content.length}</span>
          <span className={remaining < 20 ? 'warning' : ''}>Remaining: {remaining}</span>
        </div>
      </div>

      <MediaUpload onMediaAdd={handleMediaAdd} onError={setError} />

      {media.length > 0 && <MediaPreview media={media} onRemove={handleMediaRemove} />}

      <div className="form-group">
        <label>Select Platforms</label>
        <div className="platform-grid">
          {PLATFORMS.map((platform: { id: string; name: string; color: string }) => (
            <button
              key={platform.id}
              type="button"
              onClick={() => handlePlatformToggle(platform.id)}
              className={`platform-btn ${selectedPlatforms.includes(platform.id) ? 'active' : ''}`}
              style={{
                borderColor: selectedPlatforms.includes(platform.id) ? platform.color : '#ddd',
                backgroundColor: selectedPlatforms.includes(platform.id)
                  ? platform.color + '20'
                  : 'transparent',
              }}
            >
              {platform.name}
            </button>
          ))}
        </div>
      </div>

      {selectedPlatforms.length > 0 && (
        <div className="selected-platforms">
          <h4>Selected Platforms:</h4>
          <div className="platform-tags">
            {selectedPlatforms.map((p) => (
              <span key={p} className="tag">
                {PLATFORMS.find((pl: { id: string; name: string }) => pl.id === p)?.name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="composer-actions">
        <button type="button" onClick={handleSaveDraft} className="btn-secondary">
          💾 Save Draft
        </button>
        <button type="button" onClick={handlePublish} className="btn-primary">
          📤 Publish
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-tertiary">
            Cancel
          </button>
        )}
      </div>
    </div>
  )
}
