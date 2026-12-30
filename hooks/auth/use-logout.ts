import { clearClientAuthStorage } from "@/lib/auth-client";
import { cartKeys, userKeys } from "@/lib/react-query/query-keys";
import { $http, removeAccessTokenFromHttpInstance } from "@/lib/http";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);

  const logout = useCallback(async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      await $http.post("/auth/logout");

      await fetch("/api/auth/session", {
        method: "DELETE",
        credentials: "include",
      });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      removeAccessTokenFromHttpInstance();
      clearClientAuthStorage();

      queryClient.setQueryData(userKeys.me, null);
      await queryClient.invalidateQueries({ queryKey: userKeys.me });
      queryClient.removeQueries({ queryKey: userKeys.me });
      queryClient.removeQueries({ queryKey: cartKeys.all });

      router.push("/sign-in");
      router.refresh();

      setIsLoading(false);
    }
  }, [isLoading, queryClient, router]);

  return { logout, isLoading };
};
