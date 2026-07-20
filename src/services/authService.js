// Authentication seam for a future backend/provider integration.
export const authService = {
  async signIn() { throw new Error('Authentication is not connected yet.') },
  async signOut() { return true },
  async getCurrentUser() { return null },
}
