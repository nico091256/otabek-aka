import { notFound } from 'next/navigation';
import { LANGS, t } from '../../lib/i18n';

export async function generateMetadata({ params }) {
  const isEn = params.lang === 'en';
  const isRu = params.lang === 'ru';
  const title = isEn
    ? 'Ezgu Amal — helping children with oncological and haematological illnesses'
    : isRu
      ? 'Ezgu Amal — помощь детям с онкологическими и гематологическими заболеваниями'
      : 'Ezgu Amal — onkologik va gematologik kasalliklarga chalingan bolalarga yordam';
  const description = isEn
    ? 'The Ezgu Amal public charitable foundation helps children in Uzbekistan with oncological and haematological illnesses — treatment, medication and support for their families.'
    : isRu
      ? 'Общественный благотворительный фонд «EZGU AMAL» помогает детям в Узбекистане с онкологическими и гематологическими заболеваниями.'
      : '«EZGU AMAL» jamoat xayriya fondi O‘zbekistonda onkologik va gematologik kasalliklarga chalingan bolalarga yordam beradi.';
  return {
    title,
    description,
    alternates: { languages: { en: '/en', uz: '/uz', ru: '/ru' } },
    openGraph: { title, description, locale: isEn ? 'en_US' : isRu ? 'ru_RU' : 'uz_UZ' }
  };
}

export default function LangLayout({ children, params }) {
  const { lang } = params;
  if (!LANGS.includes(lang)) notFound();
  return children;
}
