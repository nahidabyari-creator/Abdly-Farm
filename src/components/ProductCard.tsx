import { Product } from '../types';
import { Plus, MessageCircle, ShoppingCart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'shop';
  key?: string | number;
}

export default function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const isAr = i18n.language === 'ar';

  const formatPrice = (price?: string) => {
    if (!price) return '';
    const numericPart = price.replace(/[^\d.]/g, '');
    const formattedNum = isAr 
      ? numericPart.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)])
      : numericPart;
    
    return isAr ? `${formattedNum} ${t('common.kwd')}` : `${t('common.kwd')} ${formattedNum}`;
  };

  const badgeColors = {
    premium: 'bg-tertiary-fixed text-on-tertiary-fixed',
    harvested: 'bg-secondary-container text-on-secondary-container',
    fast: 'bg-tertiary-fixed text-on-tertiary-fixed',
    best: 'bg-tertiary-fixed text-on-tertiary-fixed',
  };

  const productName = t(`products.${product.id}.name`, product.name);
  const productDesc = t(`products.${product.id}.desc`, product.description);
  const productBadge = product.badgeType ? t(`badges.${product.badgeType}`, product.badge) : product.badge;

  if (variant === 'shop') {
    return (
      <div className="flex flex-col gap-4 group">
        <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low">
          <img 
            src={product.image} 
            alt={productName} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          {product.badge && (
            <span className={`absolute top-4 ltr:left-4 rtl:right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm ${badgeColors[product.badgeType || 'premium']}`}>
              {productBadge}
            </span>
          )}
        </div>
        <div className="space-y-1">
          <h4 className="font-headline text-xl font-bold text-primary">{productName}</h4>
          <p className="text-sm text-on-surface-variant">{productDesc}</p>
          <div className="flex items-center justify-between pt-4">
            <span className="text-lg font-bold text-primary">{formatPrice(product.price)}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => addToCart(product)}
                className="bg-surface-container-highest p-2 rounded-lg hover:bg-surface-container transition-colors" 
                title={t('common.addToCart')}
              >
                <ShoppingCart size={16} />
              </button>
              <a 
                href={`https://wa.me/965XXXXXXXX?text=${encodeURIComponent(isAr ? `أنا مهتم بـ ${productName}` : `I'm interested in ${productName}`)}`}
                target="_blank"
                rel="noreferrer"
                className="primary-gradient text-on-primary px-4 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity flex items-center gap-1"
              >
                <MessageCircle size={14} fill="currentColor" />
                {t('common.whatsapp')}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      <div className="relative aspect-[3/4] bg-surface-container-low rounded-xl mb-6 overflow-hidden">
        <img 
          src={product.image} 
          alt={productName} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.badge && (
          <span className={`absolute top-4 ltr:left-4 rtl:right-4 px-3 py-1 rounded text-xs font-bold uppercase tracking-tighter ${badgeColors[product.badgeType || 'premium']}`}>
            {productBadge}
          </span>
        )}
      </div>
      <h4 className="font-headline text-xl mb-1">{productName}</h4>
      <p className="text-on-surface-variant text-sm mb-4">{productDesc}</p>
      <div className="flex items-center justify-between">
        <span className="text-primary font-bold text-lg">{formatPrice(product.price)}</span>
        <button 
          onClick={() => addToCart(product)}
          className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary transition-colors hover:bg-primary-container hover:text-on-primary"
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
}
