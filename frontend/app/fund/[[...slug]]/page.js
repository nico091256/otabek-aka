import PageShell from '../../../components/PageShell';
import TeamPageClient from '../../../components/TeamPageClient';
import HelpPageClient from '../../../components/HelpPageClient';
import DocumentsPageClient from '../../../components/DocumentsPageClient';
import ReportsPageClient from '../../../components/ReportsPageClient';
import PartnersPageClient from '../../../components/PartnersPageClient';
import ContactsPageClient from '../../../components/ContactsPageClient';

export default function FundPage({ params }) {
  const seg = params?.slug?.[0];
  if (seg === 'komanda') return <TeamPageClient lang="ru" />;
  if (seg === 'help') return <HelpPageClient />;
  if (seg === 'documents') return <DocumentsPageClient />;
  if (seg === 'otchety') return <ReportsPageClient />;
  if (seg === 'partnery') return <PartnersPageClient />;
  if (seg === 'contact') return <ContactsPageClient />;
  return <PageShell />;
}
