import { getDemoUser } from '@/lib/api/getDemoUser';

export default async function UserInfoSidebar() {
  const user = await getDemoUser();

  return (
    <aside
      style={{
        width: '260px',
        padding: '16px',
        borderRight: '1px solid #ddd',
        background: '#fafafa',
      }}
    >
      <h3 style={{ marginTop: 0 }}>User Info Sidebar</h3>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Username:</strong> {user.username}</p>
    </aside>
  );
}