/*
 * 아트머그 상품 페이지(부모)에서 도는 스크립트. PC·모바일 커스텀 메뉴 칸에 <script src>로 넣는다.
 * - 본문 「내용 더 보기」 접힘을 풀고 버튼을 없앤다.
 * - tokpi iframe이 보내는 높이로 iframe 크기를 맞춘다.
 * - iframe 안 메뉴를 누르면 부모 페이지를 그 위치로 스크롤한다.
 * - 부모 스크롤 위치를 iframe에 알려 iframe 안 메뉴가 화면 위에 붙어 있게 한다.
 */
(function () {
  if (window.__tokpiArtmug) return;
  window.__tokpiArtmug = true;

  var ORIGIN = 'https://kwakori.github.io';
  var SOURCE = 'tokpi-artmug';
  var PARENT_SOURCE = 'tokpi-artmug-parent';
  var MIN_HEIGHT = 700;
  var lastHeight = 0;

  function getIframe() {
    return document.querySelector('[name="am-root"] iframe');
  }

  function injectStyle() {
    if (document.getElementById('tokpi-artmug-style')) return;
    var style = document.createElement('style');
    style.id = 'tokpi-artmug-style';
    style.textContent =
      '[name="am-root"]{text-align:start!important;padding:0!important;margin:0!important;line-height:normal!important;}' +
      '[name="am-root"] [name="stage"]{width:100%;overflow:visible;}' +
      '[name="am-root"] [name="fallback"]{display:none!important;}' +
      '[name="am-root"] iframe{display:block!important;width:100%!important;max-width:1180px;min-height:' + MIN_HEIGHT + 'px;margin:0 auto!important;border:0!important;overflow:hidden;}' +
      '.detailinfo.showstep1,.detailinfo,.detailinfo .showcontent{max-height:none!important;overflow:visible!important;}' +
      '.btn_open_btn,.btn_open,.btn_close{display:none!important;}';
    (document.head || document.documentElement).appendChild(style);
  }

  /* 우측 작가 프로필·상세 옵션·가격 옵션·문의/주문 버튼을 상세페이지 톤으로(큐 #243).
   * 아트머그 기본 요소를 덮어쓴다. html에 tokpi-host 클래스를 붙여 그 아래만 바꾼다.
   * PC: #rightInfo 안 #profile·#goodsInfo·#goodsOrder. 모바일(/m/): #writerInfo·#select_option·#goodsInfo.
   * 아트머그 편집기가 백슬래시를 지우므로 이 파일에도 백슬래시를 쓰지 않는다. */
  var HOST_FONTS = [
    'https://fonts.googleapis.com/css2?family=Bagel+Fat+One&display=swap',
    'https://cdn.jsdelivr.net/gh/fonts-archive/Paperlogy/Paperlogy.css'
  ];
  var INK = '#1b1530', PAPER = '#fffdf6', CREAM = '#fff7e8', YELLOW = '#ffd23f', LILAC = '#c7b3f7', LILAC_BG = '#e8defa', ORANGE = '#ff7a1a', ORANGE_DEEP = '#e8650a', MUTED = '#3d3456', DASH = '#d8ccf2';
  var DISPLAY = "'Bagel Fat One','Paperlogy',sans-serif";
  var BODY = "'Paperlogy','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  var H = 'html.tokpi-host ';
  var HOST_CSS = [
    /* 공통: 카드 */
    H + '#rightInfo #profile,' + H + '#rightInfo #goodsInfo,' + H + '#rightInfo #goodsOrder{background:' + PAPER + '!important;border:3px solid ' + INK + '!important;border-radius:18px!important;box-shadow:5px 5px 0 ' + INK + '!important;width:auto!important;margin:0 5px 18px 0!important;font-family:' + BODY + '!important;color:' + INK + '!important;box-sizing:border-box!important;}',
    H + '#rightInfo #goodsInfo,' + H + '#rightInfo #goodsOrder{overflow:visible!important;}',
    /* 카드 안쪽 흰 사각 바탕이 둥근 모서리 밖으로 비치지 않게 */
    H + '#rightInfo #goodsInfo>ul,' + H + '#rightInfo #goodsOrder>ul{background:transparent!important;border:0!important;}',
    /* 카드 제목 바: 진한 남색 + 노랑 글자 */
    H + '#rightInfo #goodsInfo>.head,' + H + '#rightInfo #goodsOrder>.head{background:' + INK + '!important;color:' + YELLOW + '!important;font-family:' + DISPLAY + '!important;font-weight:400!important;font-size:19px!important;letter-spacing:.02em;border-radius:12px!important;border:0!important;margin:8px 8px 0!important;width:auto!important;height:48px!important;line-height:48px!important;box-sizing:border-box!important;}',
    /* PC 프로필 */
    H + '#rightInfo #profile .round_face{border:3px solid ' + INK + '!important;border-radius:50%!important;box-shadow:4px 4px 0 ' + YELLOW + '!important;background-color:' + CREAM + '!important;box-sizing:border-box!important;}',
    H + '#rightInfo #profile .nic_name,' + H + '#rightInfo #profile .nic_name a{font-family:' + DISPLAY + '!important;font-weight:400!important;font-size:22px!important;color:' + INK + '!important;}',
    H + '#rightInfo #profile .brief{color:' + MUTED + '!important;font-family:' + BODY + '!important;}',
    /* 진행 건수·패널티: 크림 칩 두 개를 한 줄로, 숫자만 노랑 알약(큐 #265) */
    H + '#rightInfo #profile .after{display:flex!important;flex-wrap:wrap;justify-content:center;gap:8px;margin:14px 16px 0!important;padding:0!important;float:none!important;width:auto!important;}',
    H + '#rightInfo #profile .after>div{display:inline-flex!important;align-items:center;gap:5px;background:' + CREAM + '!important;border:2px solid ' + INK + '!important;border-radius:999px!important;padding:5px 12px 5px 6px!important;font-family:' + BODY + '!important;font-size:13px!important;font-weight:600!important;line-height:1.2!important;color:' + INK + '!important;white-space:nowrap;box-sizing:border-box!important;margin:0!important;float:none!important;clear:none!important;}',
    /* 패널티 칩은 글자로 시작: 왼쪽도 12px로 좌우 같게(큐 #266) */
    H + '#rightInfo #profile .after>div:not(.orange){padding-left:12px!important;}',
    H + '#rightInfo #profile .after>div b{display:block!important;min-width:22px;padding:5.5px 6px 5px!important;letter-spacing:0!important;text-box:trim-both cap alphabetic;border-radius:999px!important;background:' + YELLOW + '!important;border:1.5px solid ' + INK + '!important;color:' + INK + '!important;font-family:' + BODY + '!important;font-weight:800!important;font-size:13px!important;line-height:1!important;text-align:center;box-sizing:border-box!important;}',
    '@supports not (text-box:trim-both cap alphabetic){' + H + '#rightInfo #profile .after>div b{padding-top:3px!important;padding-bottom:3px!important;}}',  /* text-box 모르는 옛 Safari: 줄 높이 13px 기준 위아래 3px(큐 #266) */
    H + '#rightInfo #profile .contact{background:' + CREAM + '!important;border:2px solid ' + INK + '!important;border-radius:14px!important;margin:14px 16px 18px!important;width:auto!important;padding:14px 12px!important;box-sizing:border-box!important;}',
    H + '#rightInfo #profile .contact .orange{color:' + ORANGE_DEEP + '!important;}',
    H + '#rightInfo #profile .contact a{color:' + INK + '!important;}',
    /* 접수중 배지: 노랑 알약 */
    H + '#receive_Y{display:inline-flex!important;align-items:center;justify-content:center;gap:6px;width:auto!important;height:auto!important;padding:3px 14px!important;background:' + YELLOW + '!important;color:' + INK + '!important;border:2px solid ' + INK + '!important;border-radius:999px!important;font-family:' + BODY + '!important;font-weight:700!important;font-size:13px!important;line-height:1.5!important;box-shadow:2px 2px 0 ' + INK + '!important;}',
    H + '#receive_Y::before{content:"";width:8px;height:8px;border-radius:50%;background:#2fbf71;box-shadow:0 0 0 2px ' + PAPER + ';}',
    H + '#receive_Y img{display:none!important;}',
    H + '#writerInfo #receive_Y::after{content:"접수중";}',
    /* PC 상세 옵션 */
    H + '#rightInfo #goodsInfo .left_right_dl dl:first-child{color:' + MUTED + '!important;}',
    H + '#rightInfo #goodsInfo .left_right_dl dl:last-child{color:' + INK + '!important;font-weight:700;}',
    /* 행을 flex로: 떠 있는 dl(float) 대신 한 줄에 양끝 정렬, 행 높이 같게, 점선은 행 사이 가운데(큐 #244) */
    H + '#rightInfo #goodsInfo>ul.cf{padding:18px 24px 20px!important;}',
    H + '#rightInfo #goodsInfo .left_right_dl{display:flex!important;justify-content:space-between;align-items:center;gap:12px;min-height:44px;height:auto!important;margin:0!important;padding:0!important;box-sizing:border-box;}',
    H + '#rightInfo #goodsInfo .left_right_dl>dl{float:none!important;margin:0!important;line-height:1.4!important;}',
    H + '#rightInfo #goodsInfo .left_right_dl + .left_right_dl{border-top:2px dashed ' + DASH + ';}',
    /* PC 가격 옵션 */
    H + '#rightInfo #goodsOrder .goodsTitle_op{color:' + INK + '!important;font-weight:700!important;}',
    /* 선택 상자·입력·추가 버튼은 크기를 그대로 두고(줄바꿈 방지) 테두리를 안쪽 그림자로 그린다 */
    /* PC 가격 옵션 선택 상자(아트머그 opSelectBox: 글자 칸 + 화살표 img + 목록). 큐 #244
     * 제목을 위로 올리고 상자를 카드 폭에 맞춘다. 화살표 gif는 투명하게 두고(누르는 자리는 그대로) CSS 꺾쇠를 그린다.
     * 목록은 상자 바로 아래에 겹쳐 띄운다. 모바일(select 태그)은 건드리지 않는다. */
    H + '#rightInfo #goodsOrder #optionDiv .clearfix{display:block!important;}',
    H + '#rightInfo #goodsOrder #optionDiv .goodsTitle_op{float:none!important;display:block!important;width:auto!important;margin:0 0 6px 2px!important;font-size:14px!important;}',
    H + '#rightInfo #goodsOrder #optionDiv .goodsText{float:none!important;width:auto!important;}',
    H + '#rightInfo #goodsOrder .opBox{float:none!important;position:relative!important;width:100%!important;height:auto!important;min-height:42px!important;display:flex!important;align-items:center;box-sizing:border-box!important;background:' + PAPER + '!important;border:2px solid ' + INK + '!important;border-radius:12px!important;box-shadow:none!important;cursor:pointer;}',
    H + '#rightInfo #goodsOrder .opBox:hover{background:' + CREAM + '!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(1){flex:1 1 auto;width:auto!important;min-width:0;height:auto!important;min-height:38px!important;padding:7px 0 7px 14px!important;box-sizing:border-box!important;display:flex!important;align-items:center;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(1)>*{font-size:14px!important;color:' + INK + '!important;white-space:normal!important;word-break:keep-all;overflow-wrap:anywhere;line-height:1.35!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(2){flex:none;position:relative!important;width:36px!important;height:38px!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(2) img{display:block!important;width:36px!important;height:38px!important;padding:0!important;opacity:0!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(2)::after{content:"";position:absolute;left:11px;top:13px;width:8px;height:8px;border-right:2.5px solid ' + INK + ';border-bottom:2.5px solid ' + INK + ';transform:rotate(45deg);pointer-events:none;transition:transform .15s,top .15s;}',
    H + '#rightInfo #goodsOrder .opBox:has(img[src*="select_up"])>div:nth-child(2)::after{transform:rotate(-135deg);top:17px;}',
    H + '#rightInfo #goodsOrder .opBox:has(img[src*="select_up"]){background:' + CREAM + '!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(3){position:absolute!important;top:calc(100% + 6px)!important;left:-2px!important;right:-2px!important;float:none!important;min-width:0!important;margin:0!important;border:2px solid ' + INK + '!important;border-radius:12px!important;background:' + PAPER + '!important;box-shadow:3px 3px 0 ' + INK + '!important;overflow:hidden!important;padding:4px 0!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(3)>div{padding:9px 14px!important;min-height:0!important;white-space:normal!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(3)>div:hover{background:' + LILAC_BG + '!important;}',
    H + '#rightInfo #goodsOrder .opBox>div:nth-child(3)>div>*{font-size:14px!important;color:' + INK + '!important;white-space:normal!important;word-break:keep-all;overflow-wrap:anywhere;line-height:1.4!important;}',
    H + '#rightInfo #goodsOrder .add_price{background-color:' + CREAM + '!important;border-color:' + INK + '!important;box-shadow:inset 0 0 0 1px ' + INK + '!important;border-radius:10px!important;width:196px!important;}',
    H + '#rightInfo #goodsOrder .addBtn{background-color:' + YELLOW + '!important;color:' + INK + '!important;box-shadow:inset 0 0 0 2px ' + INK + '!important;border-radius:999px!important;font-weight:700!important;}',
    H + '#rightInfo #goodsOrder .orderline{border-color:' + INK + '!important;border-top-style:dashed!important;}',
    H + '#rightInfo #goodsOrder .totalTitle{color:' + INK + '!important;font-weight:700!important;}',
    H + '#rightInfo #goodsOrder .totalPrice,' + H + '#rightInfo #goodsOrder .totalPrice font{font-family:' + DISPLAY + '!important;font-weight:400!important;color:' + INK + '!important;}',
    H + '#rightInfo #goodsOrder .guide .orange{color:' + ORANGE_DEEP + '!important;font-weight:700;}',
    /* 문의·주문 버튼: 알약 */
    H + '#rightInfo .btn_qna,' + H + '#rightInfo .btn_order{border:3px solid ' + INK + '!important;border-radius:999px!important;font-family:' + BODY + '!important;font-weight:700!important;transition:transform .12s,box-shadow .12s;box-sizing:border-box!important;line-height:54px!important;}',
    H + '#rightInfo .btn_qna{background:' + PAPER + '!important;color:' + INK + '!important;box-shadow:4px 4px 0 ' + INK + '!important;}',
    H + '#rightInfo .btn_order{background:' + INK + '!important;color:' + YELLOW + '!important;box-shadow:4px 4px 0 ' + ORANGE + '!important;margin-bottom:14px!important;}',
    H + '#rightInfo .btn_qna:hover,' + H + '#rightInfo .btn_order:hover{transform:translate(-2px,-2px);}',
    /* 상단 바·바탕(PC #topUtil, 모바일 #top_menu). 아트머그 그림은 주황 바탕이 박혀 있어 흑백으로 바꾼 뒤 screen으로 남색에 녹임 */
    'html.tokpi-host,' + H + 'body{background:' + CREAM + '!important;}',
    H + '#rightInfo{background:transparent!important;}',
    H + '#topUtil{background:' + INK + '!important;border-image:linear-gradient(' + INK + ',' + INK + ') fill 0/0/0 100vmax;}',
    H + '#topUtil #logo img,' + H + '#top_menu ul img{filter:grayscale(1) brightness(.8) contrast(10);mix-blend-mode:screen;}',
    H + '#topUtil .menuTop{color:' + PAPER + '!important;font-family:' + BODY + '!important;font-weight:700!important;}',
    /* 드롭다운이 열리면 아트머그가 글자 칸에 주황 배경을 직접 칠함 → 투명으로 막고, 드롭다운에 있는 동안 글자를 노랑으로 유지(큐 #251) */
    H + '#topUtil .menuTop,' + H + '#topUtil .menuTop:hover{background:transparent!important;}',
    H + '#topUtil .menuTop:hover,' + H + '#topUtil .right:hover>.menuTop,' + H + '#topUtil .right:hover>a>.menuTop{color:' + YELLOW + '!important;}',
    /* 의뢰게시판 새 글 수 배지(로그인 때만 채워지는 아트머그 .cnt_bbs): 글자 바로 오른쪽 위, 숫자 정가운데, 두 자리부터는 알약으로 늘어남(큐 #250) */
    H + '#topUtil .right>ul{left:calc(100% - 18px)!important;top:9px!important;margin:0!important;padding:0!important;list-style:none!important;}',
    H + '#topUtil .cnt_bbs{display:flex!important;align-items:center!important;justify-content:center!important;min-width:18px!important;width:auto!important;height:18px!important;padding:0 5px 1px!important;border-radius:999px!important;box-sizing:border-box!important;background:' + PAPER + '!important;color:' + ORANGE_DEEP + '!important;font-family:' + BODY + '!important;font-size:11px!important;font-weight:700!important;line-height:1!important;letter-spacing:0!important;white-space:nowrap!important;list-style:none!important;}',
    H + '#topUtil .menuTop_s{background-color:' + INK + '!important;border-radius:0 0 12px 12px;overflow:hidden;}',
    H + '#topUtil .menuTop_s ul{background-color:' + INK + '!important;}',
    H + '#topUtil .menuTop_s ul:hover{background-color:' + MUTED + '!important;}',
    H + '#topUtil .menuTop_s ul p{color:' + PAPER + '!important;font-family:' + BODY + '!important;}',
    H + '#topbtn1,' + H + '#topbtn2{height:38px!important;line-height:34px!important;margin:13px 0 0 10px!important;padding:0 18px!important;border-radius:999px!important;box-sizing:border-box!important;font-family:' + BODY + '!important;font-weight:700!important;}',
    /* 알약은 바 안쪽(위 13px)에 떠 있어 드롭다운(top 65px)과 14px 틈이 생김 → 투명 다리로 메워 마우스를 내려도 메뉴가 닫히지 않게(큐 #251) */
    H + '#topbtn1,' + H + '#topbtn2{position:relative!important;}',
    H + '#topbtn1::after,' + H + '#topbtn2::after{content:"";position:absolute;left:-10px;right:0;top:100%;height:16px;}',
    H + '#topbtn1{background:' + YELLOW + '!important;color:' + INK + '!important;border:2px solid ' + YELLOW + '!important;}',
    H + '#topbtn2{background:transparent!important;color:' + PAPER + '!important;border:2px solid ' + PAPER + '!important;}',
    H + '#topbtn1:hover,' + H + '#topbtn2:hover{background:' + LILAC + '!important;color:' + INK + '!important;border-color:' + LILAC + '!important;}',
    H + '#top_menu div{background-color:' + INK + '!important;}',
    /* 문의 및 답변·이용 후기(PC 상품 페이지 아래, 큐 #252): 제목 글꼴, 표는 둥근 카드 + 남색 머리줄 + 점선 줄, 버튼·배지는 알약 */
    H + '#cont_qna .s_title,' + H + '#cont_after .s_title{font-family:' + DISPLAY + '!important;font-weight:400!important;font-size:28px!important;letter-spacing:.01em!important;color:' + INK + '!important;line-height:1.2!important;}',
    H + '#cont_qna .noticeIcon_o{color:' + ORANGE_DEEP + '!important;font-family:' + BODY + '!important;font-weight:700!important;margin-top:12px!important;}',
    H + '#cont_after .right.gray,' + H + '#cont_after .right.gray font{color:' + MUTED + '!important;font-family:' + BODY + '!important;}',
    H + '#cont_qna .answer_per{height:42px!important;line-height:38px!important;width:auto!important;padding:0 20px!important;margin-right:14px!important;box-sizing:border-box!important;background:' + YELLOW + '!important;color:' + INK + '!important;border:2px solid ' + INK + '!important;border-radius:999px!important;font-family:' + BODY + '!important;font-weight:700!important;}',
    H + '#cont_qna .answer_per font{color:' + INK + '!important;font-weight:700!important;}',
    H + '#cont_qna .sBtn1{width:auto!important;height:42px!important;line-height:36px!important;padding:0 24px!important;box-sizing:border-box!important;background:' + INK + '!important;color:' + YELLOW + '!important;border:3px solid ' + INK + '!important;border-radius:999px!important;box-shadow:4px 4px 0 ' + ORANGE + '!important;font-family:' + BODY + '!important;font-weight:700!important;font-size:15px!important;transition:transform .12s;}',
    H + '#cont_qna .sBtn1:hover{transform:translate(-2px,-2px);}',
    H + '#cont_qna table,' + H + '#cont_after table{border-collapse:separate!important;border-spacing:0!important;background:' + PAPER + '!important;border:3px solid ' + INK + '!important;border-radius:18px!important;box-shadow:5px 5px 0 ' + INK + '!important;overflow:hidden!important;font-family:' + BODY + '!important;}',
    H + '#cont_qna .listTh,' + H + '#cont_after .listTh{height:44px!important;background:' + INK + '!important;color:' + CREAM + '!important;font-family:' + BODY + '!important;font-weight:700!important;font-size:14px!important;border:0!important;}',
    H + '#cont_qna td,' + H + '#cont_after td,' + H + '#cont_qna td a,' + H + '#cont_after td font{font-family:' + BODY + '!important;color:' + INK + '!important;}',
    H + '#cont_qna .date,' + H + '#cont_after .date{color:' + MUTED + '!important;}',
    H + '#cont_qna .line_bottom{border-bottom:2px dashed ' + DASH + '!important;}',
    H + '#cont_qna tr:last-child .line_bottom{border-bottom:0!important;}',
    /* 후기 줄 사이 선은 아트머그가 1px 회색 칸(td 인라인 배경)으로 그림 → 점선으로, 마지막 줄은 지움 */
    H + '#cont_after td[colspan="6"][style*="background"]{background:transparent!important;border-top:2px dashed ' + DASH + '!important;}',
    H + '#cont_after tr:last-child td[colspan="6"][style*="background"]{border-top:0!important;}',
    /* 페이지 번호(#paging2 문의, #paging3 후기): 알약, 지금 쪽은 남색에 노랑 */
    H + '#paging2 .num,' + H + '#paging3 .num{display:inline-flex!important;align-items:center;justify-content:center;min-width:36px;height:36px;padding:0 10px!important;margin:0 3px!important;box-sizing:border-box!important;border:2px solid ' + INK + '!important;border-radius:999px!important;background:' + PAPER + '!important;color:' + INK + '!important;font-family:' + BODY + '!important;font-size:14px!important;font-weight:700!important;line-height:1!important;vertical-align:middle;cursor:pointer;}',
    H + '#paging2 .num.defaultOver,' + H + '#paging3 .num.defaultOver{background:' + YELLOW + '!important;}',
    H + '#paging2 .num.selected,' + H + '#paging3 .num.selected{background:' + INK + '!important;color:' + YELLOW + '!important;cursor:default;}',
    H + '#paging2 .pn_page,' + H + '#paging3 .pn_page{color:' + INK + '!important;font-size:20px!important;vertical-align:middle;cursor:pointer;}',
    H + '#paging2 .pn_page_none,' + H + '#paging3 .pn_page_none{color:' + DASH + '!important;font-size:20px!important;vertical-align:middle;}',
    H + '#paging2 .jum,' + H + '#paging3 .jum{padding:0!important;}',
    H + '#paging2>span[style],' + H + '#paging3>span[style]{color:' + MUTED + '!important;font-weight:700;vertical-align:middle;}',
    /* 작가에게 문의하기 창(pLightBox 아래 붙는 창, 큐 #255): 크림 틀, 남색 테두리·둥근 위 모서리, 남색 머리 막대, 동그란 단추. 머리 높이 36px 유지(pLightBox.top 계산, 남색 31px + 크림 5px 띄움), 단추 26px 클릭 영역 유지 */
    H + '#pLightLayer.inBright_wide{background:' + CREAM + '!important;border:3px solid ' + INK + '!important;border-bottom:0!important;border-radius:22px 22px 0 0!important;box-shadow:0 -6px 0 ' + LILAC + ',0 -2px 24px rgba(27,21,48,.25)!important;overflow:hidden!important;}',
    H + '#pDarkLayer.inDarkLayer{background-color:' + INK + '!important;}',
    H + '#boxLayer #boxTitle.boxTop{height:36px!important;background:linear-gradient(' + INK + ' 0 31px,' + CREAM + ' 31px)!important;color:' + CREAM + '!important;line-height:31px!important;box-sizing:border-box!important;padding-right:4px!important;}',
    H + '#boxLayer #boxTitle.boxTop:has(#pLightBoxDown)::before{content:"작가에게 문의하기";float:left;margin-left:20px;font-family:' + DISPLAY + ';font-size:16px;font-weight:400;letter-spacing:0;color:' + YELLOW + ';line-height:31px;}',
    H + '#boxLayer .boxBody{background:' + CREAM + '!important;}',
    H + '#pLightBoxClose,' + H + '#pLightBoxTop,' + H + '#pLightBoxUp,' + H + '#pLightBoxDown{position:relative!important;width:26px!important;height:26px!important;margin:2px 8px 0 0!important;box-sizing:border-box!important;border:2px solid ' + CREAM + '!important;border-radius:999px!important;background:transparent none!important;transition:background .12s,border-color .12s;}',
    H + '#pLightBoxClose{background:' + ORANGE + ' none!important;border-color:' + ORANGE + '!important;}',
    H + '#pLightBoxTop:hover,' + H + '#pLightBoxUp:hover,' + H + '#pLightBoxDown:hover{background:' + YELLOW + ' none!important;border-color:' + YELLOW + '!important;}',
    H + '#pLightBoxClose:hover{background:' + YELLOW + ' none!important;border-color:' + YELLOW + '!important;}',
    H + '#pLightBoxClose::before,' + H + '#pLightBoxClose::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:2px;margin:-1px 0 0 -6px;border-radius:2px;background:' + INK + ';transform:rotate(45deg);pointer-events:none;}',
    H + '#pLightBoxClose::after{transform:rotate(-45deg);}',
    H + '#pLightBoxDown::before{content:"";position:absolute;left:50%;top:50%;width:10px;height:2px;margin:-1px 0 0 -5px;border-radius:2px;background:' + CREAM + ';pointer-events:none;}',
    H + '#pLightBoxTop::before{content:"";position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;box-sizing:border-box;border:2px solid ' + CREAM + ';border-radius:2px;pointer-events:none;}',
    H + '#pLightBoxUp::before{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-2px 0 0 -4px;box-sizing:border-box;border-left:2px solid ' + CREAM + ';border-top:2px solid ' + CREAM + ';transform:rotate(45deg);pointer-events:none;}',
    H + '#pLightBoxTop:hover::before,' + H + '#pLightBoxUp:hover::before{border-color:' + INK + ';}',
    H + '#pLightBoxDown:hover::before{background:' + INK + ';}',
    /* 모바일 작가 정보 */
    H + '#writerInfo #wrInfo .round_face{border:3px solid ' + INK + '!important;border-radius:50%!important;box-shadow:3px 3px 0 ' + YELLOW + '!important;background-color:' + CREAM + '!important;box-sizing:border-box!important;}',
    H + '#writerInfo .nic_name,' + H + '#writerInfo .nic_name a{font-family:' + DISPLAY + '!important;font-weight:400!important;color:' + INK + '!important;}',
    /* 작가 줄: 사진·이름·접수중·URL복사를 한 줄 세로 가운데로(큐 #248) */
    H + '#writerInfo #wrInfo{display:flex!important;align-items:center;}',
    H + '#writerInfo #wrInfo>ul,' + H + '#writerInfo #wrInfo>div{float:none!important;}',
    H + '#writerInfo #wrInfo>ul.icon{padding-top:0!important;}',
    H + '#writerInfo #wrInfo .nic_name{line-height:1.2!important;}',
    H + '#writerInfo #wrInfo>div.right{margin-left:auto!important;line-height:1.2!important;}',
    H + '#writerInfo .brief{color:' + MUTED + '!important;}',
    /* 진행 건수·패널티: PC와 같은 크림 칩 한 줄(큐 #265) */
    H + '#writerInfo #wrInfo_detail>ul.clear{display:inline-flex!important;align-items:center;gap:5px;background:' + CREAM + '!important;border:2px solid ' + INK + '!important;border-radius:999px!important;padding:5px 12px 5px 6px!important;font-family:' + BODY + '!important;font-size:13px!important;font-weight:600!important;line-height:1.2!important;color:' + INK + '!important;white-space:nowrap;box-sizing:border-box!important;margin:12px 6px 0 0!important;float:none!important;clear:none!important;vertical-align:middle;}',
    H + '#writerInfo #wrInfo_detail>ul.clear:not(.orange){padding-left:12px!important;}',
    H + '#writerInfo #wrInfo_detail>ul.clear b{display:block!important;min-width:22px;padding:5.5px 6px 5px!important;letter-spacing:0!important;text-box:trim-both cap alphabetic;border-radius:999px!important;background:' + YELLOW + '!important;border:1.5px solid ' + INK + '!important;color:' + INK + '!important;font-family:' + BODY + '!important;font-weight:800!important;font-size:13px!important;line-height:1!important;text-align:center;box-sizing:border-box!important;}',
    '@supports not (text-box:trim-both cap alphabetic){' + H + '#writerInfo #wrInfo_detail>ul.clear b{padding-top:3px!important;padding-bottom:3px!important;}}',  /* text-box 모르는 옛 Safari: 줄 높이 13px 기준 위아래 3px(큐 #266) */
    H + '#writerInfo .cont_hidden{background:' + CREAM + '!important;border:2px solid ' + INK + '!important;border-radius:14px!important;padding:14px 16px!important;}',
    H + '#writerInfo .cont_hidden .orange{color:' + ORANGE_DEEP + '!important;}',
    /* 모바일 가격 보기·옵션 */
    H + '#select_option .folder_open{background-color:' + INK + '!important;color:' + YELLOW + '!important;font-family:' + DISPLAY + '!important;font-weight:400!important;border-radius:18px!important;margin:12px 14px!important;width:auto!important;border:0!important;}',
    H + '#select_option .opSelect{background-color:' + CREAM + '!important;border:2px solid ' + INK + '!important;border-radius:12px!important;color:' + INK + '!important;}',
    H + '#select_option ol.add_price{border:2px solid ' + INK + '!important;border-radius:12px!important;overflow:hidden!important;background-color:' + CREAM + '!important;}',
    H + '#select_option ol.add_price input{background-color:transparent!important;}',
    H + '#select_option ol.add_price dl.orange{background-color:' + YELLOW + '!important;color:' + INK + '!important;font-weight:700;}',
    H + '#select_option .tPrice #totalPrice{color:' + INK + '!important;font-weight:700!important;}',
    H + '#select_option .order_guide .orange{color:' + ORANGE_DEEP + '!important;}',
    H + '#select_option .btn1,' + H + '#select_option .btn2{background:transparent!important;border:0!important;}',
    /* 모바일 문의·주문 버튼 사이를 조금 더 띄움(큐 #244, 원래 11px) */
    H + '#select_option .btn1{margin-bottom:20px!important;}',
    H + '#select_option .btn1 a{display:block!important;width:auto!important;margin-right:5px!important;border:3px solid ' + INK + '!important;border-radius:999px!important;font-weight:700!important;}',
    H + '#select_option .btn1 a{background:' + PAPER + '!important;color:' + INK + '!important;box-shadow:4px 4px 0 ' + INK + '!important;}',
    /* 주문 버튼은 알약을 ul.btn2 자체에 칠한다(큐 #257). 로그인하면 안쪽에 a 없이 글자만 들어가서
     * a에만 칠하면 바탕이 투명해져 흰 글자만 남았다. 안쪽 요소는 투명하게 두고 클릭은 그대로 둔다. */
    H + '#select_option ul.btn2{display:block!important;width:auto!important;height:auto!important;margin-right:5px!important;background:' + INK + '!important;color:' + YELLOW + '!important;border:3px solid ' + INK + '!important;border-radius:999px!important;box-shadow:4px 4px 0 ' + ORANGE + '!important;font-weight:700!important;line-height:48px!important;cursor:pointer;}',
    H + '#select_option ul.btn2>*{display:block!important;width:auto!important;margin:0!important;background:transparent!important;color:' + YELLOW + '!important;border:0!important;border-radius:0!important;box-shadow:none!important;font-weight:700!important;}',
    /* 모바일 상세 옵션 */
    'html.tokpi-host section#goodsInfo{background:' + PAPER + '!important;border:3px solid ' + INK + '!important;border-radius:18px!important;box-shadow:4px 4px 0 ' + INK + '!important;margin:14px 18px 18px 14px!important;width:auto!important;box-sizing:border-box!important;}'
  ].join('');

  /* 작가에게 문의하기 창 안쪽(php/qna_write.php, 같은 출처 iframe #pIframe, 큐 #255).
   * iframe이 load될 때 안쪽 문서에 style만 넣는다. onclick 달린 요소는 숨기거나 덮지 않는다.
   * 편집기(pEditor) 안쪽 iframe·도구 단추 그림은 건드리지 않고 바깥 테두리만 바꾼다. */
  var Q = 'html.tokpi-qna ';
  var QNA_CSS = [
    Q + 'body{background:' + CREAM + '!important;}',
    Q + '#qna_write{padding-top:10px!important;}',
    Q + '#qna_write .left_div,' + Q + '#qna_write .manner,' + Q + '#explan_caution,' + Q + '#list_loading{font-family:' + BODY + '!important;color:' + INK + '!important;}',
    Q + '#qna_write .noticeIcon_o a{color:' + INK + '!important;text-decoration:none!important;}',
    Q + '#qna_write .noticeIcon_o a:hover{color:' + ORANGE_DEEP + '!important;text-decoration:underline!important;}',
    Q + '#qna_write .orange,' + Q + '#explan_caution .orange{color:' + ORANGE_DEEP + '!important;}',
    /* 파일 첨부: 그림 단추 대신 알약(클릭은 그대로 a의 add_item) */
    Q + '#qna_write .file_btn a{display:inline-flex!important;align-items:center;height:30px;padding:0 16px;box-sizing:border-box;border:2px solid ' + INK + ';border-radius:999px;background:' + PAPER + ';color:' + INK + ';font-family:' + BODY + ';font-size:13px;font-weight:700;line-height:1;cursor:pointer;box-shadow:3px 3px 0 ' + INK + ';}',
    Q + '#qna_write .file_btn a:hover{background:' + YELLOW + ';}',
    Q + '#qna_write .file_btn a img{display:none!important;}',
    Q + '#qna_write .file_btn a::before{content:"+ 파일 첨부";}',
    Q + '#qna_write input[type="file"]{font-family:' + BODY + ';font-size:13px;color:' + INK + ';}',
    Q + '#qna_write input[type="file"]::file-selector-button{height:26px;margin-right:8px;padding:0 12px;border:2px solid ' + INK + ';border-radius:999px;background:' + INK + ';color:' + YELLOW + ';font-family:' + BODY + ';font-size:12px;font-weight:700;cursor:pointer;}',
    Q + '#qna_write .manner{font-weight:700;}',
    Q + '#qna_write .manner input[type="checkbox"]{accent-color:' + INK + ';width:16px;height:16px;vertical-align:-3px;}',
    Q + '#qna_write .manner select{border:2px solid ' + INK + '!important;border-radius:8px;background:' + PAPER + ';color:' + INK + ';font-family:' + BODY + ';}',
    /* 편집기 바깥 테두리 */
    Q + '#content_div{border:2px solid ' + INK + '!important;border-radius:14px 14px 0 0;background:#fff;box-sizing:border-box;}',
    Q + '#content_divTool{border-radius:12px 12px 0 0;border-bottom:2px dashed ' + DASH + '!important;}',
    Q + '#content_heightChange{border-color:' + INK + '!important;border-width:0 2px 2px!important;border-style:solid!important;border-radius:0 0 14px 14px;background-color:' + LILAC_BG + '!important;box-sizing:border-box;height:12px!important;}',
    /* 보내기·취소: 알약 */
    Q + '#qna_write .left_right_ul .sBtn1,' + Q + '#qna_write .left_right_ul .sBtn3{width:140px!important;height:42px!important;line-height:36px!important;box-sizing:border-box!important;border:3px solid ' + INK + '!important;border-radius:999px!important;font-family:' + BODY + '!important;font-size:15px!important;font-weight:800!important;transition:transform .12s;}',
    Q + '#qna_write .left_right_ul .sBtn1{background:' + INK + '!important;color:' + YELLOW + '!important;box-shadow:4px 4px 0 ' + ORANGE + '!important;}',
    Q + '#qna_write .left_right_ul .sBtn3{background:' + PAPER + '!important;color:' + INK + '!important;box-shadow:4px 4px 0 ' + INK + '!important;}',
    Q + '#qna_write .left_right_ul .sBtn1:hover,' + Q + '#qna_write .left_right_ul .sBtn3:hover{transform:translate(-2px,-2px);}',
    Q + '#list_loading{border:3px solid ' + INK + '!important;border-radius:18px!important;background:' + PAPER + '!important;box-shadow:5px 5px 0 ' + INK + ';}'
  ].join('');

  function styleQnaFrame(frame) {
    try {
      var d = frame.contentDocument;
      if (!d || !d.getElementById('qna_write')) return;
      d.documentElement.classList.add('tokpi-qna');
      if (d.getElementById('tokpi-qna-style')) return;
      var head = d.head || d.documentElement;
      HOST_FONTS.forEach(function (href) {
        var link = d.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        head.appendChild(link);
      });
      var style = d.createElement('style');
      style.id = 'tokpi-qna-style';
      style.textContent = QNA_CSS;
      head.appendChild(style);
    } catch (e) {}
  }

  document.addEventListener('load', function (e) {
    var t = e.target;
    if (t && t.id === 'pIframe') styleQnaFrame(t);
  }, true);

  function injectHostStyle() {
    var root = document.documentElement;
    if (!root.classList.contains('tokpi-host')) root.classList.add('tokpi-host');
    if (document.getElementById('tokpi-artmug-host')) return;
    var head = document.head || root;
    HOST_FONTS.forEach(function (href) {
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      head.appendChild(link);
    });
    var style = document.createElement('style');
    style.id = 'tokpi-artmug-host';
    style.textContent = HOST_CSS;
    head.appendChild(style);
  }

  function unlockDetail() {
    document.querySelectorAll('.detailinfo').forEach(function (box) {
      box.classList.remove('showstep1');
      box.style.maxHeight = 'none';
      box.style.overflow = 'visible';
    });
    document.querySelectorAll('.showcontent').forEach(function (c) {
      c.style.maxHeight = 'none';
      c.style.overflow = 'visible';
    });
    document.querySelectorAll('.btn_open_btn,.btn_open,.btn_close').forEach(function (b) { b.remove(); });
  }

  function resizeIframe(height) {
    var iframe = getIframe();
    if (!iframe) return;
    var h = Math.max(MIN_HEIGHT, Math.ceil(Number(height) || 0));
    if (Math.abs(h - lastHeight) < 4) return;
    lastHeight = h;
    iframe.style.height = h + 'px';
    iframe.setAttribute('height', h);
    sendViewport();
  }

  function sendViewport() {
    var iframe = getIframe();
    if (!iframe || !iframe.contentWindow) return;
    var rect = iframe.getBoundingClientRect();
    iframe.contentWindow.postMessage({
      source: PARENT_SOURCE,
      type: 'TOKPI_VIEWPORT',
      iframeTop: rect.top,
      iframeHeight: rect.height,
      viewportHeight: window.innerHeight || document.documentElement.clientHeight || 0
    }, ORIGIN);
  }

  function scrollTo(top, navHeight) {
    var iframe = getIframe();
    if (!iframe) return;
    var pageTop = (window.scrollY || window.pageYOffset || 0) + iframe.getBoundingClientRect().top;
    var y = Math.max(0, pageTop + Number(top || 0) - Number(navHeight || 0) - 8);
    window.scrollTo({ top: y, behavior: 'smooth' });
    setTimeout(sendViewport, 80);
    setTimeout(sendViewport, 400);
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== ORIGIN) return;
    var iframe = getIframe();
    if (!iframe || e.source !== iframe.contentWindow) return;
    var d = e.data || {};
    if (d.source !== SOURCE) return;
    if (d.type === 'TOKPI_HEIGHT') resizeIframe(d.height);
    else if (d.type === 'TOKPI_SCROLL_TO') scrollTo(d.top, d.navHeight);
    else if (d.type === 'TOKPI_READY') { [50, 300, 1000].forEach(function (ms) { setTimeout(sendViewport, ms); }); }
  });

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; sendViewport(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('orientationchange', function () { setTimeout(sendViewport, 300); });

  /* PC 가격 옵션 목록: 「( 30,000원 )」 안 띄어쓰기를 줄바꿈 없는 칸으로 바꿔 가격이 한 덩어리로 다음 줄에 가게 함 */
  var NBSP = String.fromCharCode(160);
  var PRICE_RE = /[(] *[0-9,]+원 *[)]/g;
  function keepPriceTogether() {
    var items = document.querySelectorAll('#rightInfo #goodsOrder .opBox>div:nth-child(3)>div>div');
    for (var i = 0; i < items.length; i++) {
      var nodes = items[i].childNodes;
      for (var j = 0; j < nodes.length; j++) {
        var n = nodes[j];
        if (n.nodeType !== 3) continue;
        var t = n.nodeValue.replace(PRICE_RE, function (m) { return m.split(' ').join(NBSP); });
        if (t !== n.nodeValue) n.nodeValue = t;
      }
    }
  }

  /* 프로필 칩 숫자 알약: 글자 잉크가 알약 가로 정중앙에 오게 좌우 padding 보정(「1」처럼 글리프 옆 여백이 달라 text-align만으로는 치우침)(큐 #266)
     글자를 10배 크기로 canvas에 그려 잉크 좌우 끝을 픽셀로 찾음(엔진마다 measureText 잉크 값이 달라서) */
  var PILL_PAD = 5.5;
  function pillInkOffset(text, cs) {
    var S = 10, size = parseFloat(cs.fontSize) * S;
    var c = document.createElement('canvas'), ctx = c.getContext('2d');
    if (!ctx || !size) return 0;
    var font = cs.fontWeight + ' ' + size + 'px ' + cs.fontFamily;
    ctx.font = font;
    var w = Math.ceil(ctx.measureText(text).width), pad = Math.ceil(size / 2);
    c.width = w + pad * 2; c.height = Math.ceil(size * 2);
    ctx.font = font; ctx.textBaseline = 'middle'; ctx.fillStyle = '#000';
    ctx.fillText(text, pad, c.height / 2);
    var d = ctx.getImageData(0, 0, c.width, c.height).data, L = -1, R = -1;
    for (var x = 0; x < c.width && L < 0; x++) for (var y = 0; y < c.height; y++) if (d[(y * c.width + x) * 4 + 3] > 96) { L = x; break; }
    for (x = c.width - 1; x >= 0 && R < 0; x--) for (y = 0; y < c.height; y++) if (d[(y * c.width + x) * 4 + 3] > 96) { R = x + 1; break; }
    if (L < 0) return 0;
    var off = ((L - pad) + (R - pad) - w) / 2 / S;
    return Math.max(-3, Math.min(3, off));
  }
  function centerPillDigits() {
    var pills = document.querySelectorAll('#rightInfo #profile .after>div b,#writerInfo #wrInfo_detail>ul.clear b');
    for (var i = 0; i < pills.length; i++) {
      var b = pills[i], off = pillInkOffset(b.textContent.trim(), getComputedStyle(b));
      b.style.setProperty('padding-left', (PILL_PAD - off).toFixed(2) + 'px', 'important');
      b.style.setProperty('padding-right', (PILL_PAD + off).toFixed(2) + 'px', 'important');
      /* 한 자리 숫자는 동그라미: 최소 폭 = 알약 높이 */
      b.style.setProperty('min-width', b.getBoundingClientRect().height.toFixed(2) + 'px', 'important');
    }
  }

  function setup() {
    injectStyle();
    injectHostStyle();
    keepPriceTogether();
    centerPillDigits();
    unlockDetail();
    sendViewport();
  }

  if (document.readyState !== 'loading') setup();
  else document.addEventListener('DOMContentLoaded', setup);
  [300, 1000, 2000].forEach(function (ms) { setTimeout(setup, ms); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(centerPillDigits);
})();
