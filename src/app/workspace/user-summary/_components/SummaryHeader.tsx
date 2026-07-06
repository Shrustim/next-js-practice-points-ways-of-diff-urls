import { getDemoUser } from '@/lib/api/getDemoUser';

export default async function SummaryHeader() {
  const user = await getDemoUser();

  return (
    <header
      style={{
        padding: '16px 24px',
        borderBottom: '1px solid #ddd',
        background: '#f5f5f5',
      }}
    >
      <h2 style={{ margin: 0 }}>Summary Header</h2>
      <p style={{ marginTop: 8 }}>
        Header fetched user: <strong>{user.name}</strong>
      </p>
    </header>
  );
}