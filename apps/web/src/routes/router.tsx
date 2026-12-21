import { createBrowserRouter } from 'react-router';
import App from '@/App';
import { HomePage } from '@/pages/home/HomePage';
import { NotFoundPage } from '@/pages/notFound/NotFoundPage';
import { ProjectPage } from '@/pages/project/ProjectPage';

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/projects/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
