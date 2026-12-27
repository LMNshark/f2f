/** Turns a site path such as "/work/" into a link that also works when the
    site is published in a subfolder, as on lmnshark.github.io/f2f/. */
export function url(path: string): string {
  return path.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + path : path;
}
