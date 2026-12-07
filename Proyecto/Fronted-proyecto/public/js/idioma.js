/* Idioma de la interfaz: español e inglés. No traduce los datos almacenados. */
window.Idioma = (function () {
    'use strict';
    const diccionario = {
        "No se pudo obtener una sugerencia": "Could not get a suggestion",
        "Se alcanzó el límite de consultas a Gemini. Espere un minuto.": "Gemini request limit reached. Wait a minute.",
        "El máximo de caracteres no es válido": "Invalid character limit",
        "El contexto no es válido": "Invalid context",
        "Falta el texto": "Text is required",
        "Pidiendo sugerencia…": "Requesting suggestion…",
        "Escriba un texto antes de pedir una sugerencia": "Enter some text before requesting a suggestion",
        "Descartar": "Discard",
        "Usar sugerencia": "Use suggestion",
        "Sugerencia de Gemini": "Gemini suggestion",
        "Sugerir mejora": "Suggest improvement",
        "ACCIONES": "ACTIONS",
        "ADMINISTRACIÓN ACADÉMICA": "ACADEMIC ADMINISTRATION",
        "Acceso protegido y controlado por roles.": "Secure access controlled by roles.",
        "Activar notificaciones": "Enable notifications",
        "Administración y": "Administration and",
        "Registro de Cursos": "Course Registration",
        "Administrá niveles, temáticas y áreas SFIA.": "Manage levels, topics and SFIA areas.",
        "Alternar navegación": "Toggle navigation",
        "Anterior": "Previous",
        "Avanzado": "Advanced",
        "BUSCAR": "SEARCH",
        "Buscar en el sitio": "Search the site",
        "Buscar estado...": "Search status...",
        "Buscar por código o nombre...": "Search by code or name...",
        "Buscar por código, nombre o descripción...": "Search by code, name or description...",
        "Buscar por código, nombre o director...": "Search by code, name or director...",
        "Buscar por código, nombre, escuela, carrera, estado o temática...": "Search by code, name, school, degree, status or topic...",
        "Buscar por identificación, nombre o correo...": "Search by ID, name or email...",
        "Buscar por nombre": "Search by name",
        "Buscar...": "Search...",
        "Básico": "Basic",
        "CANCELAR": "CANCEL",
        "CAPACIDADES": "CAPABILITIES",
        "CARRERA": "DEGREE PROGRAM",
        "CARRERA (si aplica)": "DEGREE PROGRAM (if applicable)",
        "CARRERAS": "DEGREE PROGRAMS",
        "CASA CERTIFICADORA": "CERTIFICATION BODY",
        "CASAS CERTIFICADORAS Y CERTIFICACIONES": "CERTIFICATION BODIES AND CERTIFICATIONS",
        "CATÁLOGOS": "CATALOGS",
        "CERTIFICACIONES": "CERTIFICATIONS",
        "CERTIFICACIÓN": "CERTIFICATION",
        "COMPETENCIAS": "COMPETENCIES",
        "CONTRASEÑA": "PASSWORD",
        "CORREO ELECTRÓNICO": "EMAIL",
        "CRÉDITOS": "CREDITS",
        "CURSOS": "COURSES",
        "Características académicas": "Academic characteristics",
        "Cargando registros...": "Loading records...",
        "Catalogo-Carreras": "Degree Program Catalog",
        "Catalogo-Certificaciones": "Certification Catalog",
        "Catalogo-Escuela": "School Catalog",
        "Catalogo-Moneda": "Currency Catalog",
        "Catalogos": "Catalogs",
        "Catálogo - Metodologías": "Methodology Catalog",
        "Catálogo de Estados del Curso": "Course Status Catalog",
        "Catálogos": "Catalogs",
        "Certificaciones y moneda": "Certifications and currency",
        "Certificación": "Certification",
        "Clasificación": "Classification",
        "Comenzar →": "Get started →",
        "Competencias": "Competencies",
        "Competencias y perfiles": "Competencies and profiles",
        "Complete los campos requeridos para establecer su cuenta en el sistema...": "Complete the required fields to set up your account...",
        "Comprobando sesión...": "Checking session...",
        "Configuración de cursos": "Course settings",
        "Confirmación de aprobación": "Approval confirmation",
        "Consulta información académica de forma rápida.": "Quickly access academic information.",
        "Consulte la lista de usuarios registrados en el sistema y realice búsquedas por identificación o nombre.": "View registered users and search by ID or name.",
        "Contiene errores": "Contains errors",
        "Contraseña": "Password",
        "Correo Electrónico": "Email",
        "Correo electrónico:": "Email:",
        "Correos de prueba (Ethereal)": "Test emails (Ethereal)",
        "Cursos": "Courses",
        "Cursos previos o conocimientos necesarios": "Previous courses or required knowledge",
        "CÓDIGO": "CODE",
        "CÓDIGO DEL CURSO": "COURSE CODE",
        "Código del curso": "Course code",
        "DESCRIPCIÓN": "DESCRIPTION",
        "DESCRIPCIÓN CORTA": "SHORT DESCRIPTION",
        "DESCRIPCIÓN DE LA METODOLOGÍA": "METHODOLOGY DESCRIPTION",
        "DESCRIPCIÓN DEL CURSO": "COURSE DESCRIPTION",
        "DESCRIPCIÓN LARGA": "LONG DESCRIPTION",
        "DETALLE": "DETAILS",
        "DIRECTOR": "DIRECTOR",
        "Datos académicos": "Academic data",
        "Datos generales": "General information",
        "Debe seleccionar una fecha de nacimiento válida.": "Select a valid date of birth.",
        "Desarrollo Curricular y Rectoría.": "Curriculum Development and Rector's Office.",
        "Describa la certificación o casa certificadora...": "Describe the certification or certification body...",
        "Describa la metodología...": "Describe the methodology...",
        "Descripción": "Description",
        "Destinatarios:": "Recipients:",
        "Dirección:": "Address:",
        "Director de la escuela, Rectoría y Vicerrectoría.": "School Director, Rector's Office and Vice Rector's Office.",
        "EN PRODUCCIÓN": "IN PRODUCTION",
        "ESCUELA": "SCHOOL",
        "ESCUELA ASOCIADA": "ASSOCIATED SCHOOL",
        "ESCUELAS": "SCHOOLS",
        "ESTADO": "STATUS",
        "ESTADO CURSO": "COURSE STATUS",
        "ESTADOS DEL CURSO": "COURSE STATUSES",
        "Edad": "Age",
        "Edad Actual": "Current age",
        "Ej. Aprendizaje Basado en Proyectos": "E.g. Project-Based Learning",
        "Ej. Ingeniería del Software": "E.g. Software Engineering",
        "Ejecutar búsqueda": "Run search",
        "El teléfono debe contener exactamente 8 dígitos numéricos.": "Phone number must contain exactly 8 digits.",
        "Enviar confirmación": "Send confirmation",
        "Enviar solicitud": "Send request",
        "Escuela": "School",
        "Escuelas y carreras": "Schools and degree programs",
        "Espacio de aprendizaje con tecnología": "Technology-enabled learning space",
        "Estado": "Status",
        "Fecha de Nacimiento": "Date of birth",
        "Femenino": "Female",
        "Filtrar cursos por estado": "Filter courses by status",
        "Filtros del catálogo": "Catalog filters",
        "GUARDAR": "SAVE",
        "GUARDAR CURSO": "SAVE COURSE",
        "Genero": "Gender",
        "Gestiona de forma fácil y segura los cursos, usuarios y procesos académicos de la Universidad CENFOTEC.": "Easily and securely manage courses, users and academic processes at Universidad CENFOTEC.",
        "Gestioná estados y metodologías de los cursos.": "Manage course statuses and methodologies.",
        "Gestioná la información que permite organizar, completar y mantener actualizados los cursos de la Universidad CENFOTEC.": "Manage the information needed to organize and keep Universidad CENFOTEC courses up to date.",
        "Gestión de Solicitudes, Usuarios y Accesos": "Request, User and Access Management",
        "Gestión de Usuarios - Sistema Curricular CENFOTEC": "User Management - CENFOTEC Curriculum System",
        "Gestión de cursos": "Course management",
        "Género": "Gender",
        "HORAS": "HOURS",
        "HORAS EXTRACLASE": "EXTRACURRICULAR HOURS",
        "INACTIVOS": "INACTIVE",
        "INGRESAR": "SIGN IN",
        "INICIAR SESIÓN": "SIGN IN",
        "Identificación": "ID number",
        "Imagen de Perfil": "Profile picture",
        "Información académica": "Academic information",
        "Información adicional del curso": "Additional course information",
        "Ingrese el nombre": "Enter the name",
        "Ingrese la descripción": "Enter the description",
        "Ingrese su nombre (mínimo 3 letras)": "Enter your first name (at least 3 letters)",
        "Ingrese su nombre (mínimo 3 letras).": "Enter your first name (at least 3 letters).",
        "Ingrese su primer apellido (mínimo 3 letras)": "Enter your first surname (at least 3 letters)",
        "Ingrese su segundo apellido": "Enter your second surname",
        "Ingrese su segundo apellido (mínimo 3 letras).": "Enter your second surname (at least 3 letters).",
        "Ingrese sus apellidos (mínimo 3 letras).": "Enter your surnames (at least 3 letters).",
        "Ingrese un correo con formato válido (admin@dominio.com).": "Enter a valid email address (admin@domain.com).",
        "Ingrese un número de identificación válido.": "Enter a valid ID number.",
        "Iniciar sesión - Sistema de Desarrollo Curricular y Docente": "Sign in - Curriculum and Faculty Development System",
        "Inicio - Sistema de Desarrollo Curricular y Docente": "Home - Curriculum and Faculty Development System",
        "Inicio de Catálogos": "Catalog Home",
        "Inicio | Universidad CENFOTEC": "Home | Universidad CENFOTEC",
        "Intermedio": "Intermediate",
        "Ir al": "Go to the",
        "La contraseña que ingresó no cumple con los requisitos obligatorios.": "Your password does not meet the requirements.",
        "Limpiar": "Clear",
        "Los campos marcados con * son obligatorios.": "Fields marked with * are required.",
        "META DESCRIPCIÓN": "META DESCRIPTION",
        "METADATOS": "METADATA",
        "METODOLOGÍAS": "METHODOLOGIES",
        "METODOLOGÍAS DE APRENDIZAJE": "LEARNING METHODOLOGIES",
        "MODALIDAD": "DELIVERY MODE",
        "MONEDA": "CURRENCY",
        "Mantené los datos necesarios para registrar cursos.": "Maintain the data required to register courses.",
        "Masculino": "Male",
        "Moneda y certificación": "Currency and certification",
        "Máximo 40 caracteres": "Maximum 40 characters",
        "NIVEL": "LEVEL",
        "NIVEL DE COMPLEJIDAD": "COMPLEXITY LEVEL",
        "NOMBRE": "NAME",
        "NOMBRE DEL CURSO": "COURSE NAME",
        "NOMBRE DEL ESTADO": "STATUS NAME",
        "NOMBRE EN POWER CAMPUS": "POWER CAMPUS NAME",
        "Nivel de Complejidad": "Complexity level",
        "Nombre": "Name",
        "Nombre Completo": "Full name",
        "Nombre completo del curso": "Full course name",
        "Nombre del curso": "Course name",
        "Notificaciones de revisión y aprobación de cursos registrados.": "Review and approval notifications for registered courses.",
        "Observaciones (opcional)": "Comments (optional)",
        "Organizá las escuelas y carreras disponibles.": "Organize available schools and degree programs.",
        "PALABRAS CLAVE": "KEYWORDS",
        "PENDIENTES": "PENDING",
        "PERFIL DE INGRESO": "ENTRY PROFILE",
        "PERFIL DE SALIDA": "EXIT PROFILE",
        "PERIODO E-COMMERCE": "E-COMMERCE PERIOD",
        "PROGRAMA": "PROGRAM",
        "Palabras clave separadas por coma": "Comma-separated keywords",
        "Por favor, seleccione una opción de género.": "Please select a gender option.",
        "Prefiero no decir": "Prefer not to say",
        "Primer Apellido": "First surname",
        "REDES SOCIALES": "SOCIAL MEDIA",
        "REGISTRAR": "REGISTER",
        "REGISTRAR CURSO": "REGISTER COURSE",
        "REGRESAR": "BACK",
        "REPORTES": "REPORTS",
        "REQUISITOS DESEABLES": "DESIRABLE REQUIREMENTS",
        "REQUISITOS INDISPENSABLES": "MANDATORY REQUIREMENTS",
        "Registra, edita y administra los cursos disponibles.": "Register, edit and manage available courses.",
        "Registrar Nueva Cuenta de Usuario": "Register New User Account",
        "Registrar Temática": "Register topic",
        "Registrar carrera": "Register degree program",
        "Registrar casa certificadora o certificación": "Register certification body or certification",
        "Registrar curso": "Register course",
        "Registrar escuela": "Register school",
        "Registrar metodología": "Register methodology",
        "Registrar nivel": "Register level",
        "Registrar área SFIA": "Register SFIA area",
        "Registro de Cuenta - Sistema Curricular CENFOTEC": "Account Registration - CENFOTEC Curriculum System",
        "Regístrate aquí": "Register here",
        "Reportes": "Reports",
        "SALIR": "SIGN OUT",
        "SIMBOLO": "SYMBOL",
        "Secciones del curso": "Course sections",
        "Segundo Apellido": "Second surname",
        "Seguridad": "Security",
        "Seleccionar curso": "Select course",
        "Seleccione su fecha de nacimiento": "Select your date of birth",
        "Seleccione un curso": "Select a course",
        "Seleccione un director": "Select a director",
        "Seleccione un nivel": "Select a level",
        "Seleccione una escuela": "Select a school",
        "Seleccione una opción": "Select an option",
        "Seleccioná una categoría en el menú lateral para consultar o administrar sus registros. Esta información se utiliza al registrar y actualizar cursos.": "Select a category in the sidebar to view or manage records. This information is used when registering and updating courses.",
        "Siguiente": "Next",
        "Solicitar generación de código a Desarrollo Curricular": "Request code generation from Curriculum Development",
        "Solicitud de revisión": "Review request",
        "TEMÁTICA": "TOPIC",
        "TODOS": "ALL",
        "Teléfono": "Phone",
        "Temáticas - Sistema de Desarrollo Curricular y Docente": "Topics - Curriculum and Faculty Development System",
        "Total de registros en el sistema: 0": "Total records in the system: 0",
        "USUARIOS": "USERS",
        "Variedad de catalogos para automatizar tus funciones.": "A variety of catalogs to automate your tasks.",
        "Ver / Ocultar": "Show / Hide",
        "Volver a cursos": "Back to courses",
        "VÍNCULOS DE INTERÉS": "USEFUL LINKS",
        "WhatsApp General:": "General WhatsApp:",
        "inicio del sistema": "system home",
        "¡Bienvenido al área de catálogos!": "Welcome to the catalog area!",
        "¿Cómo empezar?": "How to get started?",
        "¿No tienes una cuenta?": "Don't have an account?",
        "¿Qué podés gestionar?": "What can you manage?",
        "ÁREA SFIA": "SFIA AREA",
        "ÁREA SFIA (opcional)": "SFIA AREA (optional)",
        "Área SFIA - Sistema de Desarrollo Curricular y Docente": "SFIA Area - Curriculum and Faculty Development System",
        "> Centro de Asistencia": "> Help Center",
        "> Términos y condiciones de uso del sitio web": "> Website terms and conditions",
        "8 a 15 caracteres (Mayús, minús, número)": "8 to 15 characters (uppercase, lowercase, number)",
        "INICIO": "HOME",
        "EDITAR": "EDIT",
        "ELIMINAR": "DELETE",
        "VER": "VIEW",
        "OCULTAR": "HIDE",
        "INACTIVAR": "DEACTIVATE",
        "SOLICITAR REVISIÓN": "REQUEST REVIEW",
        "REENVIAR REVISIÓN": "RESEND REVIEW REQUEST",
        "ACTUALIZAR": "UPDATE",
        "MODIFICAR CURSO": "EDIT COURSE",
        "Modificar curso": "Edit course",
        "GUARDAR CAMBIOS": "SAVE CHANGES",
        "Desarrollo / Borrador": "Development / Draft",
        "Producción / Aprobado": "Production / Approved",
        "Inactivo": "Inactive",
        "Presencial": "In person",
        "Virtual": "Online",
        "Híbrida": "Hybrid",
        "No aplica": "Not applicable",
        "Por generar (Desarrollo Curricular)": "Pending generation (Curriculum Development)",
        "Código pendiente": "Pending code",
        "Pendiente de asignación manual": "Pending manual assignment",
        "Todos los cursos registrados.": "All registered courses.",
        "Cursos que ya se están ejecutando.": "Courses currently running.",
        "Cursos detenidos o dados de baja.": "Suspended or discontinued courses.",
        "No hay cursos en esta categoría.": "No courses in this category.",
        "Aún no hay cursos registrados. Use el botón REGISTRAR para crear el primero.": "No courses registered yet. Use REGISTER to create the first one.",
        "No se encontraron cursos con esa búsqueda.": "No courses matched your search.",
        "No se encontraron usuarios con esa búsqueda.": "No users matched your search.",
        "No se encontraron monedas.": "No currencies found.",
        "No hay metodologías registradas.": "No methodologies registered.",
        "Consultando destinatarios...": "Loading recipients...",
        "No hay destinatarios disponibles.": "No recipients available.",
        "Su rol solo permite consultar.": "Your role only allows viewing.",
        "Inicie sesión para continuar.": "Sign in to continue.",
        "Correos de aprobación:": "Approval emails:",
        "Revise los campos marcados antes de guardar el curso.": "Review the marked fields before saving the course.",
        "La opción seleccionada no es válida.": "The selected option is invalid.",
        "No se encontró el curso que desea modificar.": "The course you want to edit was not found.",
        "No se pudo conectar con la API": "Could not connect to the API",
        "Debe iniciar sesión": "You must sign in",
        "El id no es válido": "The ID is invalid",
        "El código debe ser numérico (solo dígitos).": "The code must be numeric (digits only).",
        "El código solo admite letras, números y guiones.": "The code may only contain letters, numbers and hyphens.",
        "Ya existe un registro con este código.": "A record with this code already exists.",
        "Seleccione una fecha válida": "Select a valid date",
        "Nombre Power Campus": "Power Campus name",
        "Modalidad": "Delivery mode",
        "Nivel de complejidad": "Complexity level",
        "Créditos": "Credits",
        "Horas": "Hours",
        "Moneda": "Currency",
        "Área SFIA": "SFIA area",
        "Metodologías": "Methodologies",
        "Descripción corta": "Short description",
        "Meta descripción": "Meta description",
        "Requisitos": "Requirements",
        "Capacidades": "Capabilities",
        "Perfiles": "Profiles",
        "Metadatos": "Metadata",
        "Registrar nueva metodología": "Register new methodology",
        "Modificar metodología": "Edit methodology",
        "Modificar área SFIA": "Edit SFIA area",
        "Editar nivel": "Edit level",
        "Registrar temática": "Register topic",
        "Modificar Tematica": "Edit topic",
        "¿Marcar este curso como inactivo?": "Mark this course as inactive?",
        "Modificar carrera": "Edit degree program",
        "Modificar casa certificadora o certificación": "Edit certification body or certification",
        "Modificar escuela": "Edit school",
        "No hay escuelas registradas. Regístrelas primero en Catálogos.": "No schools registered. Register them in Catalogs first.",
        "Seleccione la escuela del curso.": "Select the course school.",
        "La carrera no pertenece a la escuela seleccionada.": "The degree program does not belong to the selected school.",
        "Asigne manualmente el código antes de aprobar.": "Assign the code manually before approving.",
        "Ingrese el código del curso o solicite su generación a Desarrollo Curricular.": "Enter the course code or request its generation from Curriculum Development.",
        "El código debe tener de 2 a 20 caracteres: letras, números, guion o guion bajo, sin espacios.": "The code must be 2 to 20 characters: letters, numbers, hyphens or underscores, without spaces.",
        "Ya existe un curso con este código.": "A course with this code already exists.",
        "Ingrese el nombre del curso.": "Enter the course name.",
        "El nombre debe tener al menos 3 caracteres.": "The name must have at least 3 characters.",
        "El nombre admite máximo 100 caracteres.": "The name allows a maximum of 100 characters.",
        "Seleccione el estado del curso.": "Select the course status.",
        "Seleccione la modalidad.": "Select the delivery mode.",
        "Seleccione el nivel de complejidad.": "Select the complexity level.",
        "Seleccione la moneda.": "Select the currency.",
        "Seleccione la temática.": "Select the topic.",
        "Ingrese los créditos del curso.": "Enter the course credits.",
        "Los créditos deben ser un número entero entre 1 y 30.": "Credits must be an integer between 1 and 30.",
        "Ingrese las horas del curso.": "Enter the course hours.",
        "Las horas deben ser un número entero entre 1 y 1000.": "Hours must be an integer between 1 and 1000.",
        "Las horas extraclase deben ser un número entero mayor o igual a 0.": "Extracurricular hours must be a nonnegative integer.",
        "No tiene permiso para usar este formulario": "You do not have permission to use this form",
        "No se encontró el curso": "Course not found",
        "Un curso aprobado no se puede editar": "An approved course cannot be edited",
        "Su usuario no tiene escuela asignada": "Your user account has no assigned school",
        "No hay metodologías para mostrar.": "No methodologies to display.",
        "No se encontraron metodologías con esa búsqueda.": "No methodologies matched your search.",
        "No hay áreas para mostrar.": "No SFIA areas to display.",
        "No se encontraron áreas con esa búsqueda.": "No SFIA areas matched your search.",
        "No hay carreras para mostrar.": "No degree programs to display.",
        "No se encontraron carreras con esa búsqueda.": "No degree programs matched your search.",
        "No hay certificaciones para mostrar.": "No certifications to display.",
        "No se encontraron certificaciones con esa búsqueda.": "No certifications matched your search.",
        "No hay escuelas para mostrar.": "No schools to display.",
        "No se encontraron escuelas con esa búsqueda.": "No schools matched your search.",
        "No hay estados para mostrar.": "No statuses to display.",
        "No se encontraron estados con esa búsqueda.": "No statuses matched your search.",
        "No hay niveles para mostrar.": "No levels to display.",
        "No se encontraron niveles con esa búsqueda.": "No levels matched your search.",
        "No hay temáticas para mostrar.": "No topics to display.",
        "No se encontraron temáticas con esa búsqueda.": "No topics matched your search.",
        "ACCIONES *": "ACTIONS *",
        "ADMINISTRACIÓN ACADÉMICA *": "ACADEMIC ADMINISTRATION *",
        "BUSCAR *": "SEARCH *",
        "CANCELAR *": "CANCEL *",
        "CAPACIDADES *": "CAPABILITIES *",
        "CARRERA *": "DEGREE PROGRAM *",
        "CARRERAS *": "DEGREE PROGRAMS *",
        "CASA CERTIFICADORA *": "CERTIFICATION BODY *",
        "CASAS CERTIFICADORAS Y CERTIFICACIONES *": "CERTIFICATION BODIES AND CERTIFICATIONS *",
        "CATÁLOGOS *": "CATALOGS *",
        "CERTIFICACIONES *": "CERTIFICATIONS *",
        "CERTIFICACIÓN *": "CERTIFICATION *",
        "COMPETENCIAS *": "COMPETENCIES *",
        "CONTRASEÑA *": "PASSWORD *",
        "CORREO ELECTRÓNICO *": "EMAIL *",
        "CRÉDITOS *": "CREDITS *",
        "CURSOS *": "COURSES *",
        "CÓDIGO *": "CODE *",
        "CÓDIGO DEL CURSO *": "COURSE CODE *",
        "DESCRIPCIÓN *": "DESCRIPTION *",
        "DESCRIPCIÓN CORTA *": "SHORT DESCRIPTION *",
        "DESCRIPCIÓN DE LA METODOLOGÍA *": "METHODOLOGY DESCRIPTION *",
        "DESCRIPCIÓN DEL CURSO *": "COURSE DESCRIPTION *",
        "DESCRIPCIÓN LARGA *": "LONG DESCRIPTION *",
        "DETALLE *": "DETAILS *",
        "DIRECTOR *": "DIRECTOR *",
        "EN PRODUCCIÓN *": "IN PRODUCTION *",
        "ESCUELA *": "SCHOOL *",
        "ESCUELA ASOCIADA *": "ASSOCIATED SCHOOL *",
        "ESCUELAS *": "SCHOOLS *",
        "ESTADO *": "STATUS *",
        "ESTADO CURSO *": "COURSE STATUS *",
        "ESTADOS DEL CURSO *": "COURSE STATUSES *",
        "GUARDAR *": "SAVE *",
        "GUARDAR CURSO *": "SAVE COURSE *",
        "HORAS *": "HOURS *",
        "HORAS EXTRACLASE *": "EXTRACURRICULAR HOURS *",
        "INACTIVOS *": "INACTIVE *",
        "INGRESAR *": "SIGN IN *",
        "INICIAR SESIÓN *": "SIGN IN *",
        "META DESCRIPCIÓN *": "META DESCRIPTION *",
        "METADATOS *": "METADATA *",
        "METODOLOGÍAS *": "METHODOLOGIES *",
        "METODOLOGÍAS DE APRENDIZAJE *": "LEARNING METHODOLOGIES *",
        "MODALIDAD *": "DELIVERY MODE *",
        "MONEDA *": "CURRENCY *",
        "NIVEL *": "LEVEL *",
        "NIVEL DE COMPLEJIDAD *": "COMPLEXITY LEVEL *",
        "NOMBRE *": "NAME *",
        "NOMBRE DEL CURSO *": "COURSE NAME *",
        "NOMBRE DEL ESTADO *": "STATUS NAME *",
        "NOMBRE EN POWER CAMPUS *": "POWER CAMPUS NAME *",
        "PALABRAS CLAVE *": "KEYWORDS *",
        "PENDIENTES *": "PENDING *",
        "PERFIL DE INGRESO *": "ENTRY PROFILE *",
        "PERFIL DE SALIDA *": "EXIT PROFILE *",
        "PERIODO E-COMMERCE *": "E-COMMERCE PERIOD *",
        "PROGRAMA *": "PROGRAM *",
        "REDES SOCIALES *": "SOCIAL MEDIA *",
        "REGISTRAR *": "REGISTER *",
        "REGISTRAR CURSO *": "REGISTER COURSE *",
        "REGRESAR *": "BACK *",
        "REPORTES *": "REPORTS *",
        "REQUISITOS DESEABLES *": "DESIRABLE REQUIREMENTS *",
        "REQUISITOS INDISPENSABLES *": "MANDATORY REQUIREMENTS *",
        "SALIR *": "SIGN OUT *",
        "SIMBOLO *": "SYMBOL *",
        "TEMÁTICA *": "TOPIC *",
        "TODOS *": "ALL *",
        "USUARIOS *": "USERS *",
        "VÍNCULOS DE INTERÉS *": "USEFUL LINKS *",
        "ÁREA SFIA *": "SFIA AREA *",
        "INICIO *": "HOME *",
        "EDITAR *": "EDIT *",
        "ELIMINAR *": "DELETE *",
        "VER *": "VIEW *",
        "OCULTAR *": "HIDE *",
        "INACTIVAR *": "DEACTIVATE *",
        "SOLICITAR REVISIÓN *": "REQUEST REVIEW *",
        "REENVIAR REVISIÓN *": "RESEND REVIEW REQUEST *",
        "ACTUALIZAR *": "UPDATE *",
        "MODIFICAR CURSO *": "EDIT COURSE *",
        "GUARDAR CAMBIOS *": "SAVE CHANGES *",
        "Ej. 101": "E.g. 101",
        "Ej. 4": "E.g. 4",
        "Ej. 48": "E.g. 48",
        "Ej. 6001": "E.g. 6001",
        "Ej. AWS Certified Solutions Architect": "E.g. AWS Certified Solutions Architect",
        "Ej. MET-001": "E.g. MET-001",
        "Ej. SOF": "E.g. SOF",
        "Ej. SOF-101": "E.g. SOF-101",
        "Ej: 112340567": "E.g. 112340567",
        "Ej: 88888888": "E.g. 88888888"
};
    const clave = 'idioma_interfaz';
    let idioma = 'es';
    try { if (localStorage.getItem(clave) === 'en') idioma = 'en'; } catch (error) { /* almacenamiento no disponible */ }
    const originales = new WeakMap();
    const atributos = new WeakMap();
    const atributosUI = ['placeholder', 'title', 'aria-label', 'alt'];
    const selectorUI = 'header, footer, button, label, legend, .sugerencia_titulo, .sugerencia_cantidad, th, dt, h1, h2, h3, h4, h5, h6, title, .vacio, .estado, .pendiente_codigo, .error, .aviso, .mensaje, [role="status"], [role="alert"], #conteo, #ayuda_pestana, #paso_curso, #edad_calculada, #error_formulario, #acceso-reportes, #conf-destinatarios, #res-destinatarios, #enlaces-vista, #aviso_edicion';
    const normalizar = texto => texto.trim().replace(/\s+/g, ' ');

    function ingles(texto) {
        const limpio = normalizar(texto);
        if (Object.prototype.hasOwnProperty.call(diccionario, limpio)) return diccionario[limpio];
        let m = limpio.match(/^La sugerencia tiene (\d+) caracteres y el máximo es (\d+)\. Pida otra sugerencia\.$/);
        if (m) return 'The suggestion has ' + m[1] + ' characters and the limit is ' + m[2] + '. Request another suggestion.';
        m = limpio.match(/^Mostrando (\d+) de (\d+) (.+)$/);
        if (m) {
            const tipos = { registros: 'records', cursos: 'courses', usuarios: 'users', escuelas: 'schools', carreras: 'degree programs', áreas: 'SFIA areas', metodologías: 'methodologies', estados: 'statuses', niveles: 'levels', monedas: 'currencies', certificaciones: 'certifications', temáticas: 'topics' };
            if (tipos[m[3]]) return 'Showing ' + m[1] + ' of ' + m[2] + ' ' + tipos[m[3]];
        }
        m = limpio.match(/^Total de registros en el sistema: (\d+) de (\d+)$/);
        if (m) return 'Total records in the system: ' + m[1] + ' of ' + m[2];
        m = limpio.match(/^(\d+) de (\d+)$/);
        if (m) return m[1] + ' of ' + m[2];
        m = limpio.match(/^Ver correo (\d+)$/);
        if (m) return 'View email ' + m[1];
        m = limpio.match(/^¿Eliminar "(.*)"\?$/);
        if (m) return 'Delete "' + m[1] + '"?';
        if (limpio.startsWith('Cursos aún sin ejecutar:')) return 'Courses not yet running: ' + limpio.slice('Cursos aún sin ejecutar:'.length).trim().replace(/Desarrollo \/ Borrador/g, 'Development / Draft');
        return texto;
    }

    function traducir(texto) {
        return idioma === 'en' ? ingles(String(texto)) : String(texto);
    }

    function traducirNodo(nodo, inicial) {
        const padre = nodo.parentElement;
        if (!padre || padre.closest('script, style, textarea, [data-no-traducir]')) return;
        const actual = nodo.nodeValue;
        if (!actual.trim()) return;
        let registro = originales.get(nodo);
        if (!registro || actual !== registro.mostrado) {
            // Los textos dinámicos de tablas y selectores de datos no son etiquetas de interfaz.
            if (!inicial && !registro && !padre.closest(selectorUI)) {
                if (padre.tagName !== 'OPTION' || !(padre.value === '' || ['estado','modalidad','sexo','nivel_complejidad'].includes(padre.parentElement.id))) return;
            }
            const en = ingles(actual);
            if (en === actual) return;
            registro = { original: actual, ingles: en, mostrado: actual };
            originales.set(nodo, registro);
        }
        if (padre.tagName === 'OPTION' && !padre.hasAttribute('value')) padre.value = padre.textContent;
        const destino = idioma === 'en' ? registro.original.replace(/^(\s*)[\s\S]*?(\s*)$/, function (_, antes, despues) { return antes + registro.ingles + despues; }) : registro.original;
        registro.mostrado = destino;
        if (actual !== destino) nodo.nodeValue = destino;
    }

    function traducirAtributos(elemento) {
        if (elemento.closest('[data-no-traducir]')) return;
        let registro = atributos.get(elemento);
        if (!registro) { registro = {}; atributos.set(elemento, registro); }
        atributosUI.forEach(function (nombre) {
            const valor = elemento.getAttribute(nombre);
            if (valor === null) return;
            let dato = registro[nombre];
            if (!dato || dato.mostrado !== valor) {
                const en = ingles(valor);
                if (en === valor) return;
                dato = registro[nombre] = { original: valor, ingles: en, mostrado: valor };
            }
            const destino = idioma === 'en' ? dato.ingles : dato.original;
            dato.mostrado = destino;
            if (valor !== destino) elemento.setAttribute(nombre, destino);
        });
    }

    function recorrer(raiz, inicial) {
        if (raiz.nodeType === Node.TEXT_NODE) { traducirNodo(raiz, inicial); return; }
        if (raiz.nodeType !== Node.ELEMENT_NODE) return;
        traducirAtributos(raiz);
        raiz.querySelectorAll('[placeholder], [title], [aria-label], [alt]').forEach(traducirAtributos);
        const lector = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
        let nodo;
        while ((nodo = lector.nextNode())) traducirNodo(nodo, inicial);
    }

    function actualizarBotones() {
        document.querySelectorAll('.btn_idioma').forEach(function (boton) {
            const etiqueta = idioma === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish';
            if (boton.getAttribute('aria-label') !== etiqueta) boton.setAttribute('aria-label', etiqueta);
            if (boton.getAttribute('title') !== etiqueta) boton.setAttribute('title', etiqueta);
            boton.setAttribute('aria-pressed', String(idioma === 'en'));
        });
    }

    function aplicar() {
        document.documentElement.lang = idioma;
        recorrer(document.documentElement, false);
        actualizarBotones();
    }

    function cambiar() {
        idioma = idioma === 'es' ? 'en' : 'es';
        try { localStorage.setItem(clave, idioma); } catch (error) { /* almacenamiento no disponible */ }
        aplicar();
        document.dispatchEvent(new CustomEvent('idioma:cambio', { detail: idioma }));
    }

    // Captura las etiquetas estáticas antes de que los otros scripts carguen datos.
    recorrer(document.documentElement, true);
    aplicar();
    document.addEventListener('click', function (evento) {
        if (evento.target.closest('.btn_idioma')) { evento.preventDefault(); cambiar(); }
    });
    const observador = new MutationObserver(function (cambios) {
        cambios.forEach(function (cambio) {
            if (cambio.type === 'characterData') traducirNodo(cambio.target, false);
            else if (cambio.type === 'attributes') traducirAtributos(cambio.target);
            else cambio.addedNodes.forEach(function (nodo) { recorrer(nodo, false); });
        });
        actualizarBotones();
    });
    observador.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: atributosUI });
    return { traducir: traducir, actual: function () { return idioma; }, cambiar: cambiar };
})();
