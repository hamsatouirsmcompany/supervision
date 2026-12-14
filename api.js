async function api(payload) {
  if (!API_URL.startsWith('http')) throw new Error('لم يتم ربط الموقع بجوجل شيت (config.js)');
  // لو النت أو جوجل اتأخروا، يعيد المحاولة لوحده (الإجابة مابتتسجلش مرتين)
  const tries = ['start', 'answer', 'adminList', 'adminDetails'].includes(payload.action) ? 3 : 1;
  for (let n = 1; ; n++) {
    let data;
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 35000);
    try {
      // text/plain علشان Apps Script مايحتاجش CORS preflight
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
        signal: stop.signal
      });
      data = await res.json();
    } catch (e) {
      if (n >= tries) throw new Error('مشكلة في الاتصال، حاول تاني');
    } finally {
      clearTimeout(timer);
    }
    if (data && data.ok) return data;
    if (data && (!data.busy || n >= tries)) throw new Error(data.error);
    await new Promise(r => setTimeout(r, n * 1500));
  }
}
const $ = id => document.getElementById(id);
