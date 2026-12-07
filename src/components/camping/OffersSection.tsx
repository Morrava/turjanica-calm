import { useState, useEffect } from 'react';
import { 
  Tent, 
  TreePine, 
  Trophy, 
  Baby, 
  Dog, 
  Ship, 
  Wheat,
  Apple,
  Wine,
  Users,
  Bath,
  Zap,
  Droplets,
  Flame,
  UtensilsCrossed,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Check,
  MapPin,
  MessageCircle,
  Calendar,
  LucideIcon,
  Utensils,
  Leaf,
  Shield,
  Wifi,
  Car,
  Mountain,
  Heart
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Import gallery images for carousel
import campGrounds from '@/assets/gallery/camp-grounds.jpg';
import riverWaterfall from '@/assets/gallery/river-waterfall.jpg';
import pondPavilion from '@/assets/gallery/pond-pavilion.jpg';
import entranceWinter from '@/assets/gallery/entrance-winter.jpg';

type TabCategory = 'comfort' | 'fire' | 'family' | 'extras';

interface AmenityItem {
  icon: LucideIcon;
  titleKey: string;
  benefitKey: string;
  badge: 'included' | 'request';
  details: string[];
}

const amenitiesByCategory: Record<TabCategory, AmenityItem[]> = {
  comfort: [
    { 
      icon: Bath, 
      titleKey: 'toilets', 
      benefitKey: 'toiletsBenefit',
      badge: 'included',
      details: ['detailHotWater', 'detailClean', 'detailAccessible']
    },
    { 
      icon: Zap, 
      titleKey: 'electricity', 
      benefitKey: 'electricityBenefit',
      badge: 'included',
      details: ['detailHookups', 'detailReliable', 'detailConvenient']
    },
    { 
      icon: Droplets, 
      titleKey: 'water', 
      benefitKey: 'waterBenefit',
      badge: 'included',
      details: ['detailDrinkable', 'detailSpring', 'detailFresh']
    },
    { 
      icon: Sparkles, 
      titleKey: 'spring', 
      benefitKey: 'springBenefit',
      badge: 'included',
      details: ['detailNatural', 'detailPure', 'detailRefreshing']
    },
  ],
  fire: [
    { 
      icon: Flame, 
      titleKey: 'firepit', 
      benefitKey: 'firepitBenefit',
      badge: 'included',
      details: ['detailEachSpot', 'detailEvening', 'detailSafe']
    },
    { 
      icon: UtensilsCrossed, 
      titleKey: 'equipment', 
      benefitKey: 'equipmentBenefit',
      badge: 'included',
      details: ['detailGrills', 'detailSac', 'detailFridge']
    },
    { 
      icon: Apple, 
      titleKey: 'localFood', 
      benefitKey: 'localFoodBenefit',
      badge: 'request',
      details: ['detailEggs', 'detailCheese', 'detailHoney']
    },
    { 
      icon: Wine, 
      titleKey: 'distillery', 
      benefitKey: 'distilleryBenefit',
      badge: 'request',
      details: ['detailRakija', 'detailTasting', 'detailBuy']
    },
  ],
  family: [
    { 
      icon: Baby, 
      titleKey: 'kids', 
      benefitKey: 'kidsBenefit',
      badge: 'included',
      details: ['detailSwings', 'detailSandbox', 'detailPlayground']
    },
    { 
      icon: Dog, 
      titleKey: 'pets', 
      benefitKey: 'petsBenefit',
      badge: 'included',
      details: ['detailPetArea', 'detailPetFriendly', 'detailPetSafe']
    },
    { 
      icon: Trophy, 
      titleKey: 'sports', 
      benefitKey: 'sportsBenefit',
      badge: 'included',
      details: ['detailFootball', 'detailVolleyball', 'detailTableTennis']
    },
    { 
      icon: Shield, 
      titleKey: 'safety', 
      benefitKey: 'safetyBenefit',
      badge: 'included',
      details: ['detailQuiet', 'detailSecure', 'detailFamily']
    },
  ],
  extras: [
    { 
      icon: TreePine, 
      titleKey: 'trails', 
      benefitKey: 'trailsBenefit',
      badge: 'included',
      details: ['detailShortTrail', 'detailLongTrail', 'detailForest']
    },
    { 
      icon: Ship, 
      titleKey: 'river', 
      benefitKey: 'riverBenefit',
      badge: 'request',
      details: ['detailBoat', 'detailFourPeople', 'detailWaterLevel']
    },
    { 
      icon: Wheat, 
      titleKey: 'watermill', 
      benefitKey: 'watermillBenefit',
      badge: 'request',
      details: ['detailMill', 'detailFlour', 'detailTradition']
    },
    { 
      icon: Users, 
      titleKey: 'experience', 
      benefitKey: 'experienceBenefit',
      badge: 'request',
      details: ['detailHarvest', 'detailParticipate', 'detailLearn']
    },
  ],
};

const carouselImages = [
  campGrounds,
  riverWaterfall,
  pondPavilion,
  entranceWinter,
];

export const OffersSection = () => {
  const { t } = useLanguage();
  const [currentImage, setCurrentImage] = useState(0);

  const tabs: { key: TabCategory; label: string }[] = [
    { key: 'comfort', label: t.offersNew?.tabs?.comfort || 'Comfort' },
    { key: 'fire', label: t.offersNew?.tabs?.fire || 'Fire & Food' },
    { key: 'family', label: t.offersNew?.tabs?.family || 'Family & Rules' },
    { key: 'extras', label: t.offersNew?.tabs?.extras || 'Extras' },
  ];

  const highlightChips = [
    t.offersNew?.chips?.hectares || '10 hectares',
    t.offersNew?.chips?.rivers || '2 rivers',
    t.offersNew?.chips?.nearCity || 'Near Banja Luka',
  ];

  // Auto-advance carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % carouselImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);

  const getTitle = (key: string) => {
    return t.offersNew?.amenities?.[key]?.title || t.facilities?.[key] || key;
  };

  const getBenefit = (key: string) => {
    return t.offersNew?.amenities?.[key]?.benefit || '';
  };

  const getDetail = (key: string) => {
    return t.offersNew?.details?.[key] || key;
  };


  return (
    <section id="offers" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-semibold text-foreground mb-4">
            {t.offersNew?.title || t.offers.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t.offersNew?.subtitle || t.offers.subtitle}
          </p>
        </div>

        {/* Main 2-column layout */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Left: Image Carousel */}
          <div className="relative lg:sticky lg:top-24 self-start">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              {carouselImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Camp Turjanica ${idx + 1}`}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
                    idx === currentImage ? "opacity-100" : "opacity-0"
                  )}
                />
              ))}
              
              {/* Navigation arrows */}
              <button
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-sm flex items-center justify-center hover:bg-background transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm border border-border shadow-sm flex items-center justify-center hover:bg-background transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>

              {/* Dots indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {carouselImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImage(idx)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      idx === currentImage 
                        ? "bg-primary w-6" 
                        : "bg-background/60 hover:bg-background/80"
                    )}
                    aria-label={`Go to image ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: camp board, all groups visible */}
          <div className="flex flex-col justify-center">
            <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground mb-6">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-primary" />
                {t.offersNew?.badges?.included || 'Included'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="rounded-sm border border-border bg-secondary px-1.5 py-0.5 text-xs font-medium text-foreground">
                  {t.offersNew?.badges?.request || 'On request'}
                </span>
              </span>
            </p>

            <div className="space-y-8">
              {tabs.map((tab) => (
                <div key={tab.key}>
                  <h3 className="font-display text-xl font-semibold text-foreground pb-2 mb-1 border-b-2 border-primary/30">
                    {tab.label}
                  </h3>
                  <ul className="divide-y divide-border/60">
                    {amenitiesByCategory[tab.key].map((amenity) => {
                      const Icon = amenity.icon;
                      const details = amenity.details.map(getDetail).join(' · ');
                      return (
                        <li key={amenity.titleKey} className="flex items-start gap-3 py-3">
                          <Icon className="w-5 h-5 mt-0.5 text-primary flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold text-foreground leading-snug">
                              {getTitle(amenity.titleKey)}
                            </p>
                            <p className="text-sm text-muted-foreground leading-snug">
                              {getBenefit(amenity.titleKey)}
                            </p>
                            <p className="text-xs text-muted-foreground/80 mt-0.5">{details}</p>
                          </div>
                          {amenity.badge === 'request' ? (
                            <span className="mt-0.5 flex-shrink-0 rounded-sm border border-border bg-secondary px-1.5 py-0.5 text-xs font-medium text-foreground">
                              {t.offersNew?.badges?.request || 'On request'}
                            </span>
                          ) : (
                            <Check className="w-4 h-4 mt-1 flex-shrink-0 text-primary" aria-label={t.offersNew?.badges?.included || 'Included'} />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
