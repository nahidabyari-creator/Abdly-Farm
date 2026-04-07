import { X, Trash2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t, i18n } = useTranslation();
  const { cart, removeFromCart, clearCart } = useCart();
  const isAr = i18n.language === 'ar';

  const formatPrice = (price?: string) => {
    if (!price) return '';
    const numericPart = price.replace(/[^\d.]/g, '');
    const formattedNum = isAr 
      ? numericPart.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)])
      : numericPart;
    
    return isAr ? `${formattedNum} ${t('common.kwd')}` : `${t('common.kwd')} ${formattedNum}`;
  };

  const formatNumber = (num: number) => {
    return isAr ? num.toString().replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)]) : num.toString();
  };

  const totalPrice = cart.reduce((acc, item) => {
    const price = parseFloat(item.price?.replace(/[^\d.]/g, '') || '0');
    return acc + (price * item.quantity);
  }, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: isAr ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`fixed top-0 ${isAr ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-surface z-[101] shadow-2xl flex flex-col`}
          >
            <div className="p-6 border-b border-outline-variant/20 flex items-center justify-between">
              <div className="flex items-center gap-3 text-primary">
                <ShoppingBag size={24} />
                <h2 className="font-headline text-2xl font-bold">{t('cart.title')}</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center text-outline mb-4">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-on-surface-variant">{t('cart.empty')}</p>
                  <button 
                    onClick={onClose}
                    className="mt-6 text-primary font-bold hover:underline"
                  >
                    {t('nav.home')}
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container-low shrink-0">
                      <img src={item.image} alt={t(`products.${item.id}.name`, item.name)} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-primary">{t(`products.${item.id}.name`, item.name)}</h4>
                      <p className="text-xs text-on-surface-variant mb-2">
                        {formatPrice(item.price)} <span className="mx-1">×</span> {formatNumber(item.quantity)}
                      </p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-tertiary text-xs font-bold flex items-center gap-1 hover:underline"
                      >
                        <Trash2 size={12} />
                        {t('cart.remove')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-outline-variant/20 bg-surface-container-low">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-on-surface-variant">{t('cart.total')}</span>
                  <span className="text-xl font-bold text-primary">{formatPrice(totalPrice.toFixed(3))}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={clearCart}
                    className="py-3 px-4 rounded-full border border-outline text-on-surface font-bold hover:bg-surface-container transition-colors"
                  >
                    {t('cart.clear')}
                  </button>
                  <button className="primary-gradient text-on-primary py-3 px-4 rounded-full font-bold shadow-lg shadow-primary/10 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    {t('cart.checkout')}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
