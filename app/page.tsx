'use client'

import { useState, useEffect } from 'react'
import { SandpackProvider, SandpackCodeEditor, SandpackPreview } from '@codesandbox/sandpack-react'
import FileManager from '@/components/FileManager'
import Toolbar from '@/components/Toolbar'
import ThemeToggle from '@/components/ThemeToggle'

export default function Home() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [files, setFiles] = useState({
    '/App.jsx': {
      code: `export default function App() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to CipherStudio!</h1>
      <p>Start editing App.jsx to see changes</p>
    </div>
  )
}
`,
      hidden: false,
      active: true,
    },
    '/index.js': {
      code: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
`,
      hidden: false,
    },
    '/styles.css': {
      code: `body {
  font-family: sans-serif;
  margin: 0;
  padding: 0;
}

#root {
  min-height: 100vh;
}
`,
      hidden: false,
    },
    '/index.html': {
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sandpack App</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`,
      hidden: false,
    },
  })

  const [projectId, setProjectId] = useState<string>('')

  useEffect(() => {
    const savedProjectId = localStorage.getItem('cipherstudio-projectId')
    if (savedProjectId) {
      setProjectId(savedProjectId)
      loadProject(savedProjectId)
    } else {
      const newProjectId = `project-${Date.now()}`
      setProjectId(newProjectId)
      localStorage.setItem('cipherstudio-projectId', newProjectId)
    }
  }, [])

  useEffect(() => {
    if (projectId) {
      const projectData = {
        id: projectId,
        files,
        updatedAt: new Date().toISOString(),
      }
      localStorage.setItem(`cipherstudio-${projectId}`, JSON.stringify(projectData))
    }
  }, [files, projectId])

  const loadProject = (id: string) => {
    const savedData = localStorage.getItem(`cipherstudio-${id}`)
    if (savedData) {
      try {
        const project = JSON.parse(savedData)
        setFiles(project.files)
      } catch (error) {
        console.error('Failed to load project:', error)
      }
    }
  }

  const updateFiles = (newFiles: typeof files) => {
    setFiles(newFiles)
  }

  const handleNewProject = () => {
    const newProjectId = `project-${Date.now()}`
    setProjectId(newProjectId)
    localStorage.setItem('cipherstudio-projectId', newProjectId)
    
    setFiles({
      '/App.jsx': {
        code: `export default function App() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Welcome to CipherStudio!</h1>
      <p>Start editing App.jsx to see changes</p>
    </div>
  )
}
`,
        hidden: false,
        active: true,
      },
      '/index.js': {
        code: `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
`,
        hidden: false,
      },
      '/styles.css': {
        code: `body {
  font-family: sans-serif;
  margin: 0;
  padding: 0;
}

#root {
  min-height: 100vh;
}
`,
        hidden: false,
      },
      '/index.html': {
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sandpack App</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`,
        hidden: false,
      },
    })
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Toolbar projectId={projectId} onNewProject={handleNewProject} />
      
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <FileManager
          files={files}
          updateFiles={updateFiles}
          theme={theme}
        />
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <SandpackProvider
            theme={theme}
            files={files}
            template="react"
          >
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <SandpackCodeEditor
                  style={{ flex: 1 }}
                  showTabs
                  showInlineErrors
                  showLineNumbers
                />
              </div>
              
              <div style={{ width: '50%', display: 'flex', flexDirection: 'column', borderLeft: '1px solid var(--border-color)' }}>
                <SandpackPreview
                  style={{ flex: 1 }}
                  showNavigator
                  showRefreshButton
                />
              </div>
            </div>
          </SandpackProvider>
        </div>
      </div>

      <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </div>
  )
}

