import { MessageCircle, Truck, ExternalLink, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Sidebar from '../components/Sidebar';
import { ANIMAL_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

export default function Animals() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const formatPrice = (price?: string) => {
    if (!price) return '';
    const numericPart = price.replace(/[^\d.]/g, '');
    const formattedNum = isAr 
      ? numericPart.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[parseInt(d)])
      : numericPart;
    
    return isAr ? `${formattedNum} ${t('common.kwd')}` : `${t('common.kwd')} ${formattedNum}`;
  };

  return (
    <div className="max-w-screen-2xl mx-auto flex gap-8 px-8 py-12">
      <Sidebar activeCategory="rabbits" />
      
      <section className="flex-1">
        <header className="mb-12">
          <h1 className="font-headline text-5xl font-extrabold text-primary mb-4">{t('animals.title')}</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            {t('animals.description')}
          </p>
          
          <div className="mt-8 p-6 bg-tertiary-fixed rounded-xl flex items-center gap-6">
            <div className="bg-on-tertiary-fixed text-tertiary-fixed p-3 rounded-full">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-on-tertiary-fixed">{t('animals.deliveryTitle')}</h4>
              <p className="text-sm text-on-tertiary-fixed-variant">{t('animals.deliveryDesc')}</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ANIMAL_PRODUCTS.map((animal) => {
            const animalName = t(`products.${animal.id}.name`, animal.name);
            const animalDesc = t(`products.${animal.id}.desc`, animal.description);
            const animalBadge = animal.badgeType ? t(`badges.${animal.badgeType}`, animal.badge) : animal.badge;
            
            // Map animal IDs to category IDs for translation
            const categoryId = 
              animal.id === 'lop' || animal.id === 'dwarf' ? 'rabbits' : 
              animal.id === 'sheep' || animal.id === 'goat' || animal.id === 'duck' ? 'livestock' : 
              'indoor';
            const animalCategory = t(`categories.${categoryId}`, animal.category);
            
            return (
              <div key={animal.id} className="group bg-surface-container-low rounded-xl overflow-hidden flex flex-col">
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={animal.image} 
                    alt={animalName} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {animalBadge && (
                    <span className="absolute top-4 ltr:left-4 rtl:right-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-sm text-xs font-bold">
                      {animalBadge}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-headline text-2xl font-bold text-primary mb-1">{animalName}</h3>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">
                    {animalCategory}
                  </p>
                  <p className="text-sm text-on-surface-variant mb-6 line-clamp-3">{animalDesc}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">{formatPrice(animal.price)}</span>
                    <button className="primary-gradient text-on-primary px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 duration-200 shadow-lg shadow-primary/10">
                      <MessageCircle size={16} fill="currentColor" />
                      <span className="text-sm font-bold">{t('animals.inquire')}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Custom Request Card */}
          <div className="bg-surface-container-highest rounded-xl p-8 flex flex-col justify-center items-center text-center border-2 border-dashed border-outline-variant">
            <ShieldCheck size={40} className="text-primary mb-4" />
            <h3 className="font-headline text-xl font-bold text-primary mb-2">{t('animals.customRequestTitle')}</h3>
            <p className="text-sm text-on-surface-variant mb-6">{t('animals.customRequestDesc')}</p>
            <a 
              href="https://instagram.com/_abdly_farm" 
              target="_blank" 
              rel="noreferrer"
              className="text-sm font-bold text-primary underline flex items-center gap-1"
            >
              {t('animals.follow')} @abdly_farm
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
