import PageShell from '../../../components/PageShell';
import StoriesPageClient from '../../../components/StoriesPageClient';

export default function HistoryPage({ params }) {
  if (params?.slug?.[0] === 'zhizn-so-sma') {
    return <StoriesPageClient />;
  }
  return <PageShell />;
}