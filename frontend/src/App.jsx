import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/register";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import SubmitAssignment from "./pages/SubmitAssignment";
import CreateQuiz from "./pages/CreateQuiz";
import QuizPage from "./pages/QuizPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🌐 Landing Page */}
        <Route path="/" element={<Home />} />

        {/* 🔐 Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🎓 Dashboards */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/submit/:assignmentId" element={<SubmitAssignment />} />
        <Route path="/student/quizzes" element={<QuizPage />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/teacher/quizzes/create" element={<CreateQuiz />} />
      </Routes>
    </BrowserRouter>
  );
}