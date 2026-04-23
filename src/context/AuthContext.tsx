import { createContext, useContext, useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { Usuario } from '../lib/types'

interface AuthContextType {
  user: User | null
    usuario: Usuario | null
      loading: boolean
        signOut: () => Promise<void>
        }

        const AuthContext = createContext<AuthContextType>({
          user: null,
            usuario: null,
              loading: true,
                signOut: async () => {},
                })

                export const useAuth = () => useContext(AuthContext)

                export function AuthProvider({ children }: { children: React.ReactNode }) {
                  const [user, setUser] = useState<User | null>(null)
                    const [usuario, setUsuario] = useState<Usuario | null>(null)
                      const [loading, setLoading] = useState(true)

                        const fetchUsuario = async (authId: string) => {
                            const { data } = await supabase
                                  .from('usuarios')
                                        .select('*')
                                              .eq('auth_id', authId)
                                                    .single()
                                                        if (data) setUsuario(data)
                                                          }

                                                            useEffect(() => {
                                                                supabase.auth.getSession().then(({ data: { session } }) => {
                                                                      setUser(session?.user ?? null)
                                                                            if (session?.user) fetchUsuario(session.user.id)
                                                                                  setLoading(false)
                                                                                      })

                                                                                          const { data: { subscription } } = supabase.auth.onAuthStateChange(
                                                                                                (_event, session) => {
                                                                                                        setUser(session?.user ?? null)
                                                                                                                if (session?.user) fetchUsuario(session.user.id)
                                                                                                                        else setUsuario(null)
                                                                                                                                setLoading(false)
                                                                                                                                      }
                                                                                                                                          )

                                                                                                                                              return () => subscription.unsubscribe()
                                                                                                                                                }, [])

                                                                                                                                                  const signOut = async () => {
                                                                                                                                                      await supabase.auth.signOut()
                                                                                                                                                          setUser(null)
                                                                                                                                                              setUsuario(null)
                                                                                                                                                                }

                                                                                                                                                                  return (
                                                                                                                                                                      <AuthContext.Provider value={{ user, usuario, loading, signOut }}>
                                                                                                                                                                            {children}
                                                                                                                                                                                </AuthContext.Provider>
                                                                                                                                                                                  )
                                                                                                                                                                                  }