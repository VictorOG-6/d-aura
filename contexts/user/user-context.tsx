"use client";

import {
  getAccessTokenSnapshot,
  subscribeToAccessToken,
} from "@/lib/auth-client";
import { createContext, useContext, useSyncExternalStore } from "react";

import { useCurrentUser } from "@/hooks/user/use-current-user";
import { User } from "@/types";

type UserContextType = {
  user: User | null | undefined;
  isUserLoading: boolean;
};

const UserContext = createContext({} as UserContextType);

export const useUserContext = () => {
  const ctx = useContext(UserContext);

  if (!ctx) {
    throw new Error("[useUserContext] must be used within a UserProvider");
  }

  return ctx;
};

// migrate user request to react-query
const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const accessToken = useSyncExternalStore(
    subscribeToAccessToken,
    getAccessTokenSnapshot,
    () => "",
  );
  const { data, isPending, isFetching } = useCurrentUser();
  const isAuthenticated = Boolean(accessToken);

  return (
    <UserContext.Provider
      value={{
        user: isAuthenticated ? (data ?? undefined) : null,
        isUserLoading: isAuthenticated && (isPending || isFetching),
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
