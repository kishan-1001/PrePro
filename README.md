# DSA & OOPs Master



**DSA & OOPs Master** is an interactive web application designed to help students and developers sharpen their skills in Data Structures, Algorithms, and Object-Oriented Programming. It provides a gamified learning experience with instant feedback, scoring, and a competitive leaderboard to make practicing core computer science concepts more engaging and effective.

This project is built as a complete frontend application that simulates a full-stack MERN environment, focusing on a robust and responsive user experience with React and TypeScript.

---

## ✨ Features

-   **🔐 User Authentication:** Secure user registration and login system. Session persistence is handled locally.
-   **👤 User Profile:** A dedicated profile page displaying user information and key statistics like total score and problems solved.
-   **🧠 Dual MCQ Categories:** Practice from a large, randomized pool of high-quality Multiple-Choice Questions for both **OOPs** and **DSA**.
-   **🏆 Real-time Scoring:** Earn **+1 point** for every correct MCQ answer. Scores are updated instantly in the user's profile and on the header.
-   **💻 Curated DSA Problems:** Browse a paginated list of 500 DSA problems, categorized by topic and difficulty, with direct links to solve them on LeetCode.
-   **📈 Leaderboard:** See how you stack up against other users on a public leaderboard, ranked by total score.
-   **📱 Responsive Design:** A clean, modern UI built with Tailwind CSS that works beautifully on devices of all sizes.
-   **💨 Fast & Smooth UX:** Built as a Single Page Application (SPA) with smooth transitions and loading states to ensure a great user experience.

---

## 🛠️ Tech Stack

This project is currently a **frontend-only application** that masterfully simulates a backend using browser technologies.

-   **Frontend:**
    -   [React](https://reactjs.org/) (v19)
    -   [TypeScript](https://www.typescriptlang.org/)
    -   [React Router](https://reactrouter.com/) for client-side routing
    -   [Tailwind CSS](https://tailwindcss.com/) for styling
-   **State Management:**
    -   React Context API for global state management (e.g., user authentication).
-   **Simulated Backend:**
    -   Mock API service built with TypeScript.
    -   Browser `localStorage` is used for data persistence (users, scores) to simulate a database.

---

##  LOCAL
To run this project locally, follow these steps:

1.  **Prerequisites:**
    -   Make sure you have [Node.js](https://nodejs.org/) and `npm` installed on your machine.

2.  **Clone the repository:**


3.  **Install dependencies:**
   
    npm install
    npm run dev
  

5.  Open your browser and navigate to `http://localhost:5173` (or the address shown in your terminal).

---

## 🌟 Future Improvements

-   **Full MERN Implementation:** Replace the mock API with a full Node.js/Express backend connected to a real MongoDB database.
-   **Automated LeetCode Tracking:** Integrate the LeetCode API to automatically detect when a user has successfully solved a problem.
-   **Timed Quizzes:** Add an optional timer to MCQ sections for a more challenging experience.
-   **Bookmark Problems:** Allow users to bookmark specific MCQs or DSA problems for later review.
-   **Advanced User Analytics:** Create a dashboard showing user progress over time, strengths, and weaknesses by topic.