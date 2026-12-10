import React from "react";
import "./index.css";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { profile } from "./data";
import { useReveal } from "./hooks";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Home /><About /><Skills /><Experience /><Projects /><Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
