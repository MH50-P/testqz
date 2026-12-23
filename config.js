const API_URL = 'https://script.google.com/macros/s/AKfycbxVYlJM5tcHN4HcPfCtzgRBD63-sGnixLps4Ng8TwhwJnbACWKXnap5xYa_QsvqhyXzaQ/exec';

async function api(data) {
  for (let t = 0; ; t++) {
    try {
      const r = await fetch(API_URL, {method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(data)});
      return await r.json();
    } catch (e) {
      if (t === 2) return {error:'ماكو اتصال، تأكد من النت وحاول مرة ثانية'};
      await new Promise(s => setTimeout(s, 1500));
    }
  }
}
