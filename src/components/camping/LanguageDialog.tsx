import { Check } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useLanguage } from '@/i18n/LanguageContext';
import { LANGUAGES } from '@/i18n/languages';
import { cn } from '@/lib/utils';

export const LanguageDialog = () => {
  const { language, setLanguage, dialogOpen, closeLanguageDialog, hasChosen } = useLanguage();

  return (
    <Dialog open={dialogOpen} onOpenChange={(open) => !open && closeLanguageDialog()}>
      <DialogContent
        className={cn('max-w-md max-h-[90dvh] overflow-y-auto', !hasChosen && '[&>button]:hidden')}
        onInteractOutside={(e) => !hasChosen && e.preventDefault()}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => !hasChosen && e.preventDefault()}
      >
        <div className="text-center">
          <DialogTitle className="text-2xl font-display">Welcome to Camp Turjanica</DialogTitle>
          <DialogDescription className="mt-2">
            Choose your language
            <span className="block text-xs mt-1">
              Kies je taal · Wählen Sie Ihre Sprache · Choisissez votre langue · Izaberite jezik
            </span>
          </DialogDescription>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              className={cn(
                'flex items-center gap-3 rounded-xl border px-4 min-h-[56px] text-left transition-colors',
                'hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                language === lang.code ? 'border-primary bg-primary/10' : 'border-border bg-card'
              )}
            >
              <span className="text-2xl" aria-hidden>{lang.flag}</span>
              <span className="font-medium text-foreground flex-1">{lang.fullLabel}</span>
              {hasChosen && language === lang.code && <Check className="w-4 h-4 text-primary" />}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
