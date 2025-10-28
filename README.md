# CipherStudio - Browser-Based React IDE

CipherStudio is a powerful, browser-based React IDE that allows users to create, edit, and preview React projects entirely in the browser. Similar to CodeSandbox or NextLeap.js, CipherStudio provides a complete development environment without requiring local setup.

## Features

### Core Features (Required)
- ✅ **File Management**: Create, delete, and organize project files with an intuitive file explorer
- ✅ **Code Editor**: Rich code editing powered by Sandpack's Monaco-based editor
- ✅ **Live Preview**: Real-time preview of your React project as you code
- ✅ **Save & Load**: Projects are automatically saved to localStorage with unique project IDs
- ✅ **Clean UI/UX**: Modern, intuitive interface with a professional layout

### Bonus Features
- ✅ **Theme Switcher**: Toggle between light and dark themes
- ✅ **Responsive UI**: Optimized for desktop and tablet screens
- ✅ **Auto-save**: Automatic saving to localStorage on every change

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Code Execution**: Sandpack (CodeSandbox)
- **Editor**: Sandpack's built-in Monaco Editor
- **Styling**: Vanilla CSS with CSS Variables

### Backend (Optional)
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB (Atlas)
- **API**: RESTful API for project persistence

## Project Structure

```
cipherstudio/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main IDE component
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── FileManager.tsx    # File management panel
│   ├── Toolbar.tsx        # Top toolbar
│   └── ThemeToggle.tsx    # Theme switcher
├── backend/                # Backend API (optional)
│   ├── server.js          # Express server
│   └── package.json       # Backend dependencies
├── package.json           # Frontend dependencies
├── tsconfig.json          # TypeScript config
└── README.md             # This file
```

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cypher
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Backend Setup (Optional)

For cloud persistence, set up the backend:

1. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables**
   Create a `.env` file in the backend directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   ```

3. **Start the backend server**
   ```bash
   npm run dev
   ```

## Usage

### Creating a Project
1. Click "New Project" to start fresh
2. A new project ID will be generated automatically

### Managing Files
- Click the **"+"** button in the file panel to create new files
- Click on a file name to open it in the editor
- Click the **"×"** button to delete a file
- Click on a file name to set it as the active file

### Editing Code
- Write your code in the editor
- The preview updates automatically as you type
- Supports React, JavaScript, CSS, and HTML files

### Themes
- Click the theme toggle button (bottom right) to switch between light and dark themes

### Project Persistence
- Projects are automatically saved to localStorage
- Each project has a unique ID that persists across sessions
- No manual save required!

## Deployment

### Frontend Deployment (Vercel)

1. Push your code to GitHub
2. Import the project to Vercel
3. Deploy automatically on every push

### Backend Deployment (Render/Railway/Cyclic)

1. Push your backend code to GitHub
2. Deploy to Render/Railway/Cyclic
3. Configure environment variables
4. Update frontend API URL if needed

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser (Client)                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Toolbar  │  │  FileManager │  │    Editor    │          │
│  └──────────┘  └──────────────┘  └──────────────┘          │
│                                                               │
│                     ┌──────────────┐                         │
│                     │   Preview    │                         │
│                     └──────────────┘                         │
│                                                               │
│                    localStorage                               │
│                  (Project Storage)                            │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ (Optional)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Backend API                             │
├─────────────────────────────────────────────────────────────┤
│                    Express Server                            │
│                    MongoDB Atlas                             │
└─────────────────────────────────────────────────────────────┘
```

### Design Decisions

1. **Sandpack over Monaco**: Used Sandpack for code execution and preview, as it handles React bundling automatically
2. **localStorage First**: Implemented localStorage for instant functionality without requiring backend setup
3. **Component Structure**: Separated concerns with dedicated components for each major feature
4. **CSS Variables**: Used CSS variables for theme support, making it easy to add new themes
5. **Project ID System**: Each project has a unique ID for persistence and identification

## API Endpoints (Backend)

### GET /api/health
Health check endpoint

### GET /api/projects/:projectId
Fetch a project by ID

### POST /api/projects
Save or update a project

### GET /api/projects/user/:userId
Get all projects for a user

### DELETE /api/projects/:projectId
Delete a project

## Development

### Adding Features

1. **File Renaming**: Extend FileManager component to add rename functionality
2. **Folders**: Implement folder structure in FileManager
3. **Export**: Add export to ZIP functionality
4. **Deployment**: Integrate with deployment services

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Author

Built as part of the CipherStudio assignment.

## Acknowledgments

- Sandpack by CodeSandbox for the excellent editor and bundler
- Next.js team for the great framework
- Monaco Editor for the code editing experience

