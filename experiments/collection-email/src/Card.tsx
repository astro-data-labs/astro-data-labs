export type Story = { title: string; summary: string; href: string };

export function Card({ title, summary, href }: Story) {
  return (
    <div style={{ borderTop: '1px solid #abc3c0', padding: '20px 0' }}>
      <a href={href} style={{ color: '#00665d', fontSize: 22, fontWeight: 700 }}>{title}</a>
      <p style={{ lineHeight: 1.5, margin: '8px 0 0' }}>{summary}</p>
    </div>
  );
}
