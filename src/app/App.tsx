import { RouterProvider } from 'react-router';
import { router } from '@/app/routes';
import '@/styles/fonts.css';
import '@/styles/theme.css';
import '@/styles/antd-mobile-theme.css';

export default function App() {
  return <RouterProvider router={router} />;
}