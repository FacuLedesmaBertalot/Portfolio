import { createBrowserRouter } from 'react-router';
import { HomePage } from '@/pages/home/HomePage';
import { NotFoundPage } from '@/pages/notFound/NotFoundPage';
import { ProjectPage } from '@/pages/project/ProjectPage';
import { LanguageRedirect } from '@/routes/LanguageRedirect';
import { LanguageRoute } from '@/routes/LanguageRoute';

export const router = createBrowserRouter([
  { path: '/', element: <LanguageRedirect /> },
  {
    path: '/:lang',
    element: <LanguageRoute />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'projects/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
