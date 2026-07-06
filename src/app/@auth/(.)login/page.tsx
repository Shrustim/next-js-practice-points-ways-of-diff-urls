import { Modal } from '@/app/ui/modal'

export default function LoginModalPage() {
  return (
    <Modal>
      <div>
        <h2>Login Modal</h2>
        <form style={{ display: 'grid', gap: 12 }}>
          <input placeholder="Email" />
          <input placeholder="Password" type="password" />
          <button type="submit">Sign in</button>
        </form>
      </div>
    </Modal>
  )
}