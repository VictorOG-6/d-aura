import {
  getAuthPayload,
  storeAuthToken,
  validateToken,
  type AuthPayload,
} from "@/lib/auth";
import { notifyAuthStorageChange } from "@/lib/auth-client";
import { addAccessTokenToHttpInstance } from "@/lib/http";

export async function completeOAuthSession(
  accessToken: string,
  refreshToken: string,
): Promise<void> {
  validateToken(accessToken);
  validateToken(refreshToken);

  await storeAuthToken(accessToken, refreshToken);

  sessionStorage.setItem("access_token", accessToken);
  sessionStorage.setItem("refresh_token", refreshToken);

  addAccessTokenToHttpInstance(accessToken);
  notifyAuthStorageChange();
}

export async function completeAuthSession(
  response: Parameters<typeof getAuthPayload>[0],
): Promise<AuthPayload> {
  const payload = getAuthPayload(response);

  validateToken(payload.access_token);
  validateToken(payload.refresh_token);

  await storeAuthToken(payload.access_token, payload.refresh_token);

  sessionStorage.setItem("access_token", payload.access_token);
  sessionStorage.setItem("refresh_token", payload.refresh_token);

  addAccessTokenToHttpInstance(payload.access_token);
  notifyAuthStorageChange();

  return payload;
}