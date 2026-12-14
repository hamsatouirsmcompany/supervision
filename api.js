async function api(payload) {
  if (!API_URL.startsWith('http')) throw new Error('لم يتم ربط الموقع بجوجل شيت (config.js)');
  let data;
  try {
    // text/plain علشان Apps Script مايحتاجش CORS preflight
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    data = await res.json();
  } catch (e) {
    throw new Error('مشكلة في الاتصال، حاول تاني');
  }
  if (!data.ok) throw new Error(data.error);
  return data;
}
const $ = id => document.getElementById(id);
