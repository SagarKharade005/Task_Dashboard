# TR Task Dashboard

A comprehensive React.js task management application built with modern development tools and organized component architecture.

## 🚀 Features

- **Task Management**: Create, edit, delete, and organize tasks
- **Drag & Drop**: Move tasks between columns (To Do, In Progress, Done)
- **Search & Filter**: Find tasks by title, description, priority, assignee, or status
- **Priority System**: Organize tasks by High, Medium, or Low priority
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Local Storage**: Tasks persist between sessions
- **Statistics Dashboard**: View task counts and progress metrics

## 📁 Project Structure

```
TR_Task_Dashboard/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── TaskCard/
│   │   │   ├── TaskCard.jsx
│   │   │   └── TaskCard.css
│   │   ├── TaskColumn/
│   │   │   ├── TaskColumn.jsx
│   │   │   └── TaskColumn.css
│   │   ├── TaskForm/
│   │   │   ├── TaskForm.jsx
│   │   │   └── TaskForm.css
│   │   ├── FilterBar/
│   │   │   ├── FilterBar.jsx
│   │   │   └── FilterBar.css
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.jsx
│   │   │   └── SearchBar.css
│   │   └── Modal/
│   │       ├── Modal.jsx
│   │       └── Modal.css
│   ├── hooks/
│   │   └── useTasks.js
│   ├── utils/
│   │   └── taskHelpers.js
│   ├── styles/
│   │   ├── main.css
│   │   └── TaskDashboard.css
│   ├── data/
│   │   └── initialTasks.js
│   ├── App.jsx
│   ├── index.js
│   └── constants.js
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (version 14.17.5 or higher)
- npm (version 6.14.14 or higher)

### Installation

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000/` (or the next available port)

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## 🏗️ Architecture

### Components

- **TaskCard**: Individual task display with drag & drop functionality
- **TaskColumn**: Column container for tasks by status (To Do, In Progress, Done)
- **TaskForm**: Modal form for creating and editing tasks
- **FilterBar**: Task filtering controls by priority, assignee, and status
- **SearchBar**: Real-time task search functionality
- **Modal**: Reusable modal component for forms and dialogs

### Custom Hooks

- **useTasks**: Central state management for tasks, filters, and operations

### Utilities

- **taskHelpers**: Task filtering, sorting, validation, and export/import utilities

### Data Management

- **Local Storage**: Tasks persist between browser sessions
- **Initial Data**: Pre-populated with sample tasks for demonstration
- **Constants**: Centralized configuration for statuses, priorities, and themes

## 🎨 Features in Detail

### Task Management

- Create new tasks with title, description, priority, assignee, and due date
- Edit existing tasks with inline form
- Delete tasks with confirmation
- Drag tasks between status columns

### Filtering & Search

- Search tasks by title and description
- Filter by priority level (High, Medium, Low)
- Filter by assignee name
- Filter by task status
- Clear all filters with one click

### Statistics Dashboard

- Total task count
- Tasks by status breakdown
- Visual progress indicators

### Responsive Design

- Mobile-first responsive layout
- Touch-friendly drag & drop on mobile
- Optimized for all screen sizes

## 🔧 Technologies Used

- **React 17** - UI library with hooks
- **Vite** - Fast build tool and development server
- **CSS3** - Modern styling with Flexbox and Grid
- **ESLint** - Code linting and formatting
- **Local Storage API** - Data persistence

## 🚀 Future Enhancements

- Backend API integration
- User authentication and authorization
- Team collaboration features
- Task assignments and notifications
- File attachments for tasks
- Time tracking functionality
- Export tasks to CSV/PDF
- Dark mode theme

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is private and for development purposes.
