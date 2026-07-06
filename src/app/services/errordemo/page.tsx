async function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Demo-only trick: fail once, then succeed on retry
let shouldFailOnce = true;

async function getProfile() {
  await wait(1200);

  if (shouldFailOnce) {
    shouldFailOnce = false;
    // throw new Error("Intentional demo error: failed to load profile.");
  }

  return {
    name: "Shrusti",
    role: "Admin",
    email: "shrusti@example.com",
  };
}

export default async function ErrorDemoPage() {
  const profile = await getProfile();

  return (
    <main>
      <h2>Profile Loaded Successfully</h2>
      <p>Name: {profile.name}</p>
      <p>Role: {profile.role}</p>
      <p>Email: {profile.email}</p>
    </main>
  );
}