import UserInfoSidebar from './_components/UserInfoSidebar';
import { getDemoUser } from '@/lib/api/getDemoUser';

export default async function UserSummaryPage() {
  const user = await getDemoUser();

  return (
    <main
      style={{
        display: 'flex',
        minHeight: 'calc(100vh - 70px)',
      }}
    >
      <UserInfoSidebar />

      <section style={{ padding: '24px', flex: 1 }}>
        <h1>User Summary Page</h1>
        <p>
          Page fetched user: <strong>{user.name}</strong>
        </p>

        <div
          style={{
            marginTop: '20px',
            padding: '16px',
            border: '1px solid #ddd',
            borderRadius: '8px',
          }}
        >
          <h3 style={{ marginTop: 0 }}>User Details</h3>
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
        </div>
      </section>
    </main>
  );
}