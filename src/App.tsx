import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import NotaEditor from './pages/NotaEditor'

function AppRoutes() {
  const { user, loading } = useAuth()

    if (loading) return (
        <div style={{
              display: 'flex',
                    alignItems: 'center',
                          justifyContent: 'center',
                                minHeight: '100vh',
                                      background: '#1A1A2E'
                                          }}>
                                                <div style={{ textAlign: 'center' }}>
                                                        <h1 style={{
                                                                  fontFamily: 'Poppins, sans-serif',
                                                                            fontSize: '48px',
                                                                                      fontWeight: '800',
                                                                                                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                                                                                                          WebkitBackgroundClip: 'text',
                                                                                                                    WebkitTextFillColor: 'transparent',
                                                                                                                            }}>YEYO</h1>
                                                                                                                                    <p style={{ color: '#6B7280', marginTop: '8px' }}>Cargando...</p>
                                                                                                                                          </div>
                                                                                                                                              </div>
                                                                                                                                                )

                                                                                                                                                  return (
                                                                                                                                                      <Routes>
                                                                                                                                                            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
                                                                                                                                                                  <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
                                                                                                                                                                        <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
                                                                                                                                                                              <Route path="/nota/:id" element={user ? <NotaEditor /> : <Navigate to="/login" />} />
                                                                                                                                                                                  </Routes>
                                                                                                                                                                                    )
                                                                                                                                                                                    }

                                                                                                                                                                                    export default function App() {
                                                                                                                                                                                      return (
                                                                                                                                                                                          <AuthProvider>
                                                                                                                                                                                                <AppRoutes />
                                                                                                                                                                                                    </AuthProvider>
                                                                                                                                                                                                      )
                                                                                                                                                                                                      }