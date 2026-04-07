import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CATEGORIES } from '../constants';
import { Camera } from 'lucide-react';

export default function Sidebar({ activeCategory }: { activeCategory?: string }) {
  const { t } = useTranslation();

  return (
    <aside className="hidden lg:flex flex-col gap-2 p-6 sticky top-24 h-fit bg-surface rounded-e-2xl w-64 border-e border-outline-variant/20">
      <div className="mb-6">
        <h2 className="text-primary font-headline font-bold text-xl">{t('sidebar.categories')}</h2>
        <p className="text-on-surface-variant text-sm">{t('sidebar.curated')}</p>
      </div>
      <div className="space-y-1">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={cat.path}
            className={`flex items-center w-full gap-3 px-4 py-3 transition-all rounded-lg group ${
              activeCategory === cat.id
                ? 'bg-surface-container-highest text-primary font-bold ps-5'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined">{cat.icon}</span>
            <span className="font-medium">{t(`categories.${cat.id}`)}</span>
          </Link>
        ))}
      </div>
      <div className="mt-12 pt-8 border-t border-outline-variant/20">
        <p className="text-xs font-bold uppercase tracking-widest text-outline">{t('sidebar.social')}</p>
        <a 
          href="https://instagram.com/_abdly_farm" 
          target="_blank" 
          rel="noreferrer"
          className="mt-4 flex items-center gap-2 text-primary hover:underline font-semibold"
        >
          <Camera size={16} />
          @_abdly_farm
        </a>
      </div>
    </aside>
  );
}
