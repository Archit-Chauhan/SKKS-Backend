/**
 * Fire the Next.js on-demand revalidation webhook so the statically generated
 * public site regenerates immediately after a publish. Best-effort: failures
 * are logged but never block the publish response.
 */
async function triggerRevalidate() {
  const base = (process.env.CLIENT_URL || '').replace(/\/$/, '');
  const secret = process.env.REVALIDATE_SECRET;

  if (!base || !secret) {
    console.warn('[revalidate] CLIENT_URL or REVALIDATE_SECRET not set — skipping revalidation.');
    return { ok: false, skipped: true };
  }

  try {
    const res = await fetch(`${base}/api/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret }),
    });
    console.log(`[revalidate] POST ${base}/api/revalidate -> ${res.status}`);
    return { ok: res.ok, status: res.status };
  } catch (err) {
    console.error('[revalidate] failed:', err.message);
    return { ok: false, error: err.message };
  }
}

module.exports = { triggerRevalidate };
