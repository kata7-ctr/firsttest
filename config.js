// 구글 앱스 스크립트를 배포하고 받은 웹 앱 주소(…/exec)를 따옴표 안에 붙여 넣으세요.
const API_URL = "https://script.google.com/macros/s/AKfycbxRpSkVJUBaLhZT-ZWRXyTyWTLTa3WbQHlmszwcU9FcY1BZnW_ICReIqqCAoPSdjbNkfw/exec";


// ↓ 아래는 고치지 않아도 됩니다.
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
// 한 반이 동시에 접속하면 구글이 잠깐 거절할 수 있어, 간격을 두고 다시 시도합니다.
async function api(a, data = {}) {
  if (!API_URL) throw new Error("config.js에 웹 앱 주소를 아직 넣지 않았어요.");
  for (let i = 0; ; i++) {
    let r;
    try {
      r = await (await fetch(API_URL, { method: "POST", body: JSON.stringify({ a, ...data }) })).json();
    } catch (e) {
      if (i >= 5) throw new Error("연결이 되지 않아요. 인터넷을 확인하고 다시 눌러 주세요.");
      await new Promise(f => setTimeout(f, 1000 * (i + 1) + Math.random() * 2000));
      continue;
    }
    if (r.error) throw new Error(r.error);
    return r;
  }
}
