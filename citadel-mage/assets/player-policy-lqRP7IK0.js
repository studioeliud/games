(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function i(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=i(e);fetch(e.href,r)}})();const s=`<article class="player-info">
  <h3>게임 운영 및 구매 안내</h3>
  <p>엘리우드 스튜디오가 운영하는 「최후의 성벽의 마법사가 되었다」의 안내입니다. 시행일은 2026년 12월 13일입니다.</p>
  <p>네코랜드에서는 구매 확인창의 큐브 가격으로 결제합니다. 상품 미지급, 중복 결제, 표시와 다른 지급이나 환불 요청은 게임 고객문의에서 접수합니다. 큐브 충전·계정 문제는 네코랜드가 처리합니다. 엘리우드 웹판에는 실제 큐브 결제가 없습니다.</p>
  <p>청약철회는 원칙적으로 계약 내용 수령일 또는 공급이 더 늦으면 공급일부터 7일 이내 신청할 수 있습니다. 제공이 시작된 디지털콘텐츠는 법정 요건을 충족하면 제한될 수 있습니다. 표시·광고 또는 계약 내용과 다르게 제공된 경우 공급일부터 3개월 이내, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 신청할 수 있습니다. 법정대리인 동의 없이 체결한 미성년자의 계약은 법령에 따라 취소할 수 있습니다.</p>
  <p>유료 상품의 혜택이나 가격표를 변경할 때는 적용일과 기존 구매자 처리 기준을 최소 7일 전에 로비와 상점에 공지합니다. 유료 콘텐츠 운영 종료는 최소 30일 전에 첫 화면에 공지하고 플랫폼 약관에 따라 반환 절차를 안내합니다.</p>
  <h3>개인정보 처리방침</h3>
  <p>게임 진행과 설정은 기기에 저장하며, 네코랜드판에서는 플랫폼 저장 기능으로 진행을 동기화합니다. 사이트 데이터 삭제 시 웹판의 진행과 무료 이용권이 사라질 수 있습니다.</p>
  <p><b>랭킹</b> · 전투 검증과 순위 표시에 게임별 플레이어 ID 또는 브라우저 식별값의 해시, 표시 이름, 아바타, 전장·편성·전투 결과와 기록 시각을 사용합니다. 표시 이름, 아바타, 순위와 전적은 공개됩니다. 기록은 랭킹 운영 기간 보유하며 삭제 요청 시 본인 확인 후 삭제합니다.</p>
  <p><b>결제·환불</b> · 상품 지급 확인과 분쟁 처리를 위해 주문·상품·플레이어 식별값, 큐브 금액, 결제·환불 일시와 사유를 보관합니다. 카드번호와 결제 비밀번호는 게임 운영자가 받지 않습니다.</p>
  <p><b>고객문의와 보유기간</b> · 회신 주소와 문의 내용을 접수·처리에 사용합니다. 일반 문의는 처리 목적 달성 후 파기합니다. 법정 보존 대상인 계약·청약철회 및 대금결제·공급 기록은 5년, 소비자 불만·분쟁처리 기록은 3년 보관 후 파기합니다.</p>
  <p><b>외부 서비스</b> · Cloudflare Workers·D1에서 랭킹과 거래 기록을 처리합니다. Discord 운영 채널에는 상품명, 결제·환불 구분, 거래번호, 큐브 금액을 전송합니다. 고객문의는 Google Gmail을 통해 접수합니다. <a href="https://launcher.capital/terms/privacy" target="_blank" rel="noopener">네코랜드 운영사 개인정보 처리방침</a>에서 플랫폼 계정의 처리 기준을 확인할 수 있습니다.</p>
  <p><b>열람·정정·삭제·처리정지</b> · 이용자 또는 법정대리인은 고객문의로 요청할 수 있습니다. 본인 확인 후 처리하고 법령상 보존이 필요한 기록은 사유를 회신합니다. 목적을 다한 전자 기록은 복구할 수 없도록 삭제합니다.</p>
  <p>개인정보 문의 담당 · 엘리우드 스튜디오 고객지원<br><a href="mailto:Studioeliud@gmail.com">Studioeliud@gmail.com</a></p>
</article>
`;export{s as p};
