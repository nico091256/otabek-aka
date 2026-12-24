import PageShell from '../../../components/PageShell';
import HotlineLegalClient from '../../../components/HotlineLegalClient';

export default function PomoshhSemjamPage({ params }) {
  if (params?.slug?.[0] === 'hotline') {
    return <HotlineLegalClient />;
  }
  return <PageShell />;
}