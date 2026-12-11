/*
 * 가격·기간·옵션은 여기만 고치면 페이지 전체(구성·가격, 신청 양식)에 반영된다.
 * price·value가 null이면 「가격 준비 중」으로 보이고, 견적은 고른 것의 가격이 다 정해져야 금액을 보여 준다.
 * 아트머그 상품 정보 칸(가격·작업 기간)과 숫자를 맞출 것.
 * 2026-12-03 주인 옵션표로 가격 갱신(큐 #163).
 */
window.TOKPI_CONFIG = {
  revision: 2,
  base: {
    name: '기본 구성',
    items: ['시청자 채팅 1종', '시안 제공'],
    price: 50000,
  },
  /*
   * preview: 켜고 끌 때 미리보기(assets/live/miruru.html)에 넘기는 값.
   * design: true면 미리보기 값이 없어도 위쪽 「디자인 옵션」에 놓인다. preview도 design도 없으면 「그 밖의 옵션」.
   * kind: 'won'은 금액을 더하고, 'percent'는 나머지 합계에 비율을 더한다.
   *   'tier'는 금액 구간 옵션: tiers(구간 시작 금액, 원)마다 value를 더한다. 0원~첫 구간 미만은 기본 카드라 값에 안 들어간다. 처음엔 비워 둔다(나뉜 데 없음).
   *   bounds: 플랫폼에서 고를 수 있는 구간 경계(원). 경계마다 토글이 하나씩 생기고, 켜면 그 금액에서 나뉜다(경계 3개 → 바 네 칸).
   * deadline: 켜면 고른 구성 아래에 보여 줄 마감 문구. 작업 기간은 슬롯에 따라 정해져서 따로 적지 않는다.
   * parent: 이 옵션이 들어가는 상위 옵션. 상위 옵션 아래에 들여 써서 보이고, 켜면 상위 옵션도 켜지고, 상위를 끄면 같이 꺼진다.
   * pair: 같은 값끼리 칸 하나(제목은 아래 pairs)에 묶여 버튼처럼 나란히 놓이고, 하나만 고를 수 있다. short: 그 안에 보일 짧은 이름.
   * info: pair 버튼 이름 옆에 「!」 동그라미 아이콘을 붙이고, 마우스를 올리거나(폰은 탭) 칸 위에 이 안내를 띄운다(CSS만, :hover·:focus).
   *   infoTimeline: 있으면 안내 글 위에 눈금표(가로선·눈금·강조 구간)를 코드로 그린다.
   *   'count'는 개수 옵션: 0부터 max까지 −/+ 로 고르고, value×개수를 더한다. 1개 이상이면 고른 것으로 친다(큐 #249).
 * ask: true면 가격 칸에 「별도 문의」로 보이고, 견적 합계에는 넣지 않고 「+ 별도 문의」만 붙인다.
   * tip: 옵션에 마우스를 올리면 위쪽 말풍선에(폰은 「?」 버튼 팝업에) 띄울 미리보기. 없으면 말풍선을 안 띄운다.
   *   text: 한 줄 설명 · cls: 말풍선에 붙일 class(tip-chat은 폰 팝업에서 채팅 이미지를 좌우로 엇갈려 작게). 이미지가 둘 이상이면 PC 말풍선은 넓어지고 가로로 늘어놓는다 · img: 이미지 주소(여러 장이면 배열) · video: 확장자 뺀 주소(.webm·.mp4·.jpg를 같이 둔다) · html: 직접 그린 HTML
   *   이미지·영상은 assets/tips/ 아래. 지금 것은 assets/live/miruru.html 화면에서 잘라 냈다.
   */
  options: [
    { id: 'cards', label: '구독·후원 카드', preview: 'cards', kind: 'won', value: 40000, tip: { text: '구독·후원이 오면 이런 카드가 떠요', img: ['assets/tips/sub.webp?v=4', 'assets/tips/don.webp?v=4'] } },
    { id: 'anim', label: '구독·후원 카드 애니메이션 추가', preview: 'fx', parent: 'cards', kind: 'won', value: 30000, tip: { text: '카드에 애니메이션을 추가합니다', video: ['assets/tips/fx-v7', 'assets/tips/gold-v2'] } },
    { id: 'tiers', label: '금액별 후원 카드', preview: 'tiers', parent: 'cards', kind: 'tier', ask: true, value: 30000, tiers: [], bounds: [10000, 100000], tip: { text: '구간마다 카드 디자인이 하나씩 늘어요', html: '<div class="tip-tiers"><span class="g0"><b>기본 카드</b>0원~</span><span class="g1"><b>카드 2</b>1만 원~</span><span class="g2"><b>카드 3</b>10만 원~</span></div>' } },
    { id: 'roles', label: '스트리머·구독자 채팅 따로', preview: 'roles', kind: 'won', value: 30000, tip: { cls: 'tip-chat', text: '시청자·스트리머·구독자마다 이름표와 말풍선이 달라요', img: ['assets/tips/viewer.webp?v=3', 'assets/tips/streamer.webp?v=3', 'assets/tips/subchat.webp?v=3'] } },
    { id: 'random', label: '랜덤 요소 추가', preview: 'random', ask: true, tip: { text: '같은 채팅도 올 때마다 조금씩 달라요', html: '<div class="tip-random"><p><b>장식 랜덤</b><span>★</span><span>♥</span><span>✦</span><small>장식 하나당 +1만 원</small></p><p><b>카드 통째로 랜덤·이스터에그</b><span class="wide">가끔 전혀 다른 깜짝 카드가 떠요</span><small>+2~3만 원 선</small></p></div>' } },
    /* 플랫폼 추가: 기본 가격은 방송 플랫폼 1곳 기준. 다른 플랫폼용으로 1곳 더할 때마다 +1만 원(주인 12/11, 큐 #249) */
    { id: 'platform', label: '플랫폼 추가', note: '다른 방송 플랫폼용으로 1곳 더할 때마다', kind: 'count', value: 10000, max: 5 },
    /* 빠른 마감은 두 단계 중 하나만(3일 이내는 주인 12/03 옵션표에서 빠짐) */
    { id: 'rush7', label: '빠른 마감 7일 이내', short: '7일 이내', pair: 'rush', kind: 'percent', value: 100, deadline: '결제일 기준 7일 안에 완성' },
    { id: 'rush14', label: '빠른 마감 14일 이내', short: '14일 이내', pair: 'rush', kind: 'percent', value: 50, deadline: '결제일 기준 14일 안에 완성' },
    { id: 'private', label: '포트폴리오 비공개', short: '비공개', pair: 'portfolio', kind: 'won', value: 40000 },
    /* 미루기를 켜면 신청 양식에 「공개 희망일」 칸이 나온다. info: 이름 옆 「!」 아이콘에 띄울 안내(줄바꿈은 \n) */
    { id: 'delay', label: '포트폴리오 미루기', short: '미루기', pair: 'portfolio', kind: 'won', value: 20000,
      info: '작업 마감 예정일 기준으로 60일까지는 미루기 옵션 추가 없이 미루기 가능.\n마감 예정일보다 빨리 작업이 완료되어도 미루기는 마감 예정일 기준으로 계산.',
      /* 눈금표: 눈금 이름(at: 줄 위 위치 %)과 강조 구간(from~to %, 위에 label). 글 위에 그림으로 보인다 */
      infoTimeline: { ticks: [{ at: 0, label: '주문 날짜' }, { at: 30, label: '작업 완료', soft: true }, { at: 55, label: '예상 마감일' }, { at: 100, label: '미루기 무료 기간' }], span: { from: 55, to: 100, label: '60일' } } },
  ],
  /* pair로 묶인 칸의 제목 */
  pairs: { rush: '빠른 마감', portfolio: '포트폴리오' },
  /*
   * promo: 기간 한정 할인. month(한국 시간 기준 그달)에만 켜진다. 지나면 저절로 사라지니 지울 필요는 없다.
   * percent만큼 예상 견적 합계(빠른 마감 포함)를 깎고, 첫 화면 띠·기본 구성·견적·신청 양식·그달 슬롯에 할인 표시를 붙인다.
   * null이면 할인 표시를 모두 끈다. ?promo=1을 붙이면 기간과 상관없이 켜서 볼 수 있다.
   */
  /* 11월 샘플가 20% 할인은 끝나서 껐다(주인 2026-11-09). 다시 하려면 { month, percent, tag, title, note }를 넣는다. */
  promo: null,
  /*
   * credits: 미리보기 갤러리 카드(index.html data-bg) 아래에 붙는 버튜버 정보.
   * name만 있으면 이름만, x(트위터 주소)가 있으면 누르면 새 탭으로 열린다. avatar는 assets/ 아래 정사각형 이미지(없으면 생략).
   * 항목이 없는 카드는 빈 줄로 높이만 맞춘다.
   */
  credits: {
    witch: { name: '할로윈 이벤트', x: null, avatar: null },
    ghost: { name: '할로윈 이벤트', x: null, avatar: null },
    miruru: { name: '시로우미 미루루님', x: null, avatar: null },
    myuchalin: { name: '슈엘 에버린님', x: null, avatar: null }, // 뮤차린: 트위터는 주인이 나중에 넣음
    lilith: { name: '베니 리리스님', x: null, avatar: null }, // 리리스: 트위터는 주인이 나중에 넣음
    t0day: { name: '오늘이라네님', x: null, avatar: null }, // t0day: 트위터는 주인이 나중에 넣음
    godo: { name: '마누님', x: null, avatar: null }, // 고도: 트위터는 주인이 나중에 넣음
    tsukinekibi: { name: '츠키네 키비님', x: null, avatar: null }, // 츠키네키비: 트위터는 주인이 나중에 넣음
    caelavane: { name: '카엘라 베인님', x: null, avatar: null }, // 카엘라: 트위터는 주인이 나중에 넣음
  },
  /*
   * 슬롯: 구글 시트 「공개」 탭을 웹에 CSV로 게시한 주소(파일 > 공유 > 웹에 게시 > 공개 탭 · CSV).
   * 칸: 월(2026-11) | 전체 | 예약 | 상태(열림·마감·오픈 예정·휴식) | 안내. 틀은 sheets/slots-public.csv.
   * csvUrl이 null이면 슬롯 칸을 숨긴다. 주소 뒤에 ?slots=demo(열린 달 있음)·?slots=full(다 마감)을 붙이면 시트 대신 demo 값으로 미리 본다.
   */
  slots: {
    csvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTRfOQZAUdLV_YBIPJfDo_mSihbFFUB9Y6ku3_BXrHWapuYBOV1KFnE-m7u4C6RfoCQcHszPV9UZftb/pub?gid=853614306&single=true&output=csv',
    months: 3,
    demo: [
      ['2026-11', 5, 5, '열림', ''],
      ['2026-12', 5, 2, '열림', ''],
      ['2027-01', 5, 0, '오픈 예정', '12월 15일 오픈'],
    ],
    /* ?slots=full: 열린 달 없음 */
    demoFull: [
      ['2026-12', 5, 5, '마감', ''],
      ['2027-01', 5, 5, '마감', ''],
      ['2027-02', 5, 0, '오픈 예정', '1월 15일 오픈'],
    ],
  },
  /*
   * 빠른 마감(큐 #238·#239·#240): 일반 슬롯과 따로 세는 별도 칸. 달 구분 없이 상시 칸 하나(주문 툴에서 칸 수, 지금 2칸).
   * 슬롯 칸 위에 띠 하나(모바일은 카드 하나)로 「남은 n/2」를 보인다. 빠른 마감 주문이 납품·완료되면 칸이 빈다.
   * 주문 툴이 시트 「빠른 마감」 탭을 1분마다 맞춘다. 한 줄: 전체 | 사용 중 | 남음 | 상태(받는 중·마감).
   * csvUrl: 그 탭을 웹에 CSV로 게시한 주소(「공개」와 같은 게시 주소, gid만 다름). 못 읽으면 칸을 숨긴다.
   * 추가 금액·기간은 위 options의 rush7·rush14(견적 계산기)를 따른다 — 여기서 따로 적지 않는다.
   * ?fast=demo(1자리 남음)·?fast=full(다 참)을 붙이면 시트 대신 demo 값으로 미리 본다.
   */
  fast: {
    csvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTRfOQZAUdLV_YBIPJfDo_mSihbFFUB9Y6ku3_BXrHWapuYBOV1KFnE-m7u4C6RfoCQcHszPV9UZftb/pub?gid=12303355&single=true&output=csv',
    demo: [
      [2, 1, 1, '받는 중'],
    ],
    /* ?fast=full: 빠른 마감도 다 참 */
    demoFull: [
      [2, 2, 0, '마감'],
    ],
  },
};
