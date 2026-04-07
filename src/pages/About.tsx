import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="font-headline text-5xl text-primary mb-8">{t('about.title')}</h1>
          <p className="text-lg text-on-surface-variant leading-relaxed mb-6">
            {t('about.desc1')}
          </p>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            {t('about.desc2')}
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden h-[500px] shadow-xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC58yfnxJ-Po0M4lSNRpFnagZWPqBq-hj_3UKLEXlDGmtQFru-rJ6mSEnX6SrYGT6CtrpLQVPAgQreBCbr1qtyfDWCOCTNCWHOH53MhsU3u90L1Vv7s6RF4hG_AM_Qt9igHVBOXwes6iOH8AF-l7Dl9kjIuvvf1TIyL9sllnywTDXJHIvlwSGqtLIq55UjJT7Qpu6_1WLIYRlqVkuOy7AJdSPmYa3THhglC4XMsMu58imo0IvSCsPGYrfQElI55YDINk6hPZwpEyxQ" 
            alt="Farm Heritage" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          { title: t('about.sustainability'), desc: t('about.sustainabilityDesc'), icon: 'eco' },
          { title: t('about.quality'), desc: t('about.qualityDesc'), icon: 'verified' },
          { title: t('about.community'), desc: t('about.communityDesc'), icon: 'groups' },
        ].map((value) => (
          <div key={value.title} className="p-8 bg-surface-container rounded-2xl border border-outline-variant/20">
            <span className="material-symbols-outlined text-4xl text-primary mb-4">{value.icon}</span>
            <h3 className="font-headline text-xl font-bold text-primary mb-2">{value.title}</h3>
            <p className="text-on-surface-variant text-sm leading-relaxed">{value.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface-container-low rounded-3xl p-12 md:p-20">
        <h2 className="font-headline text-4xl text-primary text-center mb-16">{t('about.getInTouch')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6">
              <MapPin size={32} />
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">{t('about.location')}</h3>
            <p className="text-on-surface-variant">{t('about.locationDesc')}</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6">
              <Phone size={32} />
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">{t('about.phone')}</h3>
            <p className="text-on-surface-variant">+965 9XXX XXXX</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mb-6">
              <Mail size={32} />
            </div>
            <h3 className="font-headline text-xl font-bold mb-2">{t('about.email')}</h3>
            <p className="text-on-surface-variant">hello@abdlyfarm.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
