const ALLOWED_ORIGIN_RE = /^(?:https:\/\/baekbeom99-dotcom\.github\.io|http:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?)$/;

function buildCorsHeaders(origin) {
  const allowedOrigin = origin && ALLOWED_ORIGIN_RE.test(origin)
    ? origin
    : "https://baekbeom99-dotcom.github.io";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function jsonResponse(payload, status, corsHeaders) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders
    }
  });
}

function hexToBytes(hex) {
  if (typeof hex !== "string" || !/^[0-9a-f]{64}$/i.test(hex.trim())) {
    return null;
  }
  const normalized = hex.trim().toLowerCase();
  const bytes = new Uint8Array(32);
  for (let i = 0; i < 32; i += 1) {
    bytes[i] = parseInt(normalized.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

async function verifyPasscode(passcode, expectedSha256Hex) {
  const expectedBytes = hexToBytes(expectedSha256Hex);
  if (!expectedBytes || typeof passcode !== "string" || !passcode) {
    return false;
  }
  const encoded = new TextEncoder().encode(passcode);
  const digestBuffer = await crypto.subtle.digest("SHA-256", encoded);
  const actualBytes = new Uint8Array(digestBuffer);
  return crypto.subtle.timingSafeEqual(actualBytes, expectedBytes);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = buildCorsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (origin && !ALLOWED_ORIGIN_RE.test(origin)) {
      return jsonResponse({ error: "허용되지 않은 요청 출처입니다." }, 403, corsHeaders);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method Not Allowed" }, 405, corsHeaders);
    }

    let body;
    try {
      const text = await request.text();
      if (text.length > 1024) {
        return jsonResponse({ error: "요청 크기가 너무 큽니다." }, 413, corsHeaders);
      }
      body = JSON.parse(text);
    } catch (_err) {
      return jsonResponse({ error: "올바른 JSON 요청이 아닙니다." }, 400, corsHeaders);
    }

    const passcode = body && typeof body.passcode === "string" ? body.passcode : "";
    const isValid = await verifyPasscode(passcode, env.ADMIN_PASSCODE_SHA256);
    if (!isValid) {
      return jsonResponse({ error: "비밀번호가 올바르지 않습니다." }, 401, corsHeaders);
    }

    if (!env.FIREBASE_API_KEY || !env.FIREBASE_ADMIN_EMAIL || !env.FIREBASE_ADMIN_PASSWORD) {
      return jsonResponse({ error: "인증 서버 설정이 완료되지 않았습니다." }, 500, corsHeaders);
    }

    const endpoint =
      "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" +
      encodeURIComponent(env.FIREBASE_API_KEY);

    const fbRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: env.FIREBASE_ADMIN_EMAIL,
        password: env.FIREBASE_ADMIN_PASSWORD,
        returnSecureToken: true
      })
    });

    const fbData = await fbRes.json().catch(() => null);
    if (!fbRes.ok || !fbData || !fbData.idToken) {
      return jsonResponse({ error: "저장소 인증 토큰 발급에 실패했습니다." }, 502, corsHeaders);
    }

    return jsonResponse(
      {
        email: fbData.email || env.FIREBASE_ADMIN_EMAIL,
        uid: fbData.localId || "",
        idToken: fbData.idToken,
        refreshToken: fbData.refreshToken || "",
        expiresIn: Number(fbData.expiresIn) || 3600
      },
      200,
      corsHeaders
    );
  }
};
