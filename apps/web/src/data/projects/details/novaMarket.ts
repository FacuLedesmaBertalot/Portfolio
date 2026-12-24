import type { ProjectDetail } from '@/types/projects';

export const novaMarketDetail: ProjectDetail = {
  overview: {
    es: 'E-commerce para una PYME de tecnología que vendía solo por redes sociales y marketplaces de terceros, y dependía de ellos. El objetivo era un MVP con su propia tienda: que los clientes compren online y que el equipo administre productos y pedidos. Lo hicimos en equipo y yo me ocupé del frontend.',
    en: 'An online store for a small tech business that sold only through social networks and third-party marketplaces, and depended on them. The goal was an MVP of its own store, where customers buy online and the team manages products and orders. We built it as a team and I took care of the frontend.',
  },
  implementation: {
    es: 'El frontend es React con Vite y Tailwind CSS, pensado primero para mobile. Armé el catálogo con búsqueda, filtro por categoría y ordenamiento, el detalle de producto, el carrito, el checkout y el historial de pedidos, con cancelación. La sesión usa Context API con el JWT guardado en localStorage y un interceptor de Axios que lo envía en cada pedido, y las rutas privadas y de administración tienen guardias por rol. Separé la interfaz de la lógica con hooks personalizados y ordené los componentes con Atomic Design. Tiene tests con Vitest y Testing Library.',
    en: 'The frontend is React with Vite and Tailwind CSS, designed mobile first. I built the catalog with search, category filter and sorting, the product detail, the cart, the checkout and the order history, with cancellation. The session uses the Context API with the JWT kept in localStorage and an Axios interceptor that sends it with every request, and private and admin routes have role guards. I split the interface from the logic with custom hooks and organized the components with Atomic Design. It has tests with Vitest and Testing Library.',
  },
  deployment: {
    es: 'El frontend está en Vercel, la API en Render y la base de datos PostgreSQL en Supabase.',
    en: 'The frontend runs on Vercel, the API on Render and the PostgreSQL database on Supabase.',
  },
};
