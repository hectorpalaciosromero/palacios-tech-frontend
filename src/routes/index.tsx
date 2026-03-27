import { lazy, Suspense } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/layout';

const HomePage = lazy(() => import('@/pages/HomePage'));
const ShopPage = lazy(() => import('@/pages/ShopPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));
const CartPage = lazy(() => import('@/pages/CartPage'));
const WishlistPage = lazy(() => import('@/pages/WishlistPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/RegisterPage'));
const CheckoutSuccessPage = lazy(() => import('@/pages/CheckoutSuccessPage'));
const AccountPage = lazy(() => import('@/pages/AccountPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function LazyPage({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
            <p className="text-sm text-slate-400 font-medium">Cargando...</p>
          </div>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <LazyPage><HomePage /></LazyPage>,
      },
      {
        path: '/shop',
        element: <LazyPage><ShopPage /></LazyPage>,
      },
      {
        path: '/product/:slug',
        element: <LazyPage><ProductDetailPage /></LazyPage>,
      },
      {
        path: '/cart',
        element: <LazyPage><CartPage /></LazyPage>,
      },
      {
        path: '/wishlist',
        element: <LazyPage><WishlistPage /></LazyPage>,
      },
      {
        path: '/login',
        element: <LazyPage><LoginPage /></LazyPage>,
      },
      {
        path: '/register',
        element: <LazyPage><RegisterPage /></LazyPage>,
      },
      {
        path: '/checkout/success',
        element: <LazyPage><CheckoutSuccessPage /></LazyPage>,
      },
      {
        path: '/account',
        element: <LazyPage><AccountPage /></LazyPage>,
      },
      {
        path: '*',
        element: <LazyPage><NotFoundPage /></LazyPage>,
      },
    ],
  },
]);
