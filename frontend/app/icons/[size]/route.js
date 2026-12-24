import { ImageResponse } from 'next/og';

export async function GET(_req, { params }) {
  const s = Math.min(1024, Math.max(32, Number(params.size) || 192));
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#0f766e,#14b8a6)' }}>
        <div style={{ display: 'flex', position: 'relative', width: s * 0.5, height: s * 0.5 }}>
          <div style={{ position: 'absolute', left: s * 0.18, top: 0, width: s * 0.14, height: s * 0.5, background: '#fff', borderRadius: s * 0.04 }} />
          <div style={{ position: 'absolute', left: 0, top: s * 0.18, width: s * 0.5, height: s * 0.14, background: '#fff', borderRadius: s * 0.04 }} />
        </div>
      </div>
    ),
    { width: s, height: s }
  );
}

