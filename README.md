# 📋 Task Manager Application# TaskManagerApp

A modern, scalable task management system built with **Angular 13+** and **NgRx** for state management.This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 13.3.11.

## Prerequisites & Installation Commands

### Install Node.js and npm

```bash
# Download and install Node.js (v14 or higher) from https://nodejs.org/
# Verify installation
node --version
npm --version
```

### Install Angular CLI

```bash
# Install Angular CLI globally
npm install -g @angular/cli@13

# Verify installation
ng version
```

### Create New Angular Project

```bash
# Navigate to your projects folder
cd "C:\Users\YourName\Desktop\Projects"

# Create new Angular project with routing and SCSS
ng new "Task Manager App" --routing --style=scss

# Navigate into project
cd "Task Manager App"
```

### Install NgRx Packages

```bash
# Install NgRx Store, Effects, Entity, and DevTools
npm install @ngrx/store@13.2.0 --save
npm install @ngrx/effects@13.2.0 --save
npm install @ngrx/entity@13.2.0 --save
npm install @ngrx/store-devtools@13.2.0 --save

# Verify installations
npm list @ngrx/store @ngrx/effects @ngrx/entity @ngrx/store-devtools
```

### Run Development Server

```bash
# Start the development server
ng serve

# Or specify a port
ng serve --port 4200

# Open browser at http://localhost:4200
```

### Build for Production

```bash
# Build the application
ng build --configuration production

# Output will be in dist/ folder
```

## 🌟 Features## Development server

### Task ManagementRun `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

- ✅ Create, Update, Delete tasks

- 📝 Task attributes: Title, Description, Due Date, Priority, Status## Code scaffolding

- 🔄 Status: Not Started, In Progress, Completed

- ⚡ Priority: Low, Medium, High, CriticalRun `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

- ⏰ Overdue task highlighting

## Build

### Project Management

- 📁 Create and manage projectsRun `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

- 📊 Dashboard with task statistics

- 📈 Progress tracking per project## Running unit tests

- 🔗 Link tasks to projects

### Advanced Features

- 🔍 Search and filter tasks## Running end-to-end tests

- 📊 Sort by multiple criteria

- 🔒 XSS protection

- ⚡ Optimized performance## Further help

## 🛠️ Tech StackTo get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

- Angular 13+
- NgRx (Store, Effects, Entity, DevTools)
- TypeScript (Strict Mode)
- SCSS (No external UI libraries)
- RxJS

## 🚀 Quick Start

### Prerequisites

- Node.js v14+
- npm v6+
- Angular CLI v13: `npm install -g @angular/cli@13`

### Installation

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Open browser to http://localhost:4200/
```

### Build for Production

```bash
ng build --configuration production
```

## 📁 Project Structure

```
src/app/
├── models/          # TypeScript interfaces
├── services/        # Business logic
├── store/           # NgRx state management
│   ├── actions/
│   ├── reducers/
│   ├── selectors/
│   └── effects/
├── pages/           # Feature components
│   ├── dashboard/
│   └── tasks/
└── shared/          # Reusable components
```

## 🎯 Key Implementations

### NgRx State Management

Complete Redux implementation with:

- Actions for all state changes
- Reducers for state transitions
- Effects for async operations
- Selectors for memoized queries
- Entity adapters for optimized CRUD

### Security

- Input sanitization (XSS prevention)
- Form validation
- Type-safe TypeScript

### Performance

- OnPush change detection
- Memoized selectors
- Optimized rendering

## 📱 Usage

### Create a Project

1. Go to Dashboard
2. Click "Create Project"
3. Enter name & description
4. Save

### Manage Tasks

1. Go to Tasks or click a project
2. Click "Create Task"
3. Fill in details (title, description, due date, priority, project)
4. Save

### Filter & Sort

Use the filter panel to:

- Search by keywords
- Filter by status, priority, or project
- Sort by various fields
- Toggle sort order

## 🧪 Testing

```bash
# Unit tests
ng test

# E2E tests
ng e2e
```

## 🔧 Configuration

The app uses environment files:

- `environment.ts` - Development
- `environment.prod.ts` - Production

## 📊 Performance

- Bundle size: ~3MB (dev), optimized for prod
- First load: <3s
- OnPush change detection throughout
- Lazy-loading ready architecture

## 🐛 Troubleshooting

If you encounter build errors:

1. Delete `node_modules` and `package-lock.json`
2. Run `npm install`
3. Run `ng serve`

## 📝 Development Notes

### Prompts Used to Build This Application

1. "Build a task management system using Angular 13+ with NgRx"
2. "Create models for tasks and projects with TypeScript interfaces"
3. "Implement NgRx store with actions, reducers, effects, and selectors"
4. "Create reusable components for task cards, project cards, and forms"
5. "Build dashboard showing project summaries with task statistics"
6. "Implement task filtering and sorting functionality"
7. "Add form validation and XSS protection"
8. "Style application with SCSS without external libraries"
9. "Optimize with OnPush change detection"
10. "Create comprehensive documentation"

### Best Practices Implemented

- Modular architecture
- Reactive programming with RxJS
- Type safety with strict TypeScript
- Security measures (XSS prevention)
- Performance optimization
- Responsive design
- Clean code principles

## 🔮 Future Enhancements

- Backend API integration
- User authentication
- Real-time collaboration
- Task attachments
- Email notifications
- Dark mode
- Analytics dashboard

## 👨‍💻 Author

Built as a technical assessment for Procreator

## 📄 License

This project is available for review and evaluation purposes.

---

**Built with ❤️ using Angular & NgRx**
