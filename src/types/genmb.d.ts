export type GenMBUser = { id: string; email: string; name: string; picture: string }

declare global {
  interface Window {
    genmb: {
      auth: {
        ready: () => Promise<void>
        signIn: (options?: { loginHint?: string }) => Promise<GenMBUser | null>
        sendMagicLink: (email: string) => Promise<{ success: boolean; data: unknown }>
        signUp: (email: string, password: string, name?: string) => Promise<{ success: boolean; data: unknown }>
        verifySignUp: (email: string, code: string) => Promise<GenMBUser | null>
        signInWithPassword: (email: string, password: string) => Promise<GenMBUser | null>
        requestPasswordReset: (email: string) => Promise<void>
        confirmPasswordReset: (email: string, code: string, newPassword: string) => Promise<{ success: boolean; data: unknown }>
        signOut: () => Promise<void>
        getUser: () => GenMBUser | null
        isAuthenticated: () => boolean
        onAuthStateChange: (callback: (user: GenMBUser | null) => void) => () => void
      }
      kv: {
        get: (key: string) => Promise<unknown | null>
        set: (key: string, value: unknown) => Promise<void>
        delete: (key: string) => Promise<{ deleted: boolean }>
        list: (prefix: string) => Promise<{ data: Array<{ key: string; value: unknown }>; total: number }>
        increment: (key: string, by?: number) => Promise<number>
      }
      realtime: {
        subscribe: (channel: string, onMessage: (message: unknown) => void) => () => void
        publish: (channel: string, payload: unknown) => Promise<{ sent: boolean }>
      }
    }
  }
}
