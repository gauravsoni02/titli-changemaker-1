import React, { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Lenis from "lenis";
import "@/App.css";

import { Nav } from "@/components/titli/Nav";
import { Hero } from "@/components/titli/Hero";
import { HowItWorks } from "@/components/titli/HowItWorks";
import { ForSchools } from "@/components/titli/ForSchools";
import { ForStudents } from "@/components/titli/ForStudents";
import { Impact } from "@/components/titli/Impact";
import { WhereItGoes } from "@/components/titli/WhereItGoes";
import { Partners } from "@/components/titli/Partners";
import { BreakTheTaboo } from "@/components/titli/BreakTheTaboo";
import { FinalCTA } from "@/components/titli/FinalCTA";
import { Footer } from "@/components/titli/Footer";

import { AuthProvider, useAuth } from "@/auth/AuthContext";

const AuthPage = lazy(() => import("@/pages/AuthPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const SchoolRegisterPage = lazy(() => import("@/pages/SchoolRegisterPage"));
const StudentFundraiserPage = lazy(() => import("@/pages/StudentFundraiserPage"));

function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.75,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      autoRaf: true,
    });

    return () => lenis.destroy();
  }, []);
}

function Landing() {
  const { coordinator } = useAuth();
  const navigate = useNavigate();

  useLenis();

  const isSignedIn =
    coordinator && typeof coordinator === "object";

  const handleRegisterSchool = () => {
    if (isSignedIn) {
      navigate("/dashboard");
      return;
    }

    navigate("/register");
  };

  return (
    <div className="App">
      <div id="top" />

      <Nav onRegisterSchool={handleRegisterSchool} />

      <Hero
        onRegisterSchool={handleRegisterSchool}
        onStartFundraiser={() => navigate("/student")}
      />

      <HowItWorks />

      <ForSchools onRegister={handleRegisterSchool} />

      <ForStudents
        onStart={() => navigate("/student")}
      />

      <Impact />

      <WhereItGoes />

      <Partners />

      <BreakTheTaboo />

      <FinalCTA
        onRegisterSchool={handleRegisterSchool}
        onStartFundraiser={() => navigate("/student")}
      />

      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<p role="status" className="p-6 text-center">Loading…</p>}>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/login" element={<AdminPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/signup" element={<AuthPage />} />
            <Route path="/register" element={<SchoolRegisterPage />} />
            <Route path="/student" element={<StudentFundraiserPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;




