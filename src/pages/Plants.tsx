import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Sidebar from '../components/Sidebar';
import { PLANT_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

export default function Plants() {
  const { t } = useTranslation();

  return (
    <div className="max-w-screen-2xl mx-auto flex gap-8 px-8 py-12">
      <Sidebar activeCategory="indoor" />
      
      <section className="flex-1">
        <div className="mb-12">
          <h1 className="font-headline text-5xl text-primary mb-4 tracking-tight">{t('plants.title')}</h1>
          <p className="text-on-surface-variant max-w-2xl text-lg leading-relaxed">
            {t('plants.description')}
          </p>
        </div>

        {/* Majestic Palms Section */}
        <div className="mb-20">
          <div className="flex items-end justify-between mb-8">
            <h2 className="font-headline text-3xl text-primary">{t('plants.majesticPalms')}</h2>
            <span className="text-sm font-medium text-outline uppercase tracking-widest">{t('plants.majesticPalmsSubtitle')}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative group overflow-hidden rounded-xl bg-surface-container-low">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDIgSb5VhgCTWtIl_tTqhx7H24CPeoq6mTBsUycwqmjSfJPiKnuiJgfmUl6NruJ9UHRHhOCBQK5IogO3auiTSa1IKJ-jHcRO9y5x5seoHX7B68pg4EQmgVjXg9zLfeV20k_k9b78sbz5ok2Dk9hAiCuj5liwXS1QlzxYA5n21lfXjriL7GnxgcIRf3q0zxT2FZtxnfjytZ-mQgcw9VUglrad91agEZDJ3fK8CGVd4umaq7V9foxEcMT-X7BKMlZb_AqT7HDcZ5dq4" 
                alt={t('plants.largeLandscapePalm')} 
                className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 text-on-primary">
                <span className="bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-sm text-xs font-bold mb-3 inline-block">{t('plants.premiumSpecimen')}</span>
                <h3 className="text-3xl font-headline mb-2">{t('plants.largeLandscapePalm')}</h3>
                <p className="text-surface-container mb-6 max-w-md opacity-90">{t('plants.largeLandscapePalmDesc')}</p>
                <button className="primary-gradient text-on-primary px-8 py-3 rounded-full flex items-center gap-2 font-bold hover:scale-105 transition-transform shadow-lg">
                  <MessageCircle size={18} fill="currentColor" />
                  {t('plants.inquireWhatsApp')}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex-1 bg-surface-container-low rounded-xl p-6 flex flex-col justify-between group">
                <div>
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9pEFff7LoiHoeSP4COi5lu9jspqO9TeFeGct9-9g7rlPn4MSQoyTUN6_qj0HiQJEsrEAAwyzpxJO7QcfHcbUX0kaMSS57u3ppt6ySZjBW8qTpU3kumxxjVyATUbEzWjgrLBwme7FB1la6akbKO5JArVIWpQFCB2UNGm7VeRtB-Yv3bdnzQAY5Ojb_snvMZzt9-833q0VyutE0teC4vJngbDh4Wb7pBAz_Aj6lISAAYFCqX1lm8fYYG6-K6-G9iJ7q9Ez5JNkW6qg" 
                    alt={t('plants.mediumPalm')} 
                    className="w-full h-40 object-cover rounded-lg mb-4"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-headline text-xl text-primary">{t('plants.mediumPalm')}</h4>
                  <p className="text-sm text-on-surface-variant mt-2">{t('plants.mediumPalmDesc')}</p>
                </div>
                <button className="mt-4 w-full bg-surface-container-highest text-primary py-2 rounded-lg font-bold hover:bg-primary hover:text-on-primary transition-colors">{t('plants.inquireNow')}</button>
              </div>
              <div className="flex-1 bg-surface-container-low rounded-xl p-6 flex flex-col justify-between group">
                <div>
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMAx1c3UNhY-pHRRP10AT5KgrWIj5GR_mojKC3qPeg97QdmPvBr8n7L8zswKcgrfg1n1FCXqH82MeuWx0jLTJifqbyXC71wrYE8C4CRTAY8HZushmlm-Q8bP-qMO8R92TPL2H_xQU-OT8qHSUGOQ1EL-9DrcnJ8hV_q3bTXgS6qjcY7z6fMky5qXLfIqjES-ztKX9kJb_dhEo1qHaTxrMyR_Ldx2GLwuFe8evoA2hDM_rQUqKTKvsh832YfNY8B9Y3tkuVUESOQBo" 
                    alt={t('plants.smallPalm')} 
                    className="w-full h-40 object-cover rounded-lg mb-4"
                    referrerPolicy="no-referrer"
                  />
                  <h4 className="font-headline text-xl text-primary">{t('plants.smallPalm')}</h4>
                  <p className="text-sm text-on-surface-variant mt-2">{t('plants.smallPalmDesc')}</p>
                </div>
                <button className="mt-4 w-full bg-surface-container-highest text-primary py-2 rounded-lg font-bold hover:bg-primary hover:text-on-primary transition-colors">{t('plants.inquireNow')}</button>
              </div>
            </div>
          </div>
        </div>

        {/* Orchard Section */}
        <div className="mb-20">
          <h2 className="font-headline text-3xl text-primary mb-12">{t('plants.orchardTitle')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {PLANT_PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
