import React from 'react'
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import Register from './pages/Register'
import Login from './pages/Login'
import Single from './pages/Single'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Write from './pages/Write'

// ✅ Layout must RETURN JSX
const Layout = () => (
  <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <Navbar />
    <main style={{ flex: 1 }}>
      <Outlet />
    </main>
    <Footer />
  </div>
)

// ✅ Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true, // ✅ default route
        element: <Home />
      },
      {
        path: "single", // no leading slash
        element: <Single />
      },
      {
        path: "write",
        element: <Write />
      }
    ]
  },
  {
    path: "/register",
    element: <Register />
  },
  {
    path: "/login",
    element: <Login />
  }
])

// ✅ App component
const App = () => {
  return <RouterProvider router={router} />
}

export default App