import 'server-only';

export type DemoUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
};

export async function getDemoUser() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/1', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch user');
  }

  return res.json() as Promise<DemoUser>;
}