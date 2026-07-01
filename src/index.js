const STORE_NAME = "SKT 제휴카드 발급 바로가기";
const CONTACT_NUMBER = "010-8335-7577";

const CARDS = [
  ["신한카드", "신한 T라이트 카드", "T라이트", "https://www.shinhancard.com/pconts/html/card/apply/credit/1196330_2207.html"],
  ["신한카드", "신한 파인애플 카드", "T라이트", "https://www.shinhancard.com/pconts/html/card/apply/credit/1195357_2207.html"],
  ["KB국민카드", "국민 T라이트카드", "T라이트", "https://m.kbcard.com/CRD/DVIEW/MCAMCXHIACRC0002?mainCC=b&allianceCode=01506"],
  ["롯데카드", "롯데 T라이트카드", "T라이트", "https://m.lottecard.co.kr/spa/card/cards/credit/catalog/card-detail?vtCdKndC=P14443-A14443"],
  ["우리카드", "우리 T라이트카드", "T라이트", "https://m.wooricard.com/dcmw/yh1/crd/crd01/M1CRD101S02.do?recomNo=103749"],
  ["삼성카드", "삼성 T라이트카드", "T라이트", "https://www.samsungcard.com/home/card/cardinfo/PGHPPCCCardCardinfoDetails001?code=AAP1613"],
  ["현대카드", "현대 T라이트카드", "T라이트", "https://www.hyundaicard.com/cpc/cr/CPCCR0201_01.hc?cardwcd=MSKTE3#cardDetailHash"],
  ["현대카드", "현대 요금할인 카드", "요금할인", "https://www.hyundaicard.com/cpc/cr/CPCCR0201_01.hc?cardWcd=MSKTE3TP#cardDetailHash"],
  ["삼성카드", "삼성 요금할인 카드", "요금할인", "https://www.samsungcard.com/home/card/cardinfo/PGHPPCCCardCardinfoDetails001?code=AAP1752"]
];

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/go") {
      const index = Number(url.searchParams.get("i"));
      const card = CARDS[index];
      if (!card) return new Response("잘못된 링크입니다.", { status: 404 });
      return Response.redirect(card[3], 302);
    }

    const cardsHtml = CARDS.map((card, index) => `
      <a class="card-link" href="/go?i=${index}" rel="noopener">
        <div class="left">
          <span class="issuer">${escapeHtml(card[0])}</span>
          <strong>${escapeHtml(card[1])}</strong>
        </div>
        <span class="tag">${escapeHtml(card[2])}</span>
      </a>
    `).join("");

    const html = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(STORE_NAME)}</title>
  <style>
    :root { --bg:#f8fafc; --card:#fff; --text:#111827; --muted:#6b7280; --border:#e5e7eb; --blue:#2563eb; --blue2:#eff6ff; --green:#059669; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:-apple-system,BlinkMacSystemFont,"SamsungOne","Noto Sans KR","Apple SD Gothic Neo",sans-serif; background:radial-gradient(circle at top,#e0f2fe 0,#f8fafc 40%,#f8fafc 100%); color:var(--text); line-height:1.5; }
    .wrap { max-width:560px; margin:0 auto; min-height:100vh; padding:24px 16px 30px; }
    .hero { background:var(--card); border:1px solid var(--border); border-radius:26px; padding:24px 20px 20px; box-shadow:0 16px 36px rgba(15,23,42,.08); margin-bottom:14px; }
    .badge { display:inline-flex; padding:6px 10px; border-radius:999px; background:var(--blue2); color:#1d4ed8; font-size:13px; font-weight:800; margin-bottom:12px; }
    h1 { margin:0 0 8px; font-size:25px; letter-spacing:-.05em; line-height:1.25; }
    .lead { margin:0; color:var(--muted); font-size:15px; }
    .notice { background:#fffbeb; border:1px solid #fde68a; border-radius:18px; padding:14px; margin:14px 0; font-size:13px; color:#78350f; }
    .list { display:grid; gap:10px; margin-top:14px; }
    .card-link { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:16px 15px; min-height:72px; background:var(--card); border:1px solid var(--border); border-radius:18px; text-decoration:none; color:var(--text); box-shadow:0 8px 22px rgba(15,23,42,.05); }
    .card-link:active { transform:scale(.99); }
    .left { min-width:0; }
    .issuer { display:block; color:var(--muted); font-size:13px; margin-bottom:2px; }
    strong { display:block; font-size:17px; letter-spacing:-.035em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .tag { flex:0 0 auto; padding:6px 9px; border-radius:999px; background:#ecfdf5; color:var(--green); font-size:12px; font-weight:800; }
    .footer { margin-top:16px; padding:16px; border-radius:18px; background:rgba(255,255,255,.72); border:1px solid var(--border); color:var(--muted); font-size:12px; }
    .footer b { color:var(--text); }
  </style>
</head>
<body>
  <main class="wrap">
    <section class="hero">
      <div class="badge">SKT 제휴카드</div>
      <h1>카드사별 발급 링크를<br>한 번에 확인하세요</h1>
      <p class="lead">원하시는 카드사를 선택하면 공식 신청 페이지로 이동합니다.</p>
    </section>
    <section class="notice">카드 발급 전 카드사별 전월 실적, 자동이체, 할인 조건, 연회비, 발급 가능 여부를 꼭 확인해주세요.</section>
    <section class="list">${cardsHtml}</section>
    <section class="footer"><b>문의번호: ${escapeHtml(CONTACT_NUMBER)}</b><br>본 페이지는 카드사 신청 페이지로 연결하는 링크 모음입니다. 카드 혜택과 조건은 각 카드사 신청 페이지 기준으로 확인해주세요.</section>
  </main>
</body>
</html>`;

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
      }
    });
  }
};

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
