import TeamPageClient from '../../../components/TeamPageClient';

export async function generateMetadata({ params }) {
  return {
    title: params.lang === 'ru' ? 'Наша команда' : 'Bizning jamoa'
  };
}

export default function TeamPage({ params }) {
  return <TeamPageClient lang={params.lang} />;
}
