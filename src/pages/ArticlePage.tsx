import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Language } from '../translations';
import { SEO } from '../components/SEO';
import { SchemaMarkup } from '../components/SchemaMarkup';
import { authorSchema, breadcrumbSchema, faqSchema } from '../utils/schema';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { articles, consolidatedLifeSlugs, withdrawnArticleSlugs } from '../data/articleMetadata';
import { cachedArticle, preloadArticle } from '../data/articleLoader';
import { EditorialArticle, articleFaqs } from './EditorialArticle';
import { localizedPath } from '../utils/localizedRoutes';
import './article-reading.css';
import { ArticlePhotoLogo } from '../components/ArticlePhotoLogo';
import { articlePhotoSource } from '../data/articlePhotoBranding';
import { articleResponsiveImages } from '../data/articleResponsiveImages';
import { RelatedResources } from '../components/RelatedResources';
import { articleResourceTopics } from '../data/relatedResources';

interface ArticlePageProps {
  lang: Language;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ lang }) => {
  const { slug } = useParams<{ slug: string }>();
  const currentArticles = articles[lang] || articles['ro'];
  const [, setContentVersion] = useState(0);
  const metadata = currentArticles.find(a => a.slug === slug);
  const article = metadata ? cachedArticle(lang, metadata) : undefined;

  useEffect(() => {
    let active = true;
    if (slug) preloadArticle(lang, slug).then(() => { if (active) setContentVersion(v => v + 1); });
    return () => { active = false; };
  }, [lang, slug]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    if (slug && consolidatedLifeSlugs.has(slug)) return <Navigate to="/news/asigurare-viata-moldova" replace />;
    if (slug && withdrawnArticleSlugs.has(slug)) return <div className="min-h-screen pt-32 px-6"><SEO title="ING Broker" description="" lang={lang} noIndex includeLanguageAlternates={false} /><p>{lang === 'ro' ? 'Acest articol a fost retras.' : lang === 'ru' ? 'Эта статья снята с публикации.' : 'This article has been withdrawn.'}</p><a href={localizedPath('/news', lang)}>{lang === 'ro' ? 'Vezi articolele disponibile' : lang === 'ru' ? 'Все статьи' : 'Browse articles'}</a></div>;
    return <Navigate to="/news" replace />;
  }

  if (article.updatedAt && lang === 'ro' && !article.preserveLegacyLayout) return <EditorialArticle article={article} />;

  const articleOrigin = 'https://www.ingbroker.md';
  const articleUrl = `${articleOrigin}${localizedPath(`/news/${article.slug}`, lang)}`;
  const articleImage = new URL(article.heroImage || article.image, articleOrigin).href;
  const photo = articlePhotoSource(article.heroImage || article.image);
  const responsive = articleResponsiveImages[photo];
  // Existing source dates use Romanian/Russian month abbreviations.
  const sourceDate = article.date.replace('Апр', 'Apr').replace('Iun', 'Jun').replace('Mai', 'May');
  const parsedDate = new Date(sourceDate);
  const publicationDate = Number.isFinite(parsedDate.getTime()) ? parsedDate.toISOString().slice(0, 10) : undefined;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.updatedAt ? article.title : article.seo.title,
    "description": article.seo.description,
    "url": articleUrl,
    "mainEntityOfPage": articleUrl,
    "image": articleImage,
    "author": authorSchema(article.author || "Insurance ING Broker SRL", articleOrigin),
    "publisher": {
      "@type": "Organization",
      "name": "Insurance ING Broker SRL",
      "logo": {
        "@type": "ImageObject",
        "url": `${articleOrigin}/Logo%20ING%20Broker.png`
      }
    },
    "datePublished": publicationDate,
    "dateModified": article.contentUpdatedAt || article.updatedAt || publicationDate,
    "inLanguage": lang === 'ro' ? 'ro-MD' : lang === 'ru' ? 'ru-MD' : 'en'
  };

  const faqs = articleFaqs(article.content);
  const articleBreadcrumb = breadcrumbSchema([
    { name: lang === 'ro' ? 'Acasă' : lang === 'ru' ? 'Главная' : 'Home', url: `${articleOrigin}${localizedPath('/', lang)}` },
    {
      name: lang === 'ro' ? 'Noutăți & Insights' : lang === 'ru' ? 'Новости & Аналитика' : 'News & Insights',
      url: `${articleOrigin}${localizedPath('/news', lang)}`
    },
    { name: article.title, url: articleUrl }
  ]);

  return (
    <main className="article-page bg-white min-h-screen">
      <SEO
        title={article.seo.title}
        description={article.seo.description}
        lang={lang}
        schema={schema}
        keywords={article.seo.keywords}
        includeLanguageAlternates={['ro', 'ru', 'en'].every(locale => articles[locale].some(a => a.slug === article.slug && a.reviewStatus === 'approved'))}
        image={articleImage}
        ogType="article"
      />
      <SchemaMarkup schemas={[articleBreadcrumb, ...(faqs.length ? [faqSchema(faqs)] : [])]} />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end pt-36 md:pt-44 pb-16 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={photo}
            srcSet={responsive?.srcSet}
            sizes="100vw"
            alt={article.imageAlt || article.title}
            className="w-full h-full object-cover"
            width={responsive?.width || 1536} height={responsive?.height || 1024} fetchPriority="high" decoding="async"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#0a192f]/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-70" />
          <ArticlePhotoLogo image={article.heroImage || article.image} mode="hero" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 w-full text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* 06.12.2026: butonul înapoi stă în hero, centrat pe axa titlului, cu text vizibil și zonă de apăsare de 48px. */}
            <div className="mb-8 flex justify-center">
              <a
                href={localizedPath('/news', lang)}
                className="group inline-flex min-h-12 items-center gap-3 border border-white/40 bg-white/10 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white no-underline backdrop-blur-md transition-colors duration-200 hover:bg-white hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <ArrowLeft size={16} strokeWidth={3} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-x-1" />
                {lang === 'ro' ? 'Înapoi la noutăți' : lang === 'ru' ? 'Назад к новостям' : 'Back to news'}
              </a>
            </div>
            <div className={`flex flex-wrap items-center justify-center gap-6 mb-8 text-white/80 text-sm font-light${lang === 'ro' && article.slug === 'asigurari-transport-logistica-cmr-cargo-moldova' ? ' max-md:absolute max-md:left-20 max-md:right-3 max-md:bottom-[calc(100%+12px)] max-md:mb-0 max-md:gap-1.5 max-md:text-xs max-md:leading-4' : ''}`}>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-primary" />
                {article.updatedAt ? `${lang === 'ro' ? 'Actualizat' : lang === 'ru' ? 'Обновлено' : 'Updated'}: ${new Date(`${article.updatedAt}T00:00:00Z`).toLocaleDateString(lang === 'ro' ? 'ro-MD' : lang === 'ru' ? 'ru-MD' : 'en-GB', { timeZone: 'UTC' })}` : article.date}
              </div>
              <div className="flex items-center gap-2">
                <User size={16} className="text-primary" />
                {article.author}
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight text-balance mb-0">
              {article.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 md:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div 
            className="article-reading prose prose-lg prose-gray max-w-none prose-headings:font-bold prose-headings:text-secondary prose-headings:tracking-tight prose-a:text-primary prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          
          {article.slug === 'asigurare-drone-comerciale' && (lang === 'ro' || lang === 'ru') && (
            <section className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8" aria-labelledby="uas-drone-heading">
              <h2 id="uas-drone-heading" className="mb-4 text-2xl font-bold text-secondary">
                {lang === 'ru' ? 'Страхование дрона онлайн' : 'Asigurarea dronei online'}
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-gray-700">
                {lang === 'ru' ? (
                  <>Полис для дрона можно оформить онлайн на <strong><a className="underline underline-offset-4" href="https://uas.md/ru/asigurare">UAS.md</a></strong>. Заполните данные в форме и ознакомьтесь с доступными предложениями. Прежде чем продолжить, проверьте стоимость, срок и условия выбранного предложения.</>
                ) : (
                  <>Poți încheia polița pentru dronă online pe <strong><a className="underline underline-offset-4" href="https://uas.md/asigurare">UAS.md</a></strong>. Completează datele cerute în formular și consultă ofertele disponibile. Înainte de a continua, verifică prețul, perioada și condițiile ofertei alese.</>
                )}
              </p>
              <a
                className="uas-drone-cta inline-flex rounded-xl bg-[#2e7d34] px-6 py-3 text-base font-bold text-white no-underline transition-colors hover:bg-[#e31e24] hover:text-white focus-visible:bg-[#e31e24] focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e31e24]"
                href={lang === 'ru' ? 'https://uas.md/ru/asigurare' : 'https://uas.md/asigurare'}
                lang={lang}
              >
                {lang === 'ru' ? 'Оформить полис на UAS.md' : 'Încheie polița pe UAS.md'}
              </a>
            </section>
          )}

          {articleResourceTopics[article.slug] && (
            <RelatedResources lang={lang} topic={articleResourceTopics[article.slug]} />
          )}

          <div className="mt-16 pt-8 border-t border-gray-100">
            <div className="flex flex-wrap items-center gap-3">
              <Tag size={18} className="text-gray-400" />
              {article.tags.map((tag, i) => (
                <span key={i} className="px-4 py-1.5 bg-gray-50 text-gray-600 text-xs font-medium rounded-full border border-gray-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
