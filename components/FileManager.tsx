'use client'

import React, { useState } from 'react'

interface FileData {
  code: string
  hidden?: boolean
  active?: boolean
}

interface FileManagerProps {
  files: Record<string, FileData>
  updateFiles: (files: Record<string, FileData>) => void
  theme: 'light' | 'dark'
}

const FileManager: React.FC<FileManagerProps> = ({ files, updateFiles, theme }) => {
  const [showNewFileInput, setShowNewFileInput] = useState(false)
  const [newFileName, setNewFileName] = useState('')

  const handleDeleteFile = (path: string) => {
    if (Object.keys(files).length <= 1) {
      alert('Cannot delete the last file')
      return
    }
    
    const newFiles = { ...files }
    delete newFiles[path]
    updateFiles(newFiles)
  }

  const handleCreateFile = () => {
    if (!newFileName.trim()) {
      setShowNewFileInput(false)
      return
    }

    const fileName = newFileName.trim()
    const path = fileName.startsWith('/') ? fileName : `/${fileName}`

    if (files[path]) {
      alert('File already exists')
      setNewFileName('')
      return
    }

    let code = ''
    if (path.endsWith('.jsx') || path.endsWith('.js')) {
      code = `// ${path}\nexport default function Component() {\n  return <div>Hello World</div>\n}\n`
    } else if (path.endsWith('.css')) {
      code = `/* ${path} */\n\n`
    } else if (path.endsWith('.html')) {
      code = `<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n  <title>Document</title>\n</head>\n<body>\n  \n</body>\n</html>`
    }

    updateFiles({
      ...files,
      [path]: {
        code,
        hidden: false,
        active: true,
      },
    })

    setNewFileName('')
    setShowNewFileInput(false)
  }

  return (
    <div
      style={{
        width: '250px',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          padding: '15px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h2
          style={{
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--text-primary)',
          }}
        >
          Files
        </h2>
        <button
          onClick={() => setShowNewFileInput(true)}
          style={{
            width: '24px',
            height: '24px',
            borderRadius: '4px',
            backgroundColor: 'var(--accent-color)',
            color: 'white',
            fontSize: '18px',
            lineHeight: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          +
        </button>
      </div>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '10px',
        }}
      >
        {showNewFileInput && (
          <div
            style={{
              marginBottom: '10px',
              padding: '8px',
              backgroundColor: 'var(--bg-tertiary)',
              borderRadius: '4px',
            }}
          >
            <input
              type="text"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateFile()
                if (e.key === 'Escape') {
                  setShowNewFileInput(false)
                  setNewFileName('')
                }
              }}
              placeholder="filename.jsx"
              autoFocus
              style={{
                width: '100%',
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                fontSize: '12px',
              }}
            />
          </div>
        )}

        {Object.keys(files).map((path) => (
          <div
            key={path}
            style={{
              padding: '8px 12px',
              marginBottom: '4px',
              borderRadius: '4px',
              backgroundColor: files[path].active ? 'var(--accent-color)' : 'transparent',
              color: files[path].active ? 'white' : 'var(--text-primary)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
            }}
            onClick={() => {
              const newFiles = Object.keys(files).reduce((acc, key) => {
                acc[key] = { ...files[key], active: key === path }
                return acc
              }, {} as Record<string, FileData>)
              updateFiles(newFiles)
            }}
          >
            <span
              style={{
                fontSize: '13px',
                fontFamily: 'monospace',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
              }}
            >
              {path}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleDeleteFile(path)
              }}
              style={{
                padding: '2px 6px',
                borderRadius: '4px',
                backgroundColor: files[path].active ? 'rgba(255,255,255,0.2)' : 'transparent',
                color: files[path].active ? 'white' : 'var(--text-secondary)',
                fontSize: '12px',
                cursor: 'pointer',
                marginLeft: '8px',
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FileManager

