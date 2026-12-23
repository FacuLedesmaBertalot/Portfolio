import type { ProjectDetail } from '@/types/projects';

export const upTaskDetail: ProjectDetail = {
  overview: {
    es: 'Aplicación para organizar proyectos y tareas al estilo Trello. Cada persona crea sus proyectos, les agrega tareas y ve de un vistazo cuáles están pendientes y cuáles completas.',
    en: 'An app to organize projects and tasks, Trello style. Each person creates their own projects, adds tasks to them and sees at a glance which ones are pending and which are done.',
  },
  implementation: {
    es: 'El servidor está en PHP con arquitectura MVC y MySQL. Las tareas se cargan y se editan con JavaScript, que habla con una API interna usando Fetch, sin recargar la página: se filtran por estado y se editan con doble clic. Para la seguridad, el registro confirma la cuenta con un token enviado por email, las contraseñas se guardan hasheadas y las sesiones están protegidas. Los estilos están en SASS e incluyen modo oscuro.',
    en: 'The server is PHP with an MVC architecture and MySQL. Tasks are loaded and edited with JavaScript that talks to an internal API through Fetch, without reloading the page: they can be filtered by status and edited with a double click. For security, sign-up confirms the account with a token sent by email, passwords are stored hashed and sessions are protected. Styles are written in SASS and include a dark mode.',
  },
};
