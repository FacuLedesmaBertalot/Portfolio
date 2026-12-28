import type { Certificate } from '@/types/certificates';

const UDEMY = 'Udemy';

export const certificates: readonly Certificate[] = [
  {
    id: 'introduccion-ciberseguridad',
    title: {
      es: 'Introducción a Ciberseguridad. Protegiendo el Mundo Digital',
      en: 'Introduction to Cybersecurity: Protecting the Digital World',
    },
    issuer: 'Fundación YPF',
    date: '2026-11',
    file: {
      kind: 'image',
      src: '/certs/introduccion-ciberseguridad-fundacion-ypf.webp',
      width: 2000,
      height: 1414,
      thumb: '/certs/thumbs/introduccion-ciberseguridad-fundacion-ypf.webp',
      alt: {
        es: 'Certificado de la Fundación YPF por aprobar el curso Introducción a Ciberseguridad, con una duración de 3 horas, finalizado el 16 de noviembre de 2026',
        en: 'Fundación YPF certificate for passing the Introduction to Cybersecurity course, 3 hours long, completed on November 16, 2026',
      },
    },
    skills: [],
  },
  {
    id: 'nest-desarrollo-backend',
    title: {
      es: 'Nest: Desarrollo backend escalable con Node',
      en: 'Nest: Scalable Backend Development with Node',
    },
    issuer: UDEMY,
    date: '2026-09',
    credentialUrl: 'https://ude.my/UC-62829cf8-52a8-4ded-89b7-45605a8fb02e',
    file: {
      kind: 'image',
      src: '/certs/nest-desarrollo-backend-udemy.webp',
      width: 1600,
      height: 1190,
      thumb: '/certs/thumbs/nest-desarrollo-backend-udemy.webp',
      alt: {
        es: 'Certificado de Udemy por completar Nest: Desarrollo backend escalable con Node, de 24 horas, emitido el 21 de septiembre de 2026',
        en: 'Udemy certificate of completion for Nest: Scalable Backend Development with Node, 24 hours, issued on September 21, 2026',
      },
    },
    skills: ['nestjs', 'nodejs'],
  },
  {
    id: 'javascript-moderno',
    title: {
      es: 'JavaScript Moderno Guía Definitiva Construye +20 Proyectos',
      en: 'Modern JavaScript: The Definitive Guide, Build 20+ Projects',
    },
    issuer: UDEMY,
    date: '2026-04',
    credentialUrl: 'https://ude.my/UC-f675589f-b352-4745-b0e7-ae4dce687239',
    file: {
      kind: 'image',
      src: '/certs/javascript-moderno-udemy.webp',
      width: 1600,
      height: 1190,
      thumb: '/certs/thumbs/javascript-moderno-udemy.webp',
      alt: {
        es: 'Certificado de Udemy por completar JavaScript Moderno Guía Definitiva, de 52,5 horas, emitido el 13 de abril de 2026',
        en: 'Udemy certificate of completion for Modern JavaScript: The Definitive Guide, 52.5 hours, issued on April 13, 2026',
      },
    },
    skills: ['javascript'],
  },
  {
    id: 'introduccion-git-github',
    title: {
      es: 'Introducción a Git y GitHub',
      en: 'Introduction to Git and GitHub',
    },
    issuer: 'TodoCode',
    date: '2026-03',
    credentialUrl: 'https://todocodeacademy.com/certificate/git-y-github-6x5/',
    file: {
      kind: 'image',
      src: '/certs/introduccion-git-github-todocode.webp',
      width: 2112,
      height: 1632,
      thumb: '/certs/thumbs/introduccion-git-github-todocode.webp',
      alt: {
        es: 'Certificado de finalización de TodoCode por el curso Introducción a Git y GitHub, del 3 de marzo de 2026',
        en: 'TodoCode certificate of completion for the Introduction to Git and GitHub course, dated March 3, 2026',
      },
    },
    skills: ['git', 'github'],
  },
  {
    id: 'desarrollo-web-completo',
    title: {
      es: 'Desarrollo Web Completo con HTML5, CSS3, JS AJAX PHP y MySQL',
      en: 'Complete Web Development with HTML5, CSS3, JS AJAX, PHP and MySQL',
    },
    issuer: UDEMY,
    date: '2026-02',
    credentialUrl: 'https://ude.my/UC-e3d9a8c1-0a39-4650-a2c5-324aabcf9460',
    file: {
      kind: 'image',
      src: '/certs/desarrollo-web-completo-udemy.webp',
      width: 1600,
      height: 1190,
      thumb: '/certs/thumbs/desarrollo-web-completo-udemy.webp',
      alt: {
        es: 'Certificado de Udemy por completar Desarrollo Web Completo con HTML5, CSS3, JS, AJAX, PHP y MySQL, de 82,5 horas, emitido el 17 de febrero de 2026',
        en: 'Udemy certificate of completion for Complete Web Development with HTML5, CSS3, JS, AJAX, PHP and MySQL, 82.5 hours, issued on February 17, 2026',
      },
    },
    skills: ['html', 'css', 'javascript', 'php', 'mysql'],
  },
];
