import type { ProjectDetail } from '@/types/projects';

export const devWebCampDetail: ProjectDetail = {
  overview: {
    es: 'Plataforma para organizar una conferencia. Las personas se registran, eligen un paquete presencial o virtual, pagan y arman su itinerario con workshops y conferencias. Quien organiza gestiona ponentes, eventos y regalos, y ve los ingresos desde un panel privado.',
    en: 'A platform for running a conference. Attendees sign up, choose an in-person or virtual pass, pay and build their schedule from workshops and talks. The organizers manage speakers, events and gifts, and follow revenue from a private dashboard.',
  },
  implementation: {
    es: 'El backend está en PHP 8 con arquitectura MVC: un Router, modelos Active Record sobre MySQL con consultas preparadas y un controlador por cada parte del sistema. La interfaz usa SCSS con BEM y JavaScript con Fetch para lo asíncrono, como validar los cupos de cada workshop. Las contraseñas se guardan hasheadas, la recuperación de acceso usa un token enviado por email con PHPMailer, y el panel está protegido con sesiones y paginación desde el servidor. Gulp compila los estilos y optimiza las imágenes.',
    en: 'The backend is PHP 8 with an MVC architecture: a Router, Active Record models on top of MySQL with prepared statements, and one controller per part of the system. The interface uses SCSS with BEM and JavaScript with Fetch for the asynchronous parts, such as checking the seats left in each workshop. Passwords are stored hashed, access recovery uses a token sent by email with PHPMailer, and the dashboard is protected with sessions and server-side pagination. Gulp compiles the styles and optimizes the images.',
  },
  deployment: {
    es: 'Lo desarrollé en local con un Virtual Host de XAMPP, que evita problemas con las rutas relativas y se parece más a producción. Hoy está publicado en un subdominio de mi dominio propio.',
    en: 'I developed it locally with an XAMPP Virtual Host, which avoids relative path issues and is closer to production. It is now published on a subdomain of my own domain.',
  },
};
