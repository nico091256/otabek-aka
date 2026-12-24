import { ImageResponse } from 'next/og';
import { getArticle } from '../../../../lib/api';

export const alt = 'Gripp.uz';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }) {
  const a = await getArticle(params.slug, params.lang);
  const title = a?.title || 'Gripp.uz';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(135deg,#042f2e,#0f766e 60%,#14b8a6)', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: '#fff', color: '#0f766e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, marginRight: 20 }}>+</div>
          Gripp.uz
        </div>
        <div style={{ fontSize: title.length > 50 ? 60 : 76, fontWeight: 800, lineHeight: 1.15, display: 'flex' }}>{title}</div>
        <div style={{ fontSize: 30, opacity: 0.85, display: 'flex' }}>Gripp / ARVI · 103</div>
      </div>
    ),
    size
  );
}

