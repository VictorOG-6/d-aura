const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const USER_DISPLAY_KEY = "user_display";
export const AUTH_STORAGE_EVENT = "auth-storage-updated";

export function getAccessTokenSnapshot(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(ACCESS_TOKEN_KEY) ?? "";
}

export function subscribeToAccessToken(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => undefined;

  window.addEventListener(AUTH_STORAGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener(AUTH_STORAGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function notifyAuthStorageChange() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_STORAGE_EVENT));
}

export function clearClientAuthStorage() {
  if (typeof window === "undefined") return;

  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(USER_DISPLAY_KEY);
  notifyAuthStorageChange();
}