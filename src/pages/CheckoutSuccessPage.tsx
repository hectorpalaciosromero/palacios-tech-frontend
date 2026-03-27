import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShoppingBag, Home } from 'lucide-react';
import { Button } from '@/components/ui';

export default function CheckoutSuccessPage() {
  const location = useLocation();
  const stateOrderId = location.state?.orderId;
  const fallbackOrderId = `PT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const finalOrderId = stateOrderId || fallbackOrderId;

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', damping: 15 }}
          className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 size={40} className="text-emerald-500" />
        </motion.div>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
          ¡Pedido confirmado!
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-2">
          Tu orden ha sido procesada exitosamente.
        </p>
        <p className="text-sm text-slate-400 dark:text-slate-500 mb-8">
          Orden #{finalOrderId} · Recibirás un email con los detalles.
        </p>

        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 mb-8">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="text-left">
              <p className="text-slate-400 mb-1">Tiempo estimado</p>
              <p className="font-semibold text-slate-900 dark:text-white">24-48 horas</p>
            </div>
            <div className="text-left">
              <p className="text-slate-400 mb-1">Método de pago</p>
              <p className="font-semibold text-slate-900 dark:text-white">Tarjeta ****1234</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/account">
            <Button size="lg">
              <ShoppingBag size={18} />
              Ver tu pedido
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" size="lg">
              <Home size={18} />
              Ir al inicio
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
