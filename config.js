const API_URL = 'https://script.google.com/macros/s/AKfycbxnRj0y_mgOatN1qMqCsbNluuWNu47L4FGfUxUU2t6_PTgMtJcGDQIEgE9tuHxBCa9nOw/exec';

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
