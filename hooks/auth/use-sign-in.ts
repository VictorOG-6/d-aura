"use client";

import { completeAuthSession } from "@/lib/auth-session";
import processError from "@/lib/error";
import { $http } from "@/lib/http";
import { userKeys } from "@/lib/react-query/query-keys";
import type { AuthPayload } from "@/lib/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";

export type SignInInput = {
  username: string;
  password: string;
};

type AuthApiResponse = AuthPayload | { data?: AuthPayload };

export function useSignIn() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SignInInput) => {
      const { data } = await $http.post<AuthApiResponse>("/auth/login", input);
      return completeAuthSession(data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.me });
    },
    onError: (error: AxiosError) => {
      processError(error);
    },
  });
}