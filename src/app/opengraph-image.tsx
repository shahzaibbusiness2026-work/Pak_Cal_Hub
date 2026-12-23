import { ImageResponse } from 'next/og';

export const alt = 'Pak Calc Hub: Pakistan calculators for salary, tax, bills and zakat';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#01411C', color: '#fff', padding: 80 }}>
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 700 }}>Pak Calc Hub</div>
        <div style={{ display: 'flex', fontSize: 82, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
          Pakistan calculators for salary, tax, bills and zakat
        </div>
        <div style={{ display: 'flex', borderTop: '6px dashed #F2A900', paddingTop: 30, fontSize: 34 }}>Free to use, with sources and dates shown</div>
      </div>
    ),
    size
  );
}
