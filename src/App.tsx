import { useState, useEffect } from 'react'
import { Post } from './types/index'
import { PostService } from './services/postService'
import { PostComposer } from './components/post/PostComposer'
import { PostList } from './components/draft/PostList'
import { Alert } from './components/feedback/Alert'

type Tab = 'compose' | 'drafts' | 'published'

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('compose')
  const [allPosts, setAllPosts] = useState<Post[]>([])
  const [editingPost, setEditingPost] = useState<Post | null>(null)
  const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(
    null
  )

  const loadPosts = () => {
    setAllPosts(PostService.getAllPosts())
  }

  useEffect(() => {
    loadPosts()
  }, [])

  const handlePostCreated = () => {
    loadPosts()
    setEditingPost(null)
    setAlert({
      message: editingPost ? 'Post updated successfully!' : 'Post created successfully!',
      type: 'success',
    })
    setTimeout(() => {
      setActiveTab('drafts')
    }, 500)
  }

  const drafts = allPosts.filter((p) => p.isDraft)
  const published = allPosts.filter((p) => !p.isDraft)

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>Social Post Composer</h1>
          <p>Create, edit, and publish posts across multiple platforms</p>
        </div>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-number">{drafts.length}</span>
            <span className="stat-label">Drafts</span>
          </div>
          <div className="stat">
            <span className="stat-number">{published.length}</span>
            <span className="stat-label">Published</span>
          </div>
        </div>
      </header>

      {/* Alert */}
      {alert && (
        <Alert
          message={alert.message}
          type={alert.type}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Tabs */}
      <div className="tabs-container">
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'compose' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('compose')
              setEditingPost(null)
            }}
          >
             Compose
          </button>
          <button
            className={`tab ${activeTab === 'drafts' ? 'active' : ''}`}
            onClick={() => setActiveTab('drafts')}
          >
             Drafts ({drafts.length})
          </button>
          <button
            className={`tab ${activeTab === 'published' ? 'active' : ''}`}
            onClick={() => setActiveTab('published')}
          >
             Published ({published.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="app-content">
        {activeTab === 'compose' && (
          <div className="tab-content">
            <PostComposer
              onPostCreated={handlePostCreated}
              initialPost={editingPost}
              onCancel={editingPost ? () => setEditingPost(null) : undefined}
            />
          </div>
        )}

        {activeTab === 'drafts' && (
          <div className="tab-content">
            <PostList posts={drafts} onRefresh={loadPosts} />
          </div>
        )}

        {activeTab === 'published' && (
          <div className="tab-content">
            <PostList posts={published} onRefresh={loadPosts} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Social Post Composer © 2024 | All rights reserved</p>
      </footer>
    </div>
  )
}

export default App
