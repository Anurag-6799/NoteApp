# 📝 NoteApp - MERN Stack

A modern, responsive, and feature-rich Note Taking Application built using the **MERN Stack** (MongoDB, Express, React, Node.js). This application enables users to efficiently manage their notes with a clean and intuitive user interface.

![NoteApp Dashboard](https://github.com/user-attachments/assets/placeholder-image) 
*(Add a screenshot of your dashboard here)*

## ✨ Features

-   **User Authentication**: Secure Login and Signup functionality using JWT (JSON Web Tokens).
-   **Create, Read, Update, Delete (CRUD)**: Full control over your notes. Easily add new notes, edit existing ones, or delete them.
-   **Search Functionality**: Quickly find notes by searching through titles or content.
-   **Tagging System**: Organize notes with tags. Filter notes by specific tags for better management.
-   **Pin Notes**: Pin important notes to the top for quick access.
-   **Dark Mode 🌙**: Built-in dark mode support (system preference or manual toggle) for better creating notes at night.
-   **Responsive Design**: Fully responsive UI that works seamlessly on Desktop, Tablet, and Mobile devices.
-   **Toast Notifications**: Interactive feedback for actions like adding, editing, or deleting notes.

## 🛠️ Tech Stack

### Frontend
-   **React.js**: Library for building the user interface.
-   **Vite**: Fast build tool and development server.
-   **Tailwind CSS**: Utility-first CSS framework for rapid and modern styling.
-   **Axios**: For making HTTP requests to the backend.
-   **React Router**: For client-side routing.

### Backend
-   **Node.js**: JavaScript runtime environment.
-   **Express.js**: Web framework for building the API.
-   **MongoDB**: NoSQL database for storing user data and notes.
-   **Mongoose**: ODM (Object Data Modeling) library for MongoDB and Node.js.
-   **JWT (JSON Web Token)**: For secure user authentication.

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
-   **Node.js** (v14 or higher) installed.
-   **MongoDB** installed locally or valid MongoDB Atlas connection string.

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Anurag-6799/NoteApp.git
    cd NoteApp
    ```

2.  **Backend Setup**
    Navigate to the backend directory and install dependencies:
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `backend` root and add your configuration:
    ```env
    PORT=8000
    CONNECTION_STRING=your_mongodb_connection_string
    ACCESS_TOKEN_SECRET=your_secret_key
    ```
    Start the backend server:
    ```bash
    npm start
    ```

3.  **Frontend Setup**
    Navigate to the frontend directory (open a new terminal):
    ```bash
    cd frontend
    npm install
    ```
    Start the development server:
    ```bash
    npm run dev
    ```

4.  **Access the App**
    Open your browser and go to `http://localhost:5173` (or the port shown in your terminal).

## 🔮 Future Improvements

We are constantly working to improve NoteApp. Here are some planned features:
-   **🎨 Color Coded Notes**: Ability to change the background color of individual notes for better visual organization.
-   **📂 Archived Notes**: Move completed or old notes to an archive instead of deleting them.
-   **🔒 Password Protected Notes**: Secure specific sensitive notes with a password.
-   **☁️ Cloud Deployment**: Deploying the application to AWS/Vercel for public access.

## 🤝 Contributing

Contributions are welcome! If you have any suggestions or want to improve the code, feel free to submit a Pull Request.

---
Developed with ❤️ using the MERN Stack.
