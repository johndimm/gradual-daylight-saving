import Link from 'next/link';

export const metadata = {
  title: 'Guide · Gradual Daylight Saving',
  description: 'How to use Gradual Daylight Saving',
};

const wrap: React.CSSProperties = { minHeight: '100vh', background: '#000', color: '#e5e5e5', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' };
const bar: React.CSSProperties = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid #202024' };
const iconBtn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 6, border: '1px solid #2a2a2e', background: '#151517', color: '#a1a1aa', borderRadius: 10, padding: '8px 12px', fontSize: 13, textDecoration: 'none' };
const main: React.CSSProperties = { maxWidth: 680, margin: '0 auto', padding: '56px 24px' };

export default function Guide() {
  return (
    <div style={wrap}>
      <div style={bar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: '#fff' }}>Gradual Daylight Saving</span>
        </div>
        <Link href="/" style={iconBtn}>Open app ↗</Link>
      </div>
      <main style={main}>
        <h1 style={{ fontSize: 34, fontWeight: 700, color: '#fff', margin: 0 }}>User Guide</h1>
        <p style={{ fontSize: 18, color: '#a1a1aa', marginTop: 10 }}>What if clocks shifted smoothly instead of jumping an hour?</p>

        <div style={{ marginTop: 28, fontSize: 15.5, lineHeight: 1.7, color: '#d4d4d8' }}>
          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>The idea</h2>
          <p>Twice a year we jump an hour — spring forward, fall back. What if instead of that sudden jolt, clocks shifted a few seconds per day, so gradually you would never notice? This app shows what that would look like.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>The two clocks</h2>
          <p>The app shows two clocks side by side:</p>
          <ul style={{ margin: '12px 0 12px 24px' }}>
            <li style={{ margin: '6px 0' }}><strong>Standard DST</strong> — the clock we have today, jumping an hour twice a year.</li>
            <li style={{ margin: '6px 0' }}><strong>Gradual DST</strong> — a clock that shifts smoothly over months, using a cosine curve.</li>
          </ul>
          <p>Watch them diverge and converge through the year.</p>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Controls</h2>
          <ul style={{ margin: '12px 0 12px 24px' }}>
            <li style={{ margin: '6px 0' }}><strong>Time scrubber</strong> — drag to move through the year and see how the two clocks compare at any date.</li>
            <li style={{ margin: '6px 0' }}><strong>Speed controls</strong> — play the animation at different speeds to watch the divergence unfold.</li>
            <li style={{ margin: '6px 0' }}><strong>Offset chart</strong> — the graph below the clocks shows the difference between the two systems over the full year.</li>
          </ul>

          <h2 style={{ fontSize: 20, color: '#fff', marginTop: 36, marginBottom: 12 }}>Sync methods</h2>
          <p>The gradual clock can sync to either DST transitions or solstices. Toggle between them to see how the approach differs — solstice-synced keeps the gradual shift centered on the longest and shortest days.</p>
        </div>

        <div style={{ marginTop: 36, paddingTop: 22, borderTop: '1px solid #202024', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, fontSize: 14 }}>
          <Link href="/" style={{ background: '#f4f4f5', color: '#18181b', fontWeight: 600, borderRadius: 10, padding: '10px 18px', textDecoration: 'none' }}>Open the app ↗</Link>
        </div>
      </main>
    </div>
  );
}
