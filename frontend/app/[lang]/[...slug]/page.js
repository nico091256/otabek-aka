import EzguSubpageClient from '../../../components/EzguSubpageClient';

export default function LangSubpage({ params, searchParams }) {
  return (
    <EzguSubpageClient
      lang={params?.lang || 'en'}
      slugParts={params?.slug || []}
      statusFilter={searchParams?.status || ''}
      charityParam={searchParams?.charity || ''}
    />
  );
}
