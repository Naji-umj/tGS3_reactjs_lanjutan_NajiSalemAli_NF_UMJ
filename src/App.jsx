import React from 'react'
import { Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Genre from './components/Genre'
import Author from './components/Author'

export default function App() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Admin ReactJS Lanjutan</span>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="nav" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink to="/genre" className="nav-link">Genre</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/author" className="nav-link">Penulis</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Navigate to="/genre" replace />} />
          <Route path="/genre" element={<Genre />} />
          <Route path="/author" element={<Author />} />
        </Routes>
      </main>

      <footer className="text-center py-4 small-muted">
        Dibuat untuk tugas: Read & Create (Genre & Penulis)
      </footer>
    </>
  )
}
