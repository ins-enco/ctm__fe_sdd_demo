export interface DemoUser {
  email: string
  firstName: string
  lastName: string
  initials: string
}

export const DEMO_USER: Readonly<DemoUser> = {
  email: 'demo@ctm.com',
  firstName: 'Christina',
  lastName: 'Sommer',
  initials: 'CS',
}

const DEMO_PASSWORD = 'Demo1234'

/**
 * Authenticates against hardcoded demo credentials.
 * Returns the DemoUser on success, null on failure.
 * Never throws — resolves to null for any invalid input.
 */
export async function authenticate(
  email: string,
  password: string,
): Promise<DemoUser | null> {
  if (
    email.trim().toLowerCase() === DEMO_USER.email &&
    password === DEMO_PASSWORD
  ) {
    return DEMO_USER
  }
  return null
}
