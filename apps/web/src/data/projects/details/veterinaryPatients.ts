import type { ProjectDetail } from '@/types/projects';

export const veterinaryPatientsDetail: ProjectDetail = {
  overview: {
    es: 'Sistema para que un veterinario lleve el registro de sus pacientes: los datos de la mascota y de su dueño, el email de contacto, la fecha de ingreso y los síntomas. Cada veterinario ve solo sus propios pacientes.',
    en: 'A system for a veterinarian to keep track of their patients: the pet and owner details, the contact email, the admission date and the symptoms. Each veterinarian sees only their own patients.',
  },
  implementation: {
    es: 'Es una aplicación MERN. La API en Node.js y Express guarda los datos en MongoDB con Mongoose y protege cada ruta con JWT. El registro se confirma por email y la recuperación de la contraseña usa un token enviado al correo. El front es una SPA en React con React Router y Context API para la sesión y los pacientes: permite dar de alta, editar y eliminar pacientes, y cambiar el perfil y la contraseña.',
    en: 'It is a MERN application. The API, built with Node.js and Express, stores the data in MongoDB through Mongoose and protects every route with JWT. Sign-up is confirmed by email and password recovery uses a token sent to the inbox. The front end is a React SPA with React Router and the Context API for the session and the patients: it lets you add, edit and delete patients, and change the profile and the password.',
  },
};
