const ROLES = {
  ADMINISTRADOR: 'administrador',
  DIRECTOR: 'director_escuela',
  DESARROLLO: 'desarrollo_curricular',
  RECTORIA: 'rectoria',
  VICERRECTORIA: 'vicerrectoria'
};

const TODOS = Object.values(ROLES);

const PERMISOS = {
  'usuarios:gestionar': [ROLES.ADMINISTRADOR],
  'perfil:editar_propio': TODOS,
  'catalogos:leer': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR, ROLES.DESARROLLO],
  'catalogos:escribir': [ROLES.ADMINISTRADOR],
  'cursos:leer_todos': [
    ROLES.ADMINISTRADOR,
    ROLES.DESARROLLO,
    ROLES.RECTORIA,
    ROLES.VICERRECTORIA
  ],
  'cursos:leer_propios': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR],
  'cursos:registrar': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR],
  'cursos:editar': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR, ROLES.DESARROLLO],
  'cursos:eliminar': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR],
  'cursos:consultar': TODOS,
  'cursos:enviar_revision': [ROLES.ADMINISTRADOR, ROLES.DIRECTOR],
  'cursos:revisar': [ROLES.ADMINISTRADOR, ROLES.DESARROLLO],
  'cursos:aprobar': [ROLES.ADMINISTRADOR, ROLES.DESARROLLO],
  'cursos:generar_codigo': [ROLES.ADMINISTRADOR, ROLES.DESARROLLO],
  'cursos:notificar': [ROLES.ADMINISTRADOR, ROLES.DESARROLLO],
  'reportes:ver': [ROLES.ADMINISTRADOR, ROLES.RECTORIA, ROLES.VICERRECTORIA]
};

module.exports = { ROLES, PERMISOS };
