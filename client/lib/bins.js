const api = 'https://webhook-tester-production-5c77.up.railway.app';

export async function loadBins(user, signal) {
  const sync = await fetch(`${api}/user/sync`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      clerkId: user.id,
      email: user.primaryEmailAddress?.emailAddress,
      name: user.fullName || user.firstName || 'User',
    }),
    signal,
  });
  if (!sync.ok) throw new Error('Could not sync your account.');

  const response = await fetch(`${api}/bin/user/${user.id}`, { signal });
  if (!response.ok) throw new Error('Could not load your bins.');
  const bins = await response.json();
  if (!Array.isArray(bins)) throw new Error('Invalid bin list.');
  return bins;
}

export async function createUserBin(clerkId) {
  const response = await fetch(`${api}/bin/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ clerkId }),
  });
  if (!response.ok) throw new Error('Could not create a bin.');
  return response.json();
}
