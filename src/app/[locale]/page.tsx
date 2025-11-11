import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            {t('common.app_name')}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            {t('common.welcome')}
          </p>
          <div className="flex justify-center space-x-4">
            <a 
              href="/auth/register" 
              className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90"
            >
              {t('auth.register')}
            </a>
            <a 
              href="/courses" 
              className="border border-input bg-background px-6 py-3 rounded-lg font-medium hover:bg-accent"
            >
              {t('course.browse_courses')}
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            {t('dashboard.overview')}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm"
              >
                <h3 className="text-lg font-semibold mb-2">
                  {t(`course.feature_${i}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(`course.feature_${i}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}