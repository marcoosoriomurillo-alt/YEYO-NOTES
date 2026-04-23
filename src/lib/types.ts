export interface Usuario {
  id: string
  auth_id: string
  email: string
  nombre: string
  avatar_url?: string
  created_at: string
}

export interface Libreta {
  id: string
  usuario_id: string
  nombre: string
  color: string
  icono: string
  created_at: string
}

export interface Seccion {
  id: string
  libreta_id: string
  nombre: string
  orden: number
  created_at: string
}

export interface Nota {
  id: string
  seccion_id: string
  usuario_id: string
  titulo: string
  contenido_json: any[]
  fondo_tipo: string
  fondo_valor: string
  etiquetas: string[]
  es_favorita: boolean
  is_pinned: boolean
  created_at: string
  updated_at: string
}

export interface ArchivoAdjunto {
  id: string
  nota_id: string
  tipo: string
  nombre: string
  url: string
  tamanio_bytes: number
  created_at: string
}

export interface GrabacionAudio {
  id: string
  nota_id: string
  nombre: string
  duracion_seg: number
  url: string
  transcripcion?: string
  created_at: string
}

export interface Dibujo {
  id: string
  nota_id: string
  canvas_data: any
  thumbnail_url?: string
  created_at: string
}