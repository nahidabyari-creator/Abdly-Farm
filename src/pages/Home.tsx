import { ArrowRight, Truck, ShieldCheck, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProductCard from '../components/ProductCard';
import { FEATURED_PRODUCTS } from '../constants';
import { motion } from 'motion/react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC58yfnxJ-Po0M4lSNRpFnagZWPqBq-hj_3UKLEXlDGmtQFru-rJ6mSEnX6SrYGT6CtrpLQVPAgQreBCbr1qtyfDWCOCTNCWHOH53MhsU3u90L1Vv7s6RF4hG_AM_Qt9igHVBOXwes6iOH8AF-l7Dl9kjIuvvf1TIyL9sllnywTDXJHIvlwSGqtLIq55UjJT7Qpu6_1WLIYRlqVkuOy7AJdSPmYa3THhglC4XMsMu58imo0IvSCsPGYrfQElI55YDINk6hPZwpEyxQ" 
            alt={t('hero.title')} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/80 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-screen-2xl mx-auto px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="font-headline text-5xl md:text-8xl text-primary leading-[1.1] mb-6">
              {t('hero.subtitle')}
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
              {t('hero.description')}
            </p>
            <Link 
              to="/plants"
              className="primary-gradient text-on-primary px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary/10"
            >
              {t('hero.cta')}
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Quick Access Bento Grid */}
      <section className="max-w-screen-2xl mx-auto px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link to="/plants" className="md:col-span-2 group relative overflow-hidden rounded-xl h-[400px] bg-surface-container-highest">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCwmb5gqfscEHcApBW4yninEtPdKn_V5z3L-FymBKyEnULTasuKjv1T3UbNKLuPwpIFQVWGwpWPUvNAez7JKMEAz-4SdXBxJ3SOtwiKRWanBLGGxUj2DS2uydUNGx7hx-oFUoGiKVl9XHikO_GgGW6ADVxciv0Ues9ezVGCI3pETJ-2yVNMkFho7lX6AUVgj7efjBonPq_AQglhLnRRW42LgJBfiBYUa3shlrhrOrGWmdRpKaIIUOY59L4IypmMPYWTbpDU-Zi-Xg" 
              alt={t('home.palms')} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h3 className="font-headline text-3xl text-white mb-2">{t('home.palms')}</h3>
              <p className="text-white/80">{t('home.palmsDesc')}</p>
            </div>
          </Link>
          
          <Link to="/plants" className="md:col-span-1 group relative overflow-hidden rounded-xl h-[400px] bg-surface-container-highest">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuClGzpeYwpQGYjVA2WgpJ7YMncc9wuQ_0LS_Vrm_VSyjzWSwXtOwKilimGWqeOzhKuadGU44FDtJhmFVqGWbPbIBM4rhQfC_Tdk5JoVt6gAQcbw6wl05T2rWO1dbhE14QoWwbytnHfL31nIbfjKR02P8Kp6NTcesHpTiXRP9-Ay3GLm6wcMgkRL4NGwYwjcUqLdc9ziiHcI4rMGLUApyJ3hfI_axvmUQWnfkRklK1IhUZAOP9doYJ5FINadUFiYzq0gGVGcMLDJcMc" 
              alt={t('home.fruitPlants')} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h3 className="font-headline text-2xl text-white mb-2">{t('home.fruitPlants')}</h3>
              <p className="text-white/80">{t('home.fruitPlantsDesc')}</p>
            </div>
          </Link>

          <div className="md:col-span-1 flex flex-col gap-6">
            <Link to="/animals" className="group relative overflow-hidden rounded-xl flex-1 bg-surface-container-highest min-h-[190px]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6IwSHUJ9q8TOZh8TeNsAu9aq4i2rnj4a6qNfrbTlvqjQzLlJOewFGS-rlcWd4E84Bs1yMqMk_Rg2knEfrNjigW6HHUbrcXqomYhMKJ3QqIY7Yn9wOvos0ANH24862TIRDU4ta97tKSIWzAPuaB8qsNxylRnroaMVYfCj-0BBLG36x5AWgXfXxYVvXSVJwwKJZdSVlELs2WtxJp7XQwyjsX_BxofahaVExN1jWpN_mwu2PsMMNu65iBzpe_2z07otyySKM7lGOvU4" 
                alt={t('home.rabbits')} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="font-headline text-xl text-white">{t('home.rabbits')}</h3>
              </div>
            </Link>
            <Link to="/accessories" className="group relative overflow-hidden rounded-xl flex-1 bg-surface-container-highest min-h-[190px]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcvV9egjNybqi6lREMEX-_L9RYbHBK6DxX0LnfDzgRZaaGbPAj6kyX3fpfy9uf6bhpnI0s8H_2a6CundCNkde-FxQNZcp0TxsUEhftfXOkDOTd-_RvHP9yqWOfk-A4PIR37Ql0YJh3maOiSnUnoWByYVFyz0cPqoAD3u9h39z4kKmySwjlfgEIpzqsy-mNgGG62Idc_Mojql-7SbLRmuc8ZeJw8W9hCMQsj_D_pKlsdQg0RJcUw5klHvi5QLiA6zNvg_skEbRJZLI" 
                alt={t('home.accessories')} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="font-headline text-xl text-white">{t('home.accessories')}</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Delivery Highlight */}
      <section className="bg-surface-container-low py-20 overflow-hidden">
        <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-16">
          <div>
            <span className="text-tertiary font-bold tracking-widest text-sm uppercase mb-4 block">{t('home.promise')}</span>
            <h2 className="font-headline text-4xl md:text-5xl text-primary mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: t('home.freshTitle').replace('Abdali', 'Abdali <br/>') }}></h2>
            <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
              {t('home.freshDesc')}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                  <Truck size={24} />
                </div>
                <span className="font-bold text-primary">{t('home.delivery')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                  <ShieldCheck size={24} />
                </div>
                <span className="font-bold text-primary">{t('home.guarantee')}</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLW3DjluiTZ3YlaC9s4_eKKuDGB-A0uj4Hqmj31vIpGJGHtuEs8WB0U6kt_Adjt4JVdMiwzQrGuSrgDdpoBLyenhsjuhHH4eHcpit7JNP4_ndpkLQeI83TsRU5XIOBm8de0pOF8Cn3xA-B283gM8xV0GvgJBglYTlfW4eiG-URVAraTwyasV1XUY6fBUYizH0KMSRoAadWSdpxnoX1sihG7nPyJ9Nf5MMK97gOsPv2hdgG44lnqlohPLTgGZTvBXBia2ahCREQWeQ" 
                alt={t('home.freshTitle')} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-xl text-on-primary max-w-xs shadow-xl hidden md:block">
              <p className="font-headline text-lg">{t('home.testimonial')}</p>
              <p className="mt-4 text-sm opacity-70">— {t('home.customer')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-screen-2xl mx-auto px-8 py-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-headline text-4xl text-primary">{t('home.featuredTitle')}</h2>
            <p className="text-on-surface-variant mt-2">{t('home.featuredSubtitle')}</p>
          </div>
          <Link to="/plants" className="text-primary font-bold flex items-center gap-2 hover:underline">
            {t('home.viewAll')}
            <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Social Media Grid */}
      <section className="bg-primary text-on-primary py-24">
        <div className="max-w-screen-2xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl mb-4">{t('home.followTitle')}</h2>
            <p className="text-surface-container max-w-xl mx-auto opacity-80">{t('home.followSubtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <a 
              href="https://instagram.com/_abdly_farm" 
              target="_blank" 
              rel="noreferrer"
              className="group flex flex-col md:flex-row gap-8 items-center bg-primary-container p-8 rounded-2xl transition-all hover:bg-primary-container/80"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBi34GM-m519DmFBt_0O83a2E97atjrlrZrmHYUMUk7yaKVJQfq8-QmfAuGsR25s6L4wEAGp7CTnfxrMWR70iSYkLsF8UHcqg9Iafe0TxtZ2AFk5ZXX37JMcWAMqdiB-ZOgpRvdheW4NjUSLZgvBqdHEGD9pUxoRMeQfc-p4tb45r2eg8-t-bX7XljBHQM16QByuEYT67O9AE2xoTJ1hwiC3q0bBCP9cZYGt_eVbRCc6hOufYvBI4d_5vimYQSr827uVbchSqeytzE" 
                  alt={t('home.plantsLandscaping')} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-tertiary-fixed font-bold text-sm uppercase tracking-wider">{t('home.plantsLandscaping')}</span>
                <h3 className="font-headline text-3xl my-2 flex items-center gap-2">
                  @_abdly_farm
                  <Instagram size={20} />
                </h3>
                <p className="opacity-70">{t('home.plantsLandscapingDesc')}</p>
              </div>
            </a>
            <a 
              href="https://instagram.com/kwt_rabbit_station" 
              target="_blank" 
              rel="noreferrer"
              className="group flex flex-col md:flex-row gap-8 items-center bg-primary-container p-8 rounded-2xl transition-all hover:bg-primary-container/80"
            >
              <div className="w-32 h-32 rounded-full overflow-hidden shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSc4XwERCRUEVIHBDKQ3qu0K69f-YfjOvpiUcKwkv4I1foq1H82gcmynGGjhkctkw0aB8XX3nB_hGJFPyWrUjQS0YDHwSXRrK0urBOqPBoaYBjh3wngHSYUFVJIfOm_nmQJ7Qg52O6VGTguDCQwWLanuKPy4eznEq3Nlg6eLuWUwi075CcM8G9AtTn3h0wnq9o35nhaEmwuuRhDHE3P2Wiwqr7qwQKnDktsNSSsJ2vwbcoXy-qNrSEWgIJaBD0I-baSEUJyAlzqOc" 
                  alt={t('home.livestockPets')} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-tertiary-fixed font-bold text-sm uppercase tracking-wider">{t('home.livestockPets')}</span>
                <h3 className="font-headline text-3xl my-2 flex items-center gap-2">
                  @kwt_rabbit_station
                  <Instagram size={20} />
                </h3>
                <p className="opacity-70">{t('home.livestockPetsDesc')}</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
