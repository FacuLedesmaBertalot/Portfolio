import { devTreeDetail } from '@/data/projects/details/devTree';
import { devWebCampDetail } from '@/data/projects/details/devWebCamp';
import { loanCalculatorDetail } from '@/data/projects/details/loanCalculator';
import { novaMarketDetail } from '@/data/projects/details/novaMarket';
import { regalRealtyDetail } from '@/data/projects/details/regalRealty';
import { smgDetail } from '@/data/projects/details/smg';
import { upTaskDetail } from '@/data/projects/details/upTask';
import { veterinaryPatientsDetail } from '@/data/projects/details/veterinaryPatients';
import { vitaeSaludDetail } from '@/data/projects/details/vitaeSalud';
import type { Project } from '@/types/projects';

const JAVASCRIPT = 'JavaScript';
const TYPESCRIPT = 'TypeScript';
const TAILWIND = 'Tailwind CSS';

export const projects: readonly Project[] = [
  {
    id: 'regal-realty',
    slug: 'regal-realty',
    title: {
      es: 'Regal Realty - Plataforma Inmobiliaria',
      en: 'Regal Realty - Real Estate Platform',
    },
    description: {
      es: 'Aplicación web estática para una inmobiliaria ficticia, enfocada en la presentación de propiedades, la manipulación del DOM y la interactividad del usuario.',
      en: 'Static web application for a fictional real estate agency, focused on property listings, DOM manipulation and user interactivity.',
    },
    image: {
      src: '/screenshots/regal-realty.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada de Regal Realty con el menú y el lema “Mucho más que mudarte”',
        en: 'Regal Realty home page with its menu and the headline “Mucho más que mudarte”',
      },
    },
    stack: ['HTML', 'CSS', JAVASCRIPT],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/directorioPaginaProgramacionEstatica',
    demoUrl: 'https://regalrealty.devledesmabertalot.com/',
    featured: false,
    category: 'frontend',
    date: '2025-08',
    ...regalRealtyDetail,
  },
  {
    id: 'devwebcamp',
    slug: 'devwebcamp',
    title: {
      es: 'DevWebCamp - Plataforma de Conferencias',
      en: 'DevWebCamp - Conference Platform',
    },
    description: {
      es: 'Plataforma full-stack para la gestión de conferencias y eventos, construida con un framework MVC propio en PHP y MySQL.',
      en: 'Full-stack platform for managing conferences and events, built on a custom MVC framework in PHP and MySQL.',
    },
    image: {
      src: '/screenshots/devwebcamp.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada de DevWebCamp con la fecha del evento y el botón para comprar el pase',
        en: 'DevWebCamp home page with the event date and the button to buy a pass',
      },
    },
    stack: ['PHP', 'MySQL', JAVASCRIPT, 'SCSS', 'MVC', 'PayPal'],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/DevWebCamp',
    demoUrl: 'https://devwebcamp.devledesmabertalot.com/',
    featured: false,
    category: 'fullstack',
    date: '2026-02',
    ...devWebCampDetail,
  },
  {
    id: 'cotizador-prestamos',
    slug: 'cotizador-prestamos',
    title: { es: 'Cotizador de Préstamos', en: 'Loan Calculator' },
    description: {
      es: 'Aplicación web moderna desarrollada con React y Vite para calcular cuotas de préstamos en tiempo real con una interfaz intuitiva.',
      en: 'Modern web application built with React and Vite that calculates loan payments in real time through an intuitive interface.',
    },
    image: {
      src: '/screenshots/cotizador-prestamos.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Cotizador de préstamos con el monto, el plazo y el resumen de pagos',
        en: 'Loan calculator showing the amount, the term and the payment summary',
      },
    },
    stack: ['React', 'Vite', TAILWIND, JAVASCRIPT],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/CotizadorPrestamos',
    demoUrl: 'https://fnlbcotizadorprestamos.netlify.app/',
    featured: false,
    category: 'frontend',
    date: '2026-03',
    ...loanCalculatorDetail,
  },
  {
    id: 'uptask',
    slug: 'uptask',
    title: { es: 'UpTask - Administrador de Proyectos', en: 'UpTask - Project Manager' },
    description: {
      es: 'Plataforma avanzada de gestión de tareas y proyectos con arquitectura MVC y despliegue automatizado.',
      en: 'Advanced task and project management platform with an MVC architecture and automated deployment.',
    },
    image: {
      src: '/screenshots/uptask.webp',
      width: 1280,
      height: 720,
      alt: { es: 'Pantalla de inicio de sesión de UpTask', en: 'UpTask sign-in screen' },
    },
    stack: ['PHP', 'MySQL', 'SCSS', JAVASCRIPT, 'MVC'],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/UpTask_MVC',
    demoUrl: 'https://uptask.devledesmabertalot.com/',
    featured: false,
    category: 'fullstack',
    date: '2026-03',
    ...upTaskDetail,
  },
  {
    id: 'pacientes-veterinaria',
    slug: 'pacientes-veterinaria',
    title: {
      es: 'Administrador de Pacientes de Veterinaria',
      en: 'Veterinary Patient Manager',
    },
    description: {
      es: 'Aplicación web para gestionar de forma ágil el registro y seguimiento de pacientes veterinarios y sus dueños.',
      en: 'Web application for quickly registering and tracking veterinary patients and their owners.',
    },
    image: {
      src: '/screenshots/pacientes-veterinaria.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Pantalla de inicio de sesión del administrador de pacientes de veterinaria',
        en: 'Sign-in screen of the veterinary patient manager',
      },
    },
    stack: ['Node.js', 'Express', 'React', 'Vite', TAILWIND, 'MongoDB', 'REST API', 'JWT'],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/PacientesVeterinaria',
    demoUrl: 'https://pacientesveterinaria.devledesmabertalot.com/',
    featured: false,
    category: 'fullstack',
    date: '2026-04',
    ...veterinaryPatientsDetail,
  },
  {
    id: 'vitae-salud',
    slug: 'vitae-salud',
    title: { es: 'Vitae Salud', en: 'Vitae Salud' },
    description: {
      es: 'Sistema integral MERN full-stack para la gestión de consultorios médicos, con autenticación segura y base de datos en la nube.',
      en: 'Complete MERN full-stack system for managing medical practices, with secure authentication and a cloud database.',
    },
    image: {
      src: '/screenshots/vitae-salud.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada de Vitae Salud con los botones para agendar un turno y ver especialistas',
        en: 'Vitae Salud home page with buttons to book an appointment and see the specialists',
      },
    },
    stack: ['Node.js', 'Express', 'MongoDB', 'React', 'Vite', TAILWIND, 'REST API', 'JWT'],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/Consultorio',
    demoUrl: 'https://vitaesalud.devledesmabertalot.com/',
    featured: true,
    category: 'fullstack',
    date: '2026-05',
    ...vitaeSaludDetail,
  },
  {
    id: 'devtree',
    slug: 'devtree',
    title: { es: 'DevTree', en: 'DevTree' },
    description: {
      es: 'Clon full-stack de Linktree para centralizar, gestionar y compartir enlaces de redes sociales en una única página de perfil pública.',
      en: 'Full-stack Linktree clone to gather, manage and share social media links on a single public profile page.',
    },
    image: {
      src: '/screenshots/devtree.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada de DevTree para reunir todas las redes sociales en un enlace',
        en: 'DevTree home page for gathering all social profiles in one link',
      },
    },
    stack: [
      'React',
      TYPESCRIPT,
      'Node.js',
      'Express',
      'MongoDB',
      TAILWIND,
      'React Query',
      'Cloudinary',
      'REST API',
      'JWT',
    ],
    repoUrl: 'https://github.com/FacuLedesmaBertalot/DevTree',
    demoUrl: 'https://fanelebe-devtree.netlify.app/',
    featured: false,
    category: 'fullstack',
    date: '2026-07',
    ...devTreeDetail,
  },
  {
    id: 'smg',
    slug: 'smg',
    title: {
      es: 'SMG - Sistema de Gestión de Maquinarias',
      en: 'SMG - Machinery Management System',
    },
    description: {
      es: 'Trabajo final en equipo, donde hice el backend: una API REST para equipos, alquileres, mantenimiento, checklists con QR y análisis de CV por IA.',
      en: 'University final team project, where I built the backend: a REST API for equipment, rentals, maintenance, QR checklists and AI-powered résumé analysis.',
    },
    image: {
      src: '/screenshots/smg.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada del sistema de gestión de maquinarias, con venta y alquiler de maquinaria vial',
        en: 'Home page of the machinery management system, offering road machinery sales and rental',
      },
    },
    stack: [
      'NestJS',
      TYPESCRIPT,
      'Prisma',
      'PostgreSQL',
      'JWT',
      'Cloudinary',
      'Node.js',
      'REST API',
      'RBAC',
    ],
    repoUrl: 'https://github.com/team-GitPushAndPray/smg_backend',
    demoUrl: 'https://smg-frontend-two.vercel.app',
    featured: true,
    category: 'backend',
    date: '2026-12',
    ...smgDetail,
  },
  {
    id: 'novamarket',
    slug: 'novamarket',
    title: { es: 'NovaMarket - E-commerce', en: 'NovaMarket - E-commerce' },
    description: {
      es: 'Proyecto en equipo, donde desarrollé el frontend de una tienda online de tecnología: catálogo, carrito, checkout y panel de administración.',
      en: 'Team project, where I built the frontend of an online tech store: catalog, cart, checkout and admin panel.',
    },
    image: {
      src: '/screenshots/novamarket.webp',
      width: 1280,
      height: 720,
      alt: {
        es: 'Portada de la tienda NovaMarket con un producto destacado',
        en: 'NovaMarket store home page with a featured product',
      },
    },
    stack: ['React', 'Vite', TAILWIND, 'React Router', 'Axios', JAVASCRIPT, 'JWT'],
    repoUrl: 'https://github.com/Talently-Lab/s2620-NovaMarket',
    demoUrl: 'https://s2620-nova-market.vercel.app',
    featured: true,
    category: 'frontend',
    date: '2026-12',
    ...novaMarketDetail,
  },
];
