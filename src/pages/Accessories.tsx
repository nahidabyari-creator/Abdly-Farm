import { useTranslation } from 'react-i18next';
import Sidebar from '../components/Sidebar';
import { ACCESSORY_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

export default function Accessories() {
  const { t } = useTranslation();

  return (
    <div className="max-w-screen-2xl mx-auto flex gap-8 px-8 py-12">
      <Sidebar activeCategory="accessories" />
      
      <section className="flex-1 pb-24">
        {/* Hero Editorial */}
        <div className="relative rounded-xl overflow-hidden mb-16 h-[400px]">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8z7LRMDrA22eEQ3bU0GqGVthM8QQnL06GsMzWaFcwcU9w-TgJczsClqruJ2peM3H2NWNlUlKQ4fFL6znY9kiPMnUXljnpv7p0vmw3WDvzMSx_ZPol_-r0dTuhjpsY5u5vrtaWmh8jZ0Lvq-qpO0pm4NMwolr1jO7Nk7hgVdLZ7-NjXmHwM2mJVBApdDhuVBreQBoRLJRVwRA7gQOh17wKBPW-lK6ay0w2WYD10BjkZODKVEEMf1DlC7CTH1Mn5E0L5lVfpV4Ff3c" 
            alt={t('accessories.title')} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent flex items-center p-12">
            <div className="max-w-lg">
              <h1 className="font-headline text-5xl font-bold text-white leading-tight mb-4">{t('accessories.title')}</h1>
              <p className="text-surface-container-high text-lg font-light leading-relaxed mb-8">{t('accessories.description')}</p>
              <button className="primary-gradient text-on-primary px-8 py-3 rounded-full font-bold inline-block hover:scale-105 transition-transform">
                {t('accessories.explore')}
              </button>
            </div>
          </div>
        </div>

        {/* Bento Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-7 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between overflow-hidden relative group">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-primary/60 mb-2 block">{t('curation.one')}</span>
              <h3 className="font-headline text-3xl font-bold text-primary mb-4">{t('accessories.plantCare')}</h3>
              <p className="text-on-surface-variant max-w-xs leading-relaxed">{t('accessories.plantCareDesc')}</p>
            </div>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtVhQmLEMTvGBTUzh1FrM7LONlMePUkJ6g-RmoYTkAcQqEPtTZiRCgcJcwG8TKWRsG5YE71R61vCHTbIbD_bwK36tXgPU-8YkxeoVZ4fB5cwb7zA9iPZpPAy6bt8TcVQE8iNkU-SB3645zvoHkk-9ZiTPm07w88edk3QQJSPVQ3FG7SUxgcCNXHJrBUuAmc43FDGThYL-27iCsMLXpkMWmLWdPTNYoSh9Mw3OLKEU-u94fQrNAa6mnx1BujKRyjNJH7-VjrImxros" 
              alt={t('accessories.plantCare')} 
              className="absolute ltr:-right-10 rtl:-left-10 -bottom-10 w-64 h-64 object-cover rounded-full group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-5 bg-surface-container-high rounded-xl p-8 flex flex-col justify-between group">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-primary/60 mb-2 block">{t('curation.two')}</span>
              <h3 className="font-headline text-3xl font-bold text-primary mb-4">{t('accessories.animalEssentials')}</h3>
              <p className="text-on-surface-variant leading-relaxed">{t('accessories.animalEssentialsDesc')}</p>
            </div>
            <div className="mt-8 flex justify-end">
              <span className="material-symbols-outlined text-6xl text-primary/20 group-hover:text-primary/40 transition-colors">pets</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="space-y-12">
          <div className="flex justify-between items-end">
            <h2 className="font-headline text-3xl font-bold text-primary">{t('accessories.allAccessories')}</h2>
            <div className="flex gap-4">
              <button className="px-4 py-2 text-sm font-bold text-primary border-b-2 border-primary">{t('accessories.all')}</button>
              <button className="px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">{t('accessories.pots')}</button>
              <button className="px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">{t('accessories.tools')}</button>
              <button className="px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">{t('accessories.feed')}</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {ACCESSORY_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} variant="shop" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
