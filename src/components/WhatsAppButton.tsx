import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function WhatsAppButton() {
  const { t } = useTranslation();

  return (
    <div className="fixed bottom-8 right-8 z-[100] group">
      <div className="absolute inset-0 bg-surface/80 blur-2xl rounded-full scale-150 transition-opacity opacity-0 group-hover:opacity-100"></div>
      <a 
        href="https://wa.me/965XXXXXXXX" 
        target="_blank" 
        rel="noreferrer"
        className="relative primary-gradient text-on-primary px-6 py-4 rounded-full font-bold flex items-center gap-3 shadow-2xl transition-all hover:scale-105 active:scale-95 animate-pulse-subtle"
      >
        <MessageCircle size={24} fill="currentColor" />
        <span className="hidden sm:inline">{t('common.whatsapp')}</span>
      </a>
    </div>
  );
}
