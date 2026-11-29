// =========================================================
// 샘플 데이터 정의
// =========================================================
// =========================================================
// 샘플 데이터 정의 (LIG.GENAL_CH_PRDT_INFO 13건 + KB여행취소위약금보상보험 1건)
// =========================================================
const channelMasterData = [
  {
    id: "A16NT26002",
    seq: "1",
    nm: "KB여행취소위약금보상보험",
    prdtCd: "17434",
    cfcd: "04",
    msgCfcd: "01",
    key1: "G5",
    key2: "00239",
    hndlr: "2104759",
    empNo: "6079358",
    contNo: "1001227024",
    contNm: "(주)내일투어",
    grpNo: "20258947168",
    bgdt: "2026-01-01",
    enddt: "2026-12-31",
    authOrg: "KCB",
    authSvc: "NT_TRV01",
    emailYn: "N",
    kakaoYn: "Y",
    kakaoForm: "KKO_NT_01",
    sendForm: "",
    sender: "KB여행보험센터",
    domain: "kbinsure.co.kr",
    mailTitle: ""
  },
  {
    id: "M15GJ22001",
    seq: "1",
    nm: "그린자켓모바일",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "G1",
    key2: "00101",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002104511",
    contNm: "(주)그린자켓",
    grpNo: "20221522601",
    bgdt: "2022-03-01",
    enddt: "2999-12-31",
    authOrg: "KCB",
    authSvc: "GJ_MOB01",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_GJ_01",
    sendForm: "EML_GJ_01",
    sender: "KB모바일제휴",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 그린자켓 모바일 골프보험 가입안내"
  },
  {
    id: "M15KB22001",
    seq: "1",
    nm: "KB골프모바일",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "G1",
    key2: "00112",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002348811",
    contNm: "KB손해보험다이렉트",
    grpNo: "20221004511",
    bgdt: "2022-05-01",
    enddt: "2999-12-31",
    authOrg: "KCB",
    authSvc: "KB_GLF01",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_GOLF_01",
    sendForm: "EML_GOLF_01",
    sender: "KB손해보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 모바일 골프보험 가입안내"
  },
  {
    id: "M15KB22002",
    seq: "1",
    nm: "KB레저모바일",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "G1",
    key2: "00113",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002348812",
    contNm: "KB손해보험다이렉트",
    grpNo: "20221004512",
    bgdt: "2022-05-15",
    enddt: "2999-12-31",
    authOrg: "KCB",
    authSvc: "KB_LSR01",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_LSR_01",
    sendForm: "EML_LSR_01",
    sender: "KB손해보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 모바일 레저보험 증권 안내"
  },
  {
    id: "M15KB22003",
    seq: "1",
    nm: "KB생활모바일(6개월)",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "G1",
    key2: "00114",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002348813",
    contNm: "KB손해보험다이렉트",
    grpNo: "20221004513",
    bgdt: "2022-06-01",
    enddt: "2999-12-31",
    authOrg: "PASS",
    authSvc: "KB_LIF06",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_LIFE_06",
    sendForm: "EML_LIFE_06",
    sender: "KB손해보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 생활모바일(6개월) 가입증명서"
  },
  {
    id: "M15KB22004",
    seq: "1",
    nm: "KB생활모바일(12개월)",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "G1",
    key2: "00115",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002348814",
    contNm: "KB손해보험다이렉트",
    grpNo: "20221004514",
    bgdt: "2022-06-01",
    enddt: "2999-12-31",
    authOrg: "PASS",
    authSvc: "KB_LIF12",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_LIFE_12",
    sendForm: "EML_LIFE_12",
    sender: "KB손해보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 생활모바일(12개월) 가입증명서"
  },
  {
    id: "M17KB22001",
    seq: "1",
    nm: "KB반려동물(펫보험)",
    prdtCd: "17404",
    cfcd: "00",
    msgCfcd: "01",
    key1: "G5",
    key2: "00310",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1005591023",
    contNm: "핏펫(Fitpet)",
    grpNo: "20238812004",
    bgdt: "2023-03-15",
    enddt: "2999-12-31",
    authOrg: "KCB",
    authSvc: "KB_PET01",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_PET_02",
    sendForm: "EML_PET_02",
    sender: "KB펫보험센터",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 반려동물보험 증권 안내"
  },
  {
    id: "B16KB22001",
    seq: "1",
    nm: "KB골프보험(B)",
    prdtCd: "16119",
    cfcd: "00",
    msgCfcd: "02",
    key1: "G1",
    key2: "00120",
    hndlr: "1011990",
    empNo: "5029811",
    contNo: "1004412098",
    contNm: "KB국민카드제휴",
    grpNo: "20221611901",
    bgdt: "2022-08-01",
    enddt: "2999-12-31",
    authOrg: "",
    authSvc: "",
    emailYn: "N",
    kakaoYn: "Y",
    kakaoForm: "KKO_GLFB_01",
    sendForm: "",
    sender: "KB제휴센터",
    domain: "kbinsure.co.kr",
    mailTitle: ""
  },
  {
    id: "M15KB22005",
    seq: "1",
    nm: "KB피싱해킹모바일",
    prdtCd: "15226",
    cfcd: "01",
    msgCfcd: "01",
    key1: "97",
    key2: "00118",
    hndlr: "1011226",
    empNo: "5012341",
    contNo: "1002348899",
    contNm: "KB손해보험다이렉트",
    grpNo: "20221004599",
    bgdt: "2022-09-01",
    enddt: "2999-12-31",
    authOrg: "PASS",
    authSvc: "KB_PHISH",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_PHISH_01",
    sendForm: "EML_PHISH_01",
    sender: "KB손해보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 피싱해킹금융사기보상보험 안내"
  },
  {
    id: "A14NS23001",
    seq: "1",
    nm: "재난배상책임보험",
    prdtCd: "14164",
    cfcd: "04",
    msgCfcd: "01",
    key1: "G4",
    key2: "00232",
    hndlr: "2103995",
    empNo: "6081120",
    contNo: "1008823410",
    contNm: "소상공인연합회",
    grpNo: "20245501928",
    bgdt: "2024-01-01",
    enddt: "2027-12-31",
    authOrg: "KCB",
    authSvc: "NS_SAFE1",
    emailYn: "N",
    kakaoYn: "Y",
    kakaoForm: "KKO_SAFE_01",
    sendForm: "",
    sender: "KB일반보험",
    domain: "kbinsure.co.kr",
    mailTitle: ""
  },
  {
    id: "A14NS23002",
    seq: "1",
    nm: "다중이용업소화재배상책임보험",
    prdtCd: "14150",
    cfcd: "04",
    msgCfcd: "01",
    key1: "G4",
    key2: "00235",
    hndlr: "2103995",
    empNo: "6081120",
    contNo: "1008823422",
    contNm: "한국외식업중앙회",
    grpNo: "20245501999",
    bgdt: "2024-02-01",
    enddt: "2027-12-31",
    authOrg: "KCB",
    authSvc: "NS_FIRE2",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_FIRE_01",
    sendForm: "EML_FIRE_01",
    sender: "KB일반보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 다중이용업소 화재배상책임보험 증권"
  },
  {
    id: "B17CS24002",
    seq: "1",
    nm: "LG유플러스",
    prdtCd: "17411",
    cfcd: "00",
    msgCfcd: "02",
    key1: "G5",
    key2: "00405",
    hndlr: "1009724",
    empNo: "6094412",
    contNo: "1009912345",
    contNm: "(주)LG유플러스",
    grpNo: "20247712390",
    bgdt: "2024-07-01",
    enddt: "2999-12-31",
    authOrg: "PASS",
    authSvc: "UPLUS01",
    emailYn: "Y",
    kakaoYn: "N",
    kakaoForm: "",
    sendForm: "EML_UPLUS_01",
    sender: "KB제휴보험",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 휴대폰/통신 제휴보험 안내"
  },
  {
    id: "M15LG24001",
    seq: "1",
    nm: "해외여행자보험(15332)",
    prdtCd: "15332",
    cfcd: "00",
    msgCfcd: "01",
    key1: "G5",
    key2: "00241",
    hndlr: "2104160",
    empNo: "6077120",
    contNo: "1007712044",
    contNm: "(주)LG유플러스 로밍",
    grpNo: "20241533201",
    bgdt: "2024-08-01",
    enddt: "2999-12-31",
    authOrg: "PASS",
    authSvc: "LG_TRV01",
    emailYn: "Y",
    kakaoYn: "Y",
    kakaoForm: "KKO_TRV_01",
    sendForm: "EML_TRV_01",
    sender: "KB해외여행센터",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 해외여행자보험 가입증명서(국/영문)"
  },
  {
    id: "D15NP24001",
    seq: "1",
    nm: "네이버페이",
    prdtCd: "15508",
    cfcd: "00",
    msgCfcd: "01",
    key1: "G5",
    key2: "00510",
    hndlr: "2080168",
    empNo: "6055190",
    contNo: "1006619820",
    contNm: "네이버파이낸셜(주)",
    grpNo: "20241550801",
    bgdt: "2024-10-01",
    enddt: "2999-12-31",
    authOrg: "NAVER",
    authSvc: "NP_INS01",
    emailYn: "Y",
    kakaoYn: "N",
    kakaoForm: "",
    sendForm: "EML_NP_01",
    sender: "KB디지털제휴",
    domain: "kbinsure.co.kr",
    mailTitle: "[KB손해보험] 네이버페이 제휴보험 가입 안내"
  }
];

const historySampleData = [
  {
    table: "GENAL_CH_PRDT_INFO",
    date: "2026-11-16",
    type: "U",
    before: "GROUP_CONT_NO:GP174022601;",
    after: "GROUP_CONT_NO:GP174022701;",
    emp: "1008277",
    time: "2026-11-16 18:05:55.0",
    key: "genalChMngtid:A17NS24001;genalChMngtSeq:1;"
  },
  {
    table: "GENAL_CH_PRDT_INFO",
    date: "2026-11-10",
    type: "U",
    before: "EMAIL_SEND_YN:;",
    after: "EMAIL_SEND_YN:Y;",
    emp: "1008277",
    time: "2026-11-10 14:24:45.0",
    key: "genalChMngtid:A16NT26002;genalChMngtSeq:1;"
  },
  {
    table: "GENAL_CH_PRDT_INFO",
    date: "2026-11-16",
    type: "U",
    before: "APPL_ENDDT:2999-12-31;",
    after: "APPL_ENDDT:2026-12-31;",
    emp: "1008277",
    time: "2026-11-16 18:06:25.0",
    key: "genalChMngtid:A16NT26002;genalChMngtSeq:1;"
  }
];

const msgLogSampleData = [
  {
    no: 1,
    time: "2026-11-24 10:31:59.0",
    sec: 19,
    bizCd: "G5",
    bizNm: "일반openAPI전문",
    msgCd: "00239",
    msgNm: "투어패키지_항공권취소위약금",
    date: "2026-11-24",
    seq: 1,
    idNo: "103158922076",
    status: "정상",
    req: "giTrvPkgComnInfoDTO : bzno : 1108165528\ngenalChMngtId : A16NT26002\nrsrvNo : T16000394305\ninsBgDt : 2027-02-11\ninsEndDt : 2027-02-18\nflightCd : KE2149",
    res: "<<결과전문>>\ngiTrvPkgComnInfoDTO : bzno : 1108165528\ngenalChMngtId : A16NT26002\nresCd : 0000 (정상처리)"
  },
  {
    no: 4,
    time: "2026-11-24 15:35:22.0",
    sec: 2,
    bizCd: "G5",
    bizNm: "일반openAPI전문",
    msgCd: "00239",
    msgNm: "투어패키지_항공권취소위약금",
    date: "2026-11-24",
    seq: 4,
    idNo: "153522504076",
    status: "오류",
    req: "giTrvPkgComnInfoDTO : bzno : 1108165528\ngenalChMngtId : A16NT26002\nrsrvNo : T16000394399\ninsBgDt : 2027-03-01",
    res: "<<결과전문>>\ngiTrvPkgComnInfoDTO : bzno : null\ngenalChMngtId : null\nerrMsg : 유효하지 않은 예약번호입니다."
  }
];

const inflowSampleData = [
  {
    prdtCd: "17402",
    prdtNm: "실손보상 소상공인 풍수해·지진재해보험",
    reqNo: "RQ2632460876",
    chId: "",
    chNm: "",
    basis: "17402/08/GP1-",
    prog: "",
    grpNo: "GP17402230103",
    custNm: "중소기업중앙회",
    emp: "김담당",
    channel: "모바일",
    details: [
      { seq: 1, reqNo: "RQ2632460876", state: "청약완료", desc: "정상 청약 접수", dt: "2026-06-15", bg: "2026-06-16", end: "2027-06-16", emp: "김담당", inDt: "2026-06-15 10:12:00", modDt: "2026-06-15 10:12:00" }
    ]
  },
  {
    prdtCd: "17402",
    prdtNm: "실손보상 소상공인 풍수해·지진재해보험",
    reqNo: "RQ2632475541",
    chId: "A17NS24001",
    chNm: "17402 풍수해 넥솔 OPENAPI",
    basis: "17402/08/GP1-",
    prog: "GiChSntdAPIDe...",
    grpNo: "GP17402260102",
    custNm: "중소기업중앙회",
    emp: "이계리",
    channel: "모바일",
    details: [ 
      { seq: 1, reqNo: "RQ2632475541", state: "임시저장", desc: "API 전문 수신 완료", dt: "2026-07-02", bg: "2026-07-03", end: "2027-07-03", emp: "이계리", inDt: "2026-07-02 14:20:11", modDt: "2026-07-02 14:21:05" },
      { seq: 2, reqNo: "RQ2632475541", state: "보험료계산", desc: "보험료 계산", dt: "2026-07-02", bg: "2026-07-03", end: "2027-07-03", emp: "이계리", inDt: "2026-07-02 14:25:30", modDt: "2026-07-02 14:25:30" },
      { seq: 3, reqNo: "RQ2632475541", state: "자동심사승인", desc: "청약마무리", dt: "2026-07-02", bg: "2026-07-03", end: "2027-07-03", emp: "이계리", inDt: "2026-07-03 10:25:30", modDt: "2026-07-03 10:25:30" }      
    ]
  }
];

let selectedIndex = -1;

function setStatus(msg) {
  document.getElementById("statusMessage").textContent = `ⓘ ${msg}`;
}

// =========================================================
// 1. 좌측 트리 메뉴 전환 & 사이드바 접기
// =========================================================
document.querySelectorAll(".tree-item:not(.disabled)").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".tree-item").forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    const targetId = item.getAttribute("data-page");
    document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
    document.getElementById(targetId).classList.add("active");

    setStatus(`[${item.textContent.trim()}] 화면입니다. 조건 입력 후 [조회]를 눌러주세요.`);
  });
});

const sidebar = document.getElementById("sidebar");
const btnToggle = document.getElementById("btnToggleSidebar");
btnToggle.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  btnToggle.textContent = sidebar.classList.contains("collapsed") ? "▶" : "◀";
});

// =========================================================
// 2. [01.채널원부] 초기화 / 조회 / 그리드 렌더링
// =========================================================
function resetMasterPage() {
  document.getElementById("searchChannelNm").value = "";
  document.getElementById("searchPrdtCd").value = "";
  document.getElementById("masterCount").textContent = "총 0건";
  document.querySelector("#gridChannelMaster tbody").innerHTML =
    `<tr><td colspan="12" class="empty-cell">조회 조건을 입력 후 [조회] 버튼을 눌러주세요.</td></tr>`;
  clearMasterForm();
  selectedIndex = -1;
}

function renderMasterGrid(list) {
  const tbody = document.querySelector("#gridChannelMaster tbody");
  tbody.innerHTML = "";
  document.getElementById("masterCount").textContent = `총 ${list.length}건`;

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="12" class="empty-cell">조회 조건에 일치하는 채널원부 정보가 없습니다.</td></tr>`;
    clearMasterForm();
    selectedIndex = -1;
    return;
  }

  list.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (idx === 0) tr.classList.add("selected");

    tr.innerHTML = `
      <td>${row.id}</td>
      <td>${row.nm}</td>
      <td>${row.prdtCd}</td>
      <td>${row.cfcd}</td>
      <td>${row.msgCfcd}</td>
      <td>${row.key1}</td>
      <td>${row.key2}</td>
      <td>${row.hndlr}</td>
      <td>${row.empNo}</td>
      <td>${row.contNo}</td>
      <td>${row.contNm}</td>
      <td>${row.grpNo}</td>
    `;

    tr.addEventListener("click", () => {
      tbody.querySelectorAll("tr").forEach((r) => r.classList.remove("selected"));
      tr.classList.add("selected");
      selectedIndex = channelMasterData.indexOf(row);
      fillMasterForm(row);
    });

    tbody.appendChild(tr);
  });

  selectedIndex = channelMasterData.indexOf(list[0]);
  fillMasterForm(list[0]);
}

function fillMasterForm(data) {
  document.getElementById("f_id").value = data.id || "";
  document.getElementById("f_seq").value = data.seq || "";
  document.getElementById("f_nm").value = data.nm || "";
  document.getElementById("f_prdtCd").value = data.prdtCd || "";
  document.getElementById("f_cfcd").value = data.cfcd || "";
  document.getElementById("f_hndlr").value = data.hndlr || "";
  document.getElementById("f_empNo").value = data.empNo || "";
  document.getElementById("f_contNm").value = data.contNm || "";
  document.getElementById("f_contNo").value = data.contNo || "";
  document.getElementById("f_grpNo").value = data.grpNo || "";
  document.getElementById("f_bgdt").value = data.bgdt || "";
  document.getElementById("f_enddt").value = data.enddt || "";
  document.getElementById("f_authOrg").value = data.authOrg || "";
  document.getElementById("f_authSvc").value = data.authSvc || "";
  document.getElementById("f_emailYn").value = data.emailYn || "";
  document.getElementById("f_kakaoYn").value = data.kakaoYn || "";
  document.getElementById("f_kakaoForm").value = data.kakaoForm || "";
  document.getElementById("f_sendForm").value = data.sendForm || "";
  document.getElementById("f_sender").value = data.sender || "";
  document.getElementById("f_domain").value = data.domain || "";
  document.getElementById("f_mailTitle").value = data.mailTitle || "";
  document.getElementById("f_msgCfcd").value = data.msgCfcd || "";
  document.getElementById("f_key1").value = data.key1 || "";
  document.getElementById("f_key2").value = data.key2 || "";
}

function clearMasterForm() {
  document.querySelectorAll("#page-channel-master .win98-form-table input").forEach((inp) => {
    inp.value = "";
  });
}

function searchMaster() {
  const kwName = document.getElementById("searchChannelNm").value.trim().toLowerCase();
  const kwCode = document.getElementById("searchPrdtCd").value.trim().toLowerCase();

  const filtered = channelMasterData.filter((item) => {
    const matchName = !kwName || item.nm.toLowerCase().includes(kwName);
    const matchCode = !kwCode || item.prdtCd.toLowerCase().includes(kwCode);
    return matchName && matchCode;
  });

  renderMasterGrid(filtered);
  setStatus(`정상적으로 조회되었습니다. (${filtered.length}건)`);
}

document.getElementById("btnSearchMaster").addEventListener("click", searchMaster);
document.getElementById("btnResetMaster").addEventListener("click", () => {
  resetMasterPage();
  setStatus("화면이 초기화되었습니다.");
});

["searchChannelNm", "searchPrdtCd"].forEach((id) => {
  document.getElementById(id).addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchMaster();
  });
});

document.getElementById("btnNewMaster").addEventListener("click", () => {
  selectedIndex = -1;
  clearMasterForm();
  document.getElementById("f_id").value = "NEW_" + Math.floor(1000 + Math.random() * 9000);
  document.getElementById("f_seq").value = "1";
  document.getElementById("f_bgdt").value = "2026-11-28";
  document.getElementById("f_enddt").value = "2999-12-31";
  setStatus("신규 등록 모드입니다. 상품정보 입력 후 [저장]을 누르세요.");
});

document.getElementById("btnSaveMaster").addEventListener("click", () => {
  const updated = {
    id: document.getElementById("f_id").value,
    seq: document.getElementById("f_seq").value || "1",
    nm: document.getElementById("f_nm").value,
    prdtCd: document.getElementById("f_prdtCd").value,
    cfcd: document.getElementById("f_cfcd").value,
    hndlr: document.getElementById("f_hndlr").value,
    empNo: document.getElementById("f_empNo").value,
    contNm: document.getElementById("f_contNm").value,
    contNo: document.getElementById("f_contNo").value,
    grpNo: document.getElementById("f_grpNo").value,
    bgdt: document.getElementById("f_bgdt").value,
    enddt: document.getElementById("f_enddt").value,
    authOrg: document.getElementById("f_authOrg").value,
    authSvc: document.getElementById("f_authSvc").value,
    emailYn: document.getElementById("f_emailYn").value,
    kakaoYn: document.getElementById("f_kakaoYn").value,
    kakaoForm: document.getElementById("f_kakaoForm").value,
    sendForm: document.getElementById("f_sendForm").value,
    sender: document.getElementById("f_sender").value,
    domain: document.getElementById("f_domain").value,
    mailTitle: document.getElementById("f_mailTitle").value,
    msgCfcd: document.getElementById("f_msgCfcd").value,
    key1: document.getElementById("f_key1").value,
    key2: document.getElementById("f_key2").value
  };

  if (selectedIndex >= 0) {
    channelMasterData[selectedIndex] = updated;
  } else {
    channelMasterData.unshift(updated);
  }

  searchMaster();
  setStatus("상품정보가 정상적으로 저장되었습니다.");
});

// =========================================================
// 3. [02.채널관리속성정보] 조회 및 초기화
// =========================================================
document.getElementById("btnSearchAttr").addEventListener("click", () => {
  const chId = document.getElementById("attrChannelSelect").value;

  document.querySelector("#gridAttr1 tbody").innerHTML = `
    <tr><td><input type="checkbox" /></td><td>${chId}</td><td>01</td><td>2021-01-01</td><td>2999-12-31</td><td>1</td><td>0004178</td><td></td><td></td><td></td><td></td><td>01</td></tr>
    <tr><td><input type="checkbox" /></td><td>${chId}</td><td>01</td><td>2021-01-01</td><td>2999-12-31</td><td>2</td><td>0005012</td><td></td><td></td><td></td><td></td><td>00</td></tr>
    <tr><td><input type="checkbox" /></td><td>${chId}</td><td>01</td><td>2021-01-01</td><td>2999-12-31</td><td>3</td><td>0005013</td><td></td><td></td><td></td><td></td><td></td></tr>
  `;
  document.querySelector("#gridAttr2 tbody").innerHTML = `
    <tr><td><input type="checkbox" /></td><td>${chId}</td><td>G00698</td><td></td><td></td><td>1900-01-01</td><td>2999-12-31</td><td></td><td></td></tr>
  `;
  document.querySelector("#gridAttr3 tbody").innerHTML = `
    <tr><td><input type="checkbox" /></td><td>${chId}</td><td></td><td>G00698</td><td>1900-01-01</td><td>2999-12-31</td><td>Y</td></tr>
  `;
  setStatus(`[${chId}] 채널 속성정보가 조회되었습니다.`);
});

document.getElementById("btnResetAttr").addEventListener("click", () => {
  document.querySelector("#gridAttr1 tbody").innerHTML = `<tr><td colspan="12" class="empty-cell">조회 조건을 선택 후 [조회] 버튼을 눌러주세요.</td></tr>`;
  document.querySelector("#gridAttr2 tbody").innerHTML = `<tr><td colspan="9" class="empty-cell">조회된 데이터가 없습니다.</td></tr>`;
  document.querySelector("#gridAttr3 tbody").innerHTML = `<tr><td colspan="7" class="empty-cell">조회된 데이터가 없습니다.</td></tr>`;
  setStatus("화면이 초기화되었습니다.");
});

// =========================================================
// 4. [01.변경전후이력관리] 조회 및 초기화
// =========================================================
document.getElementById("btnSearchHist").addEventListener("click", () => {
  const kwTable = document.getElementById("searchHistTable").value.trim().toLowerCase();
  const kwEmp = document.getElementById("searchHistEmp").value.trim();

  const list = historySampleData.filter((item) => {
    return (!kwTable || item.table.toLowerCase().includes(kwTable)) &&
           (!kwEmp || item.emp.includes(kwEmp));
  });

  const tbody = document.querySelector("#gridHistory tbody");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">조회된 변경이력이 없습니다.</td></tr>`;
    document.getElementById("histKeyBox").value = "";
    document.getElementById("histBeforeBox").value = "";
    document.getElementById("histAfterBox").value = "";
    return;
  }

  list.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (idx === 0) tr.classList.add("selected");
    tr.innerHTML = `
      <td>${row.table}</td>
      <td>${row.date}</td>
      <td>${row.type}</td>
      <td>${row.before}</td>
      <td>${row.after}</td>
      <td>${row.emp}</td>
      <td>${row.time}</td>
    `;
    tr.addEventListener("click", () => {
      tbody.querySelectorAll("tr").forEach((r) => r.classList.remove("selected"));
      tr.classList.add("selected");
      document.getElementById("histKeyBox").value = row.key;
      document.getElementById("histBeforeBox").value = row.before;
      document.getElementById("histAfterBox").value = row.after;
    });
    tbody.appendChild(tr);
  });

  document.getElementById("histKeyBox").value = list[0].key;
  document.getElementById("histBeforeBox").value = list[0].before;
  document.getElementById("histAfterBox").value = list[0].after;
  setStatus(`변경전후이력이 조회되었습니다. (${list.length}건)`);
});

document.getElementById("btnResetHist").addEventListener("click", () => {
  document.getElementById("searchHistTable").value = "";
  document.getElementById("searchHistEmp").value = "";
  document.querySelector("#gridHistory tbody").innerHTML = `<tr><td colspan="7" class="empty-cell">조회 조건을 입력 후 [조회] 버튼을 눌러주세요.</td></tr>`;
  document.getElementById("histKeyBox").value = "";
  document.getElementById("histBeforeBox").value = "";
  document.getElementById("histAfterBox").value = "";
  setStatus("화면이 초기화되었습니다.");
});

// =========================================================
// 5. [02.채널전문로그관리] 조회 및 초기화
// =========================================================
document.getElementById("btnSearchLog").addEventListener("click", () => {
  const biz = document.getElementById("selBizType").value;
  const msg = document.getElementById("selMsgCode").value;
  const st = document.getElementById("selLogStatus").value;

  const list = msgLogSampleData.filter((item) => {
    return (!biz || item.bizCd === biz) &&
           (!msg || item.msgCd === msg) &&
           (!st || item.status === st);
  });

  const tbody = document.querySelector("#gridMsgLog tbody");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-cell">조회된 전문 로그가 없습니다.</td></tr>`;
    document.getElementById("logReqBox").value = "";
    document.getElementById("logResBox").value = "";
    return;
  }

  list.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (idx === 0) tr.classList.add("selected");
    const statusCls = row.status === "정상" ? "status-ok" : "status-err";
    tr.innerHTML = `
      <td>${row.no}</td>
      <td>${row.time}</td>
      <td>${row.sec}</td>
      <td>${row.bizNm}</td>
      <td>${row.msgNm}</td>
      <td>${row.date}</td>
      <td>${row.seq}</td>
      <td>${row.idNo}</td>
      <td class="${statusCls}">${row.status}</td>
    `;
    tr.addEventListener("click", () => {
      tbody.querySelectorAll("tr").forEach((r) => r.classList.remove("selected"));
      tr.classList.add("selected");
      document.getElementById("logReqBox").value = row.req;
      document.getElementById("logResBox").value = row.res;
    });
    tbody.appendChild(tr);
  });

  document.getElementById("logReqBox").value = list[0].req;
  document.getElementById("logResBox").value = list[0].res;
  setStatus(`채널전문로그가 조회되었습니다. (${list.length}건)`);
});

document.getElementById("btnResetLog").addEventListener("click", () => {
  document.getElementById("selBizType").value = "";
  document.getElementById("selMsgCode").value = "";
  document.getElementById("selLogStatus").value = "";
  document.querySelector("#gridMsgLog tbody").innerHTML = `<tr><td colspan="9" class="empty-cell">조회 조건을 입력 후 [조회] 버튼을 눌러주세요.</td></tr>`;
  document.getElementById("logReqBox").value = "";
  document.getElementById("logResBox").value = "";
  setStatus("화면이 초기화되었습니다.");
});

// =========================================================
// 6. [03.채널유입경로조회] 조회 및 초기화
// =========================================================
document.getElementById("btnSearchInflow").addEventListener("click", () => {
  const kwPrdt = document.getElementById("searchInflowPrdt").value.trim();
  const kwReq = document.getElementById("searchInflowReqNo").value.trim().toUpperCase();

  const list = inflowSampleData.filter((item) => {
    return (!kwPrdt || item.prdtCd.includes(kwPrdt)) &&
           (!kwReq || item.reqNo.includes(kwReq));
  });

  const mainTbody = document.querySelector("#gridInflowMain tbody");
  const subTbody = document.querySelector("#gridInflowSub tbody");
  mainTbody.innerHTML = "";

  if (list.length === 0) {
    mainTbody.innerHTML = `<tr><td colspan="11" class="empty-cell">조회된 유입경로 정보가 없습니다.</td></tr>`;
    subTbody.innerHTML = `<tr><td colspan="10" class="empty-cell">조회된 상세 데이터가 없습니다.</td></tr>`;
    return;
  }

  function renderInflowDetails(details) {
    subTbody.innerHTML = "";
    details.forEach((d) => {
      const dTr = document.createElement("tr");
      dTr.innerHTML = `
        <td>${d.seq}</td>
        <td>${d.reqNo}</td>
        <td>${d.state}</td>
        <td>${d.desc}</td>
        <td>${d.dt}</td>
        <td>${d.bg}</td>
        <td>${d.end}</td>
        <td>${d.emp}</td>
        <td>${d.inDt}</td>
        <td>${d.modDt}</td>
      `;
      subTbody.appendChild(dTr);
    });
  }

  list.forEach((row, idx) => {
    const tr = document.createElement("tr");
    if (idx === 0) tr.classList.add("selected");
    tr.innerHTML = `
      <td>${row.prdtCd}</td>
      <td>${row.prdtNm}</td>
      <td>${row.reqNo}</td>
      <td>${row.chId}</td>
      <td>${row.chNm}</td>
      <td>${row.basis}</td>
      <td>${row.prog}</td>
      <td>${row.grpNo}</td>
      <td>${row.custNm}</td>
      <td>${row.emp}</td>
      <td>${row.channel}</td>
    `;
    tr.addEventListener("click", () => {
      mainTbody.querySelectorAll("tr").forEach((r) => r.classList.remove("selected"));
      tr.classList.add("selected");
      renderInflowDetails(row.details);
    });
    mainTbody.appendChild(tr);
  });

  renderInflowDetails(list[0].details);
  setStatus(`채널유입경로가 조회되었습니다. (${list.length}건)`);
});

document.getElementById("btnResetInflow").addEventListener("click", () => {
  document.getElementById("searchInflowPrdt").value = "";
  document.getElementById("searchInflowReqNo").value = "";
  document.querySelector("#gridInflowMain tbody").innerHTML = `<tr><td colspan="11" class="empty-cell">조회 조건을 입력 후 [조회] 버튼을 눌러주세요.</td></tr>`;
  document.querySelector("#gridInflowSub tbody").innerHTML = `<tr><td colspan="10" class="empty-cell">상단 목록에서 행을 선택하면 상세정보가 표시됩니다.</td></tr>`;
  setStatus("화면이 초기화되었습니다.");
});
