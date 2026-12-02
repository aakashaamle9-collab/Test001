export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    });
  }

  const target = new URL("https://github.com/login/oauth/access_token");
  const params = new URLSearchParams();
  params.set("client_id", env.GITHUB_CLIENT_ID || "");
  params.set("client_secret", env.GITHUB_CLIENT_SECRET || "");
  params.set("code", url.searchParams.get("code") || "");
  params.set("redirect_uri", `${url.origin}/admin/`);

  const response = await fetch(target, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const data = await response.json();
  return new Response(JSON.stringify(data), {
    status: response.status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
