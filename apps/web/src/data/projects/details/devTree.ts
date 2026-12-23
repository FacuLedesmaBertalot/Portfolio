import type { ProjectDetail } from '@/types/projects';

export const devTreeDetail: ProjectDetail = {
  overview: {
    es: 'Un clon de Linktree. Cada persona crea una cuenta, reúne en un solo lugar los enlaces a sus redes sociales y los comparte con una única URL pública, que lleva su nombre de usuario.',
    en: 'A Linktree clone. Each person creates an account, gathers the links to their social networks in one place and shares them through a single public URL that carries their username.',
  },
  implementation: {
    es: 'El front es React con TypeScript y Tailwind CSS, y usa React Query para sincronizar los datos con la API y guardarlos en caché. La API es Node.js y Express con TypeScript, guarda los usuarios en MongoDB, valida cada pedido con express-validator y autentica con JWT. El nombre de usuario se normaliza con slug y se puede consultar si está disponible, y el perfil público no expone el email ni la contraseña. Las fotos de perfil se suben a Cloudinary. En el panel se agregan, editan, ordenan y eliminan los enlaces.',
    en: 'The front end is React with TypeScript and Tailwind CSS, and uses React Query to sync data with the API and cache it. The API is Node.js and Express with TypeScript, stores users in MongoDB, validates every request with express-validator and authenticates with JWT. The username is normalized with a slug and can be checked for availability, and the public profile never exposes the email or the password. Profile photos are uploaded to Cloudinary. In the dashboard, links can be added, edited, reordered and deleted.',
  },
  deployment: {
    es: 'El front está publicado en Netlify, con una regla de redirección para que las rutas de la SPA funcionen al entrar directo. La API acepta pedidos solo desde el dominio del front, con CORS configurado.',
    en: 'The front end is published on Netlify, with a redirect rule so the SPA routes work when opened directly. The API only accepts requests from the front end domain, with CORS configured.',
  },
};
