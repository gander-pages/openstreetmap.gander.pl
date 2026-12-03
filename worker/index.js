// The Medama tracker has no domain filter, so only production hostnames get it.
const OWN_HOSTS = new Set(['openstreetmap.gander.pl']);

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const { hostname } = new URL(request.url);

    if (!env.MEDAMA_SRC || !OWN_HOSTS.has(hostname) || !response.headers.get('Content-Type')?.includes('text/html')) {
      return response;
    }

    return new HTMLRewriter()
      .on('head', {
        element: (head) => head.append(`<script defer src="${env.MEDAMA_SRC}"></script>`, { html: true }),
      })
      .transform(response);
  },
};
