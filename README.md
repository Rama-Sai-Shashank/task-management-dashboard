# 📝 Task Management Dashboard

A modern, responsive Task Management Dashboard built using **React.js**, **Redux Toolkit**, and **Material UI**.  
This project demonstrates core frontend skills including state management, UI design, testing, and CI setup.

---

## 🚀 Features

- 📋 Display list of tasks
- ➕ Add new tasks with mandatory title
- ✏️ Edit existing tasks
- 🗑️ Delete tasks instantly
- 🔁 Toggle task status (Pending / Completed)
- 🎯 Filter tasks (All / Completed / Pending)
- 🔍 Search tasks by title (works with filters)
- 🌗 Light / Dark theme toggle
- 🎨 Advanced UI with animations and hover effects
- 🧪 Unit testing using Jest & React Testing Library

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Functional Components & Hooks)
- **State Management**: Redux Toolkit
- **UI Library**: Material UI (MUI)
- **Testing**: Jest, React Testing Library
- **CI (Bonus)**: GitHub Actions

---

## 📂 Project Structure

```
src/
├── app/
│   └── store.js
├── features/
│   └── tasks/
│       └── tasksSlice.js
├── components/
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
│   ├── FilterBar.jsx
│   └── ThemeToggle.jsx
├── pages/
│   └── Dashboard.jsx
├── __tests__/
│   └── TaskApp.test.jsx
├── App.js
└── index.js
```

---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd task-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the application:
   ```bash
   npm start
   ```

4. Open in browser:
   ```
   http://localhost:3000
   ```

---

## 🧪 Running Tests

```bash
npm test
```

---

## 🎥 Loom Video Explanation

A short Loom video is included explaining:
- Application features
- Redux Toolkit state flow
- Component structure
- UI decisions and design choices
- Testing and CI setup

---

## 🧠 Design & Development Decisions

- Redux Toolkit was chosen to reduce boilerplate and manage global state efficiently.
- Material UI was used to build a clean, professional, and responsive interface.
- Role-based queries were used in tests to follow accessibility best practices.
- Mock data was used to simulate API behavior as no backend was required.

---

## ⭐ Bonus Features

- Unit tests using Jest & React Testing Library
- GitHub Actions CI pipeline for automated testing and build

---

## 📌 Author

**Rama Sai Shashank**  
Frontend Developer Intern Applicant
