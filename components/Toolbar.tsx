import React from 'react'

interface ToolbarProps {
  projectId: string
  onNewProject: () => void
}

const Toolbar: React.FC<ToolbarProps> = ({ projectId, onNewProject }) => {
  return (
    <div
      style={{
        height: '50px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <h1
          style={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'var(--accent-color)',
          }}
        >
          CipherStudio
        </h1>
        <span
          style={{
            fontSize: '12px',
            color: 'var(--text-secondary)',
          }}
        >
          Project ID: {projectId}
        </span>
      </div>

      <button
        onClick={onNewProject}
        style={{
          padding: '8px 16px',
          backgroundColor: 'var(--accent-color)',
          color: 'white',
          borderRadius: '4px',
          fontSize: '14px',
          fontWeight: '500',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--accent-hover)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--accent-color)'
        }}
      >
        New Project
      </button>
    </div>
  )
}

export default Toolbar

