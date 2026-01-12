// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// const useAuthStore = create(
//   persist(
//     (set) => ({
//       user: null,
//       token: null,
//       isAuthenticated: false,
//       hasHydrated: false,

//       login: (user, token) =>
//         set({
//           user,
//           token,
//           isAuthenticated: true,
//         }),

//       logout: () =>
//         set({
//           user: null,
//           token: null,
//           isAuthenticated: false,
//         }),
//     }),
//     {
//       name: "auth-storage",
//     //   onRehydrateStorage: () => () => {
//     //     set({ hasHydrated: true });
//     //     console.log("✅ Zustand hydrated");
//     //   },
//     }
//   )
// );

// export default useAuthStore;

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      tokenType: null,
      isAuthenticated: false,

      login: (user, token, tokenType) => {
        set({
          user,
          token,
          tokenType,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({
          user: null,
          token: null,
          tokenType: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "auth-storage",
    //   storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export default useAuthStore;
