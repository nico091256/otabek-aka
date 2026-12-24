import PageShell from '../../../components/PageShell';
import TargetedHelpClient from '../../../components/TargetedHelpClient';
import DiagnosticsPageClient from '../../../components/DiagnosticsPageClient';
import InfoAssistanceClient from '../../../components/InfoAssistanceClient';
import LegalAidClient from '../../../components/LegalAidClient';
import ReserveEquipmentClient from '../../../components/ReserveEquipmentClient';

export default function UVasSmaPage({ params }) {
  const seg = params?.slug?.[0];
  if (seg === 'targeted-help') return <TargetedHelpClient />;
  if (seg === 'diagnostics') return <DiagnosticsPageClient />;
  if (seg === 'information-assistance') return <InfoAssistanceClient />;
  if (seg === 'legalaid') return <LegalAidClient />;
  if (seg === 'reservnoe-oborudovanie') return <ReserveEquipmentClient />;
  return <PageShell />;
}