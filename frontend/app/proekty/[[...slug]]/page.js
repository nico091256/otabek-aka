import PageShell from '../../../components/PageShell';
import FamilyHelpProjectClient from '../../../components/FamilyHelpProjectClient';
import EducationProjectClient from '../../../components/EducationProjectClient';
import ConferencePageClient from '../../../components/ConferencePageClient';
import RegistryPageClient from '../../../components/RegistryPageClient';

export default function ProektyPage({ params }) {
  const seg = params?.slug?.[0];
  if (seg === 'pomoshh-semyam') return <FamilyHelpProjectClient />;
  if (seg === 'razvitie-i-obuchenie') return <EducationProjectClient />;
  if (seg === 'konferencija-sma') return <ConferencePageClient />;
  if (seg === 'reestr-sma') return <RegistryPageClient />;
  return <PageShell />;
}
