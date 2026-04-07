import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-surface-container-low mt-20 border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-screen-2xl mx-auto">
        <div className="col-span-1">
          <div className="font-headline font-bold text-lg text-primary mb-6">{t('hero.title')}</div>
          <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
            {t('footer.rights')}
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary text-sm uppercase tracking-widest mb-2">{t('footer.explore')}</h4>
          <Link to="/plants" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('categories.indoor')}</Link>
          <Link to="/plants" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('categories.outdoor')}</Link>
          <Link to="/animals" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('categories.livestock')}</Link>
          <Link to="/accessories" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('nav.accessories')}</Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary text-sm uppercase tracking-widest mb-2">{t('footer.quickLinks')}</h4>
          <Link to="/about" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('footer.contactUs')}</Link>
          <Link to="/about" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('footer.deliveryDetails')}</Link>
          <Link to="/about" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('footer.privacyPolicy')}</Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-primary text-sm uppercase tracking-widest mb-2">{t('footer.socials')}</h4>
          <a href="https://instagram.com/_abdly_farm" target="_blank" rel="noreferrer" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('footer.socials')}: @_abdly_farm</a>
          <a href="https://instagram.com/kwt_rabbit_station" target="_blank" rel="noreferrer" className="text-on-surface-variant text-sm hover:text-primary transition-all">{t('footer.socials')}: @kwt_rabbit_station</a>
        </div>
      </div>
      <div className="px-12 py-8 border-t border-outline-variant/20 text-center">
        <p className="text-on-surface-variant text-xs">{t('footer.rights')}</p>
      </div>
    </footer>
  );
}
