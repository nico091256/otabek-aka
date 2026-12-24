import PageShell from '../../../components/PageShell';
import ScienceNewsClient from '../../../components/ScienceNewsClient';
import WhatIsSmaClient from '../../../components/WhatIsSmaClient';

export default function AllSmaPage({ params }) {
  const slug = params?.slug || [];
  if (slug[0] === 'chto-takoe-sma') {
    return <WhatIsSmaClient />;
  }
  if (slug[0] === 'issledovanija' && slug[1] === 'novosti-nauki-i-mediciny') {
    return <ScienceNewsClient />;
  }
  return <PageShell />;
}