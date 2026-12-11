const HTML_SUFFIX = /(?:\/?index)?\.html$/;

export const canonicalUrl = (pathname: string, site: URL | undefined) =>
  new URL(pathname.replace(HTML_SUFFIX, "") || "/", site);
