import type { ProjectDetail } from '@/types/projects';

export const regalRealtyDetail: ProjectDetail = {
  overview: {
    es: 'Proyecto final de la materia Programación Estática de la UNCo. El desafío era armar un sitio completo sin frameworks ni servidor: una inmobiliaria ficticia con propiedades para comprar y vender, oficinas, preguntas frecuentes, contacto y una encuesta de calidad.',
    en: 'Final project of the Static Programming course at UNCo. The challenge was to build a complete site with no frameworks and no server: a fictional real estate agency with properties to buy and sell, offices, FAQs, a contact page and a quality survey.',
  },
  implementation: {
    es: 'Lo armé con HTML semántico, CSS propio y JavaScript sin librerías. El script filtra las propiedades por tipo, precio y ubicación, convierte los precios entre pesos y dólares, avisa con un modal cuando falta un filtro o no hay resultados, y guía la encuesta de calidad paso a paso. Las imágenes están en AVIF para que cada página pese poco.',
    en: 'I built it with semantic HTML, hand-written CSS and plain JavaScript. The script filters properties by type, price and location, converts prices between pesos and dollars, opens a modal when a filter is missing or nothing matches, and walks through the quality survey step by step. Images are in AVIF so every page stays light.',
  },
  deployment: {
    es: 'Es un sitio estático: se publica tal cual, sin proceso de build ni servidor. Hoy vive en un subdominio de mi dominio propio.',
    en: 'It is a static site: it is published as is, with no build step and no server. It now lives on a subdomain of my own domain.',
  },
};
