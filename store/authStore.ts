import { AuthStore } from "@/types";
import { create } from "zustand";

const useAuthStore = create<AuthStore>()(
  // persist(
    (set) => ({
      user: null,
      authStatus: "loading",
      message: {
        type: null,
        content: null,
      },
      login: async (email: string, password: string) => {
        // TODO: implement login API call
      },
      register: async (email: string, password: string, name: string) => {
        // TODO: implement registration API call
      },
      logout: async () => {
        // TODO: implement logout API call
      },
      updatedAuthStatus: (status) => set({ authStatus: status }),
    }),
  //   {
  //     name: "auth-storage",
  //     storage: createJSONStorage(() => AsyncStorage),
  //   }
  // )
);

export default useAuthStore;