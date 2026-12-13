import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/**
 * The visitor's local date as YYYY-MM-DD, or "" while prerendering. Reading the
 * clock on the server would bake the build date into the static page.
 */
export function useToday() {
  return useSyncExternalStore(subscribe, localToday, () => "");
}
