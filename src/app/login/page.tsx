export default function LoginPage() {
  return (
    <div
      style={{
        maxWidth: 420,
        margin: '40px auto',
        border: '1px solid #ddd',
        borderRadius: 12,
        padding: 24,
      }}
    >
      <h1>Full Login Page</h1>
      <p>
        If you open /login directly or refresh the page, you should see this full
        page instead of the modal.
      </p>
      <form style={{ display: 'grid', gap: 12 }}>
        <input placeholder="Email" />
        <input placeholder="Password" type="password" />
        <button type="submit">Sign in</button>
      </form>
    </div>
  )
}