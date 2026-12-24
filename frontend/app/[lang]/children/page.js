import { t } from '../../../lib/i18n';
import { getChildren } from '../../../lib/api';
import ChildrenGrid from '../../../components/ChildrenGrid';

export async function generateMetadata({ params }) {
  const d = t[params.lang] || t.uz;
  return { title: d.childrenTitle, description: d.childrenSub };
}

export default async function ChildrenPage({ params }) {
  const { lang } = params;
  const d = t[lang];
  const children = await getChildren(lang);
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="section-title">{d.childrenTitle}</h1>
      <p className="mb-8 mt-2 max-w-prose text-ink-secondary">{d.childrenSub}</p>
      <ChildrenGrid children={children} lang={lang} />
    </div>
  );
}
