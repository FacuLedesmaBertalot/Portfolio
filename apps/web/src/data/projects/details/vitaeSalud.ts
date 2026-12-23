import type { ProjectDetail } from '@/types/projects';

export const vitaeSaludDetail: ProjectDetail = {
  overview: {
    es: 'Sistema de turnos médicos. Los pacientes eligen especialista, fecha y horario y reservan sin crear una cuenta; los médicos entran a un panel privado para ver y administrar su agenda. Lo que buscaba resolver es que dos personas no puedan reservar el mismo horario.',
    en: 'A medical appointment system. Patients choose a specialist, a date and a time and book without creating an account; doctors sign in to a private dashboard to view and manage their schedule. The main thing I wanted to solve is that two people can never book the same slot.',
  },
  implementation: {
    es: 'Es una aplicación MERN con Node.js, Express, MongoDB y React. Antes de reservar se consultan los horarios ocupados, y un índice único en la base de datos impide que dos pacientes tomen el mismo turno. Cada turno genera un token de cancelación para que el paciente lo anule desde un enlace, sin iniciar sesión. El panel usa JWT y roles: el superadministrador ve estadísticas, gestiona los médicos, con su foto, y modera los testimonios. El sitio incluye preguntas frecuentes con buscador, y la lógica de cada pantalla está en hooks personalizados.',
    en: 'It is a MERN application with Node.js, Express, MongoDB and React. Busy slots are checked before booking, and a unique index in the database stops two patients from taking the same appointment. Every appointment generates a cancellation token so the patient can cancel it from a link, without signing in. The dashboard uses JWT and roles: the super administrator sees statistics, manages the doctors, with their photos, and moderates testimonials. The site includes FAQs with a search box, and the logic of each screen lives in custom hooks.',
  },
};
