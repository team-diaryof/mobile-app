export type User = {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

export type AuthStore = {
  user: User | null;
  authStatus: "loading" | "authenticated" | "unauthenticated" ;
  message: {
    type: "success" | "error" | null;
    content: string | null;
  };
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updatedAuthStatus: (status: 'loading' | 'authenticated' | 'unauthenticated') => void;
};
