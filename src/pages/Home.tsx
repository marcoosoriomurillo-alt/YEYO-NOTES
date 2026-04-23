import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Libreta, Nota } from '../lib/types';
import {
  Plus,
  Search,
  Star,
  BookOpen,
  LogOut,
  ChevronRight,
} from 'lucide-react';

export default function Home() {
  const { usuario, signOut } = useAuth();
  const navigate = useNavigate();
  const [libretas, setLibretas] = useState<Libreta[]>([]);
  const [recientes, setRecientes] = useState<Nota[]>([]);
  const [favoritas, setFavoritas] = useState<Nota[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [usuario]);

  const fetchData = async () => {
    if (!usuario) return;
    setLoading(true);
    const [l, r, f] = await Promise.all([
      supabase
        .from('libretas')
        .select('*')
        .eq('usuario_id', usuario.id)
        .order('created_at'),
      supabase
        .from('notas')
        .select('*')
        .eq('usuario_id', usuario.id)
        .order('updated_at', { ascending: false })
        .limit(5),
      supabase
        .from('notas')
        .select('*')
        .eq('usuario_id', usuario.id)
        .eq('es_favorita', true)
        .limit(5),
    ]);
    if (l.data) setLibretas(l.data);
    if (r.data) setRecientes(r.data);
    if (f.data) setFavoritas(f.data);
    setLoading(false);
  };

  const crearNota = async () => {
    if (!usuario || libretas.length === 0) return;
    const { data: secciones } = await supabase
      .from('secciones')
      .select('*')
      .eq('libreta_id', libretas[0].id)
      .limit(1);
    if (!secciones || secciones.length === 0) return;
    const { data } = await supabase
      .from('notas')
      .insert({
        seccion_id: secciones[0].id,
        usuario_id: usuario.id,
        titulo: 'Sin titulo',
        contenido_json: [],
      })
      .select()
      .single();
    if (data) navigate('/nota/' + data.id);
  };

  const crearLibreta = async () => {
    if (!usuario) return;
    const colores = [
      '#6C63FF',
      '#FF6584',
      '#43B89C',
      '#F59E0B',
      '#EF4444',
      '#8B5CF6',
    ];
    const idx = libretas.length % colores.length;
    const { data } = await supabase
      .from('libretas')
      .insert({
        usuario_id: usuario.id,
        nombre: 'Libreta ' + (libretas.length + 1),
        color: colores[idx],
        icono: 'LB',
      })
      .select()
      .single();
    if (data) {
      await supabase.from('secciones').insert({
        libreta_id: data.id,
        nombre: 'General',
        orden: 0,
      });
      fetchData();
    }
  };

  if (loading)
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <p style={{ color: '#6B7280' }}>Cargando...</p>
      </div>
    );

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#1A1A2E',
        paddingBottom: '100px',
      }}
    >
      <div
        style={{
          background: '#252540',
          padding: '20px 20px 16px',
          borderBottom: '1px solid #6C63FF22',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px',
          }}
        >
          <div>
            <h1
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '26px',
                fontWeight: '800',
                background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              YEYO
            </h1>
            <p style={{ color: '#6B7280', fontSize: '13px' }}>
              Hola, {usuario?.nombre?.split(' ')[0]}
            </p>
          </div>
          <button
            onClick={signOut}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#6B7280',
            }}
          >
            <LogOut size={20} />
          </button>
        </div>

        <div style={{ position: 'relative' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#6B7280',
            }}
          />
          <input
            className="yeyo-input"
            placeholder="Buscar notas..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            style={{ paddingLeft: '38px', background: '#1A1A2E' }}
          />
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        {favoritas.length > 0 && (
          <div style={{ marginBottom: '28px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
              }}
            >
              <Star size={16} color="#F59E0B" fill="#F59E0B" />
              <h2
                style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}
              >
                Favoritas
              </h2>
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {favoritas.map((nota) => (
                <NotaCard
                  key={nota.id}
                  nota={nota}
                  onClick={() => navigate('/nota/' + nota.id)}
                />
              ))}
            </div>
          </div>
        )}

        {recientes.length > 0 && (
          <div style={{ marginBottom: '28px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
              }}
            >
              <BookOpen size={16} color="#6C63FF" />
              <h2
                style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}
              >
                Recientes
              </h2>
            </div>
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              {recientes.map((nota) => (
                <NotaCard
                  key={nota.id}
                  nota={nota}
                  onClick={() => navigate('/nota/' + nota.id)}
                />
              ))}
            </div>
          </div>
        )}

        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={16} color="#6C63FF" />
              <h2
                style={{ color: '#fff', fontSize: '15px', fontWeight: '600' }}
              >
                Libretas
              </h2>
            </div>
            <button
              onClick={crearLibreta}
              style={{
                background: '#6C63FF22',
                border: '1px solid #6C63FF44',
                borderRadius: '8px',
                padding: '6px 12px',
                color: '#6C63FF',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              + Nueva
            </button>
          </div>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
          >
            {libretas.map((libreta) => (
              <LibretaCard key={libreta.id} libreta={libreta} />
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={crearNota}
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '24px',
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #6C63FF, #FF6584)',
          border: 'none',
          cursor: 'pointer',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px #6C63FF55',
        }}
      >
        <Plus size={26} />
      </button>
    </div>
  );
}

function NotaCard({ nota, onClick }: { nota: Nota; onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: '#252540',
        borderRadius: '12px',
        padding: '14px 16px',
        border: '1px solid #6C63FF22',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            color: '#fff',
            fontWeight: '600',
            fontSize: '14px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {nota.titulo || 'Sin titulo'}
        </p>
        <p style={{ color: '#6B7280', fontSize: '12px', marginTop: '2px' }}>
          {new Date(nota.updated_at).toLocaleDateString('es', {
            day: '2-digit',
            month: 'short',
          })}
        </p>
      </div>
      <ChevronRight size={16} color="#6B7280" />
    </div>
  );
}

function LibretaCard({ libreta }: { libreta: Libreta }) {
  return (
    <div
      style={{
        background: '#252540',
        borderRadius: '12px',
        padding: '16px',
        border: '1px solid ' + libreta.color + '33',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        cursor: 'pointer',
      }}
    >
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '10px',
          background: libreta.color + '22',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: libreta.color,
          fontWeight: '700',
          fontSize: '14px',
        }}
      >
        {libreta.icono}
      </div>
      <div style={{ flex: 1 }}>
        <p style={{ color: '#fff', fontWeight: '600', fontSize: '15px' }}>
          {libreta.nombre}
        </p>
        <p style={{ color: '#6B7280', fontSize: '12px', marginTop: '2px' }}>
          Libreta
        </p>
      </div>
      <ChevronRight size={16} color="#6B7280" />
    </div>
  );
}
