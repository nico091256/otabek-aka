import PageShell from '../../../components/PageShell';
import MyPomogliClient from '../../../components/MyPomogliClient';

export default function NashiSemiPage({ params }) {
  if (params?.slug?.[0] === 'my-pomogli') {
    return <MyPomogliClient />;
  }
  return <PageShell />;
}