/* Evidence for the ISPP word-line RC delay branch. */
(() => {
  'use strict';
  const checkedAt = '2026-12-04';
  const topic = {
    paperLabels: {
      'RC-KO16':'Ko 2016 · IPW', 'RC-KO19':'Ko 2019 · WL 구동', 'RC-MT21':'Matsuyama · RC',
      'RC-AHN25':'안상태 · Vth 모델', U4ee046ac:'Du · APP', Ue389a07c:'Nam · Pareto'
    },
    id: 'ispp-rc-delay', parent: 'ispp', group: 'operation', x: 920, y: 470,
    label: 'RC delay', defaultEdgeScope: 'all', ko: 'RC delay · 워드라인 지연',
    description: '드라이버 펄스가 분포 RC를 거쳐 셀까지 전달되는 과정과 program·verify 타이밍을 살펴봅니다. 실선 화살표는 확인된 직접 인용이고 점선 ?는 같은 조건에서 검증할 질문입니다.',
    question: '위치별 WL 파형을 고려하면 유효 프로그램 폭, 최종 Vth 분포, 총 program–verify 시간은 어떻게 달라질까?'
  };
  const ko16 = 'RC-KO16', ko19 = 'RC-KO19', mats = 'RC-MT21', ahn = 'RC-AHN25';
  const du = 'U4ee046ac', nam = 'Ue389a07c';
  const ko16Url = 'https://yonsei.elsevierpure.com/en/publications/comparative-study-of-wl-driving-method-for-high-capacity-nand-fla/';
  const ko19Url = 'https://yonsei.elsevierpure.com/en/publications/variation-tolerant-wl-driving-scheme-for-high-capacity-nand-flash/';
  const matsUrl = 'https://shizuoka.repo.nii.ac.jp/record/13310/files/210602001.pdf';
  const ahnUrl = 'https://dl.nanet.go.kr/detail/KDMT12025000054011';
  const duUrl = 'https://doi.org/10.1109/JEDS.2020.3041088';
  const namUrl = 'https://doi.org/10.1109/TED.2024.3469186';
  const abstract = '공개 기관 초록 확인';
  const pdf = '원문 PDF 확인';
  const thesisScope = '국회도서관 공개 초록·목차 확인';
  const evidence = (paperId, url, locator, note) => ({paperId, url, locator, note});
  const ko16Evidence = evidence(ko16, ko16Url, '연세대 연구정보 · Abstract',
    '16-KB page의 기생 RC를 포함한 HSPICE 비교에서 IPW로 후반 loop의 작은 ΔVth를 보완했다.');
  const ko19Evidence = evidence(ko19, ko19Url, '연세대 연구정보 · Abstract',
    '512-Gb planar NAND의 주변회로 모델에서 3단계 VPGM 제어와 fast-verify 구동을 평가했다.');
  const matsEvidence = evidence(mats, matsUrl, '§2.3, §3.5–3.6, Table 4',
    '접지와 인접 선로 결합을 포함한 분포 RC 응답에서 overdrive와 최적 폭을 도출하고, driver 저항의 영향을 분석했다.');
  const ahnEvidence = evidence(ahn, ahnUrl, '공개 초록 및 제2–4장 목차',
    'SPICE로 위치별 WL 파형을 추출하고, 콤팩트 모델의 Vth 예측을 TCAD와 비교했다.');
  const duEvidence = evidence(du, duUrl, 'pp. 103–106 · Fig. 2, 4, 6–7',
    '추가 verify로 셀을 분류한 뒤 WL·BL로 유효 폭과 주입을 제어했으며 TLC 실측에서 분포와 시간을 비교했다.');
  const namEvidence = evidence(nam, namUrl, 'pp. 6715–6717 · Fig. 6–8, Table I',
    '고정 폭과 면적 제약의 ML Pareto 파형을 실측으로 검증했다. RC delay가 임의 파형의 구현을 제약할 때 단순 하강 계단형을 대안으로 제안했다.');
  const papers = [
    {
      id: ko16, title: 'Comparative Study of WL Driving Method for High-Capacity NAND Flash Memory',
      shortTitle: '후반 ISPP 폭 증가', year: 2016, venue: 'ICEIC', doi: '10.1109/ELINFOCOM.2016.7562960',
      bibliography: 'ICEIC 2016, pp. 1–4',
      authors: ['Junyoung Ko', 'Younghwi Yang', 'Seong Ook Jung', 'Jisu Kim', 'Cheon An Lee', 'Young Sun Min', 'Jin Young Chun', 'Moosung Kim'],
      topics: [topic.id, 'ispp', 'program', '3d'], family: 'control', approach: 'FPW · IPW 비교',
      deviceScope: '256-Gb V-NAND', conditions: '16-KB page, 0.25 µm PTM, 기생 RC 포함 HSPICE',
      summary: '전압과 함께 펄스 폭을 늘려 후반 ISPP loop에서 작아지는 ΔVth를 보완한다.',
      problem: '고정 폭 ISPP에서 후반 ΔVth가 작아져 프로그램 시간이 길어진다.',
      method: '고정 폭(FPW)과 증가 폭(IPW)을 비교하고 좁은 최종 Vth 분포를 고려해 폭을 조정한다.',
      finding: ko16Evidence.note, limitation: '폭 스케줄과 정량적인 tPROG 차이는 본문 확인이 필요하다.',
      verification: {level:'abstract', label:abstract, detail:'연세대에 공개된 저자 초록과 DOI로 확인했다.'},
      sourceUrl:ko16Url, sourceLabel:'연세대 공개 초록', evidence:[ko16Evidence]
    },
    {
      id: ko19, title: 'Variation-Tolerant WL Driving Scheme for High-Capacity NAND Flash Memory',
      shortTitle: 'WL overshoot · fast verify', year: 2019, venue: 'IEEE TVLSI', doi: '10.1109/TVLSI.2019.2912081',
      bibliography: 'IEEE TVLSI 27(8), 1828–1839 (2019)',
      authors: ['Junyoung Ko', 'Younghwi Yang', 'Jisu Kim', 'Cheonan Lee', 'Young Sun Min', 'Jinyoung Chun', 'Moo Sung Kim', 'Seong Ook Jung'],
      topics: [topic.id, 'ispp', 'planar', 'periphery'], family: 'circuit', approach: '3단계 VPGM · fast verify',
      deviceScope: '512-Gb planar NAND', conditions: '삼성 주변회로 트랜지스터 모델 기반 HSPICE',
      summary: 'RC 편차에서 프로그램 전압 overshoot와 verify 지연을 각각 다룬다.',
      problem: '기존 under-driving에 기생 RC 편차가 겹치면 VPGM overshoot가 생겨 Vth 분포가 넓어질 수 있다.',
      method: 'VTWLUDS의 3단계 VPGM 제어와 FVWLDS의 fast-verify 구동을 적용한다.',
      finding: '초록은 두 방식을 결합한 총 프로그램 시간 1,304 µs를 시뮬레이션으로 보고한다.',
      limitation: '3D NAND 재현과 각 구동 단계의 세부 조건은 별도 확인이 필요하다.',
      verification: {level:'abstract', label:abstract, detail:'연세대에 공개된 저자 초록과 DOI로 확인했다.'},
      sourceUrl:ko19Url, sourceLabel:'연세대 공개 초록', evidence:[ko19Evidence]
    },
    {
      id: mats, title: 'A Circuit Analysis of Pre-Emphasis Pulses for RC Delay Lines',
      shortTitle: '분포 RC와 pre-emphasis', year: 2021, venue: 'IEICE Trans. Fundamentals', doi: '10.1587/transfun.2020EAP1083',
      bibliography: 'IEICE Trans. Fundamentals E104-A(6), 912–926 (2021)',
      authors: ['Kazuki Matsuyama', 'Toru Tanzawa'],
      topics: [topic.id, 'periphery', 'physics'], family: 'analysis', approach: '분포 RC 회로 해석',
      deviceScope: '3D NAND에 적용 가능한 RC 선로', conditions: '0.18 µm CMOS RC 테스트 회로',
      summary: '초기 overdrive가 주어졌을 때 목표 전압으로 가장 빨리 정착하는 pre-emphasis 폭을 계산한다.',
      problem: '선로 끝에서 전압 정착이 느리고, overdrive가 과하면 overshoot와 정착 비용이 커질 수 있다.',
      method: matsEvidence.note,
      finding: '단일 및 결합 RC 테스트 선로의 최소 지연 계산과 측정이 5% 이내에서 일치했다.',
      limitation: '측정 지표는 RC 테스트 선로의 정착시간이다. NAND 셀의 Vth와 tPROG는 추가 검증 대상이다.',
      verification: {level:'pdf', label:pdf, detail:'시즈오카대 공개 원문에서 식·테스트 회로와 Table 4를 확인했다.'},
      sourceUrl:matsUrl, sourceLabel:'시즈오카대 공개 원문', evidence:[matsEvidence]
    },
    {
      id: ahn, title: '3차원 낸드 플래시 메모리에서 워드 라인 RC Delay에 따른 프로그램 파형 및 문턱 전압 모델링',
      shortTitle: '로컬 WL 파형과 Vth 모델', year: 2025, venue: '서울과학기술대 석사학위논문', doi: '',
      bibliography: '서울과학기술대학교 대학원, 2025.08. KDMT12025000054011',
      authors: ['안상태'], topics: [topic.id, '3d', 'ispp', 'physics'], family: 'analysis', approach: 'SPICE · 콤팩트 프로그램 모델',
      deviceScope: '3D NAND', conditions: 'SPICE 로컬 WL 파형과 TCAD 결과 비교',
      summary: '위치별 프로그램 파형을 SPICE로 추출하고 셀의 ΔVth를 콤팩트 모델로 예측한다.',
      problem: 'WL RC가 위치별 파형과 전하 주입을 바꾸면 같은 입력에서 셀의 Vth가 달라질 수 있다.',
      method: '공개 목차에 WL-WL·WL-channel 커패시턴스, WL 저항, 터널링 전류 및 과도 동작 모델을 분리해 제시한다.',
      finding: ahnEvidence.note,
      limitation: '치수별 변화 방향, 정량 오차, 실측 검증 여부는 본문 확인이 필요하다.',
      verification: {level:'abstract', label:thesisScope, detail:'서울과학기술대 석사학위논문(2025.08). 초록과 제2–4장 제목 및 소제목을 확인했다.'},
      sourceUrl:ahnUrl, sourceLabel:'국회도서관 서지 · 초록 · 목차', evidence:[ahnEvidence]
    }
  ];
  const position = (ev, conditions, verificationScope) => ({
    paperId:ev.paperId, url:ev.url, locator:ev.locator, claim:ev.note, conditions, verificationScope
  });
  const compare = (id, title, shortLabel, positions, gap, test, caution) => {
    const paperIds = positions.map(p => p.paperId);
    return {
      id:`gap-ispp-rc-${id}`, title, shortLabel, checkedAt, paperIds, positions,
      topics:[topic.id], category:'ISPP · RC delay', confidence:'source_grounded_question',
      relationLabel:'검증할 조건', question:title, gap, proposedTest:test, caution,
      pairs:[{source:paperIds[0], target:paperIds[1], label:shortLabel, reason:gap, test}]
    };
  };
  const questions = [
    compare('width-app', '후반 루프의 폭 증가와 APP는 같은 RC 조건에서 어떤 차이가 날까?', '증가 폭 ↔ APP', [
      position(ko16Evidence,'256-Gb V-NAND, 16-KB page의 기생 RC를 포함한 HSPICE',abstract),
      position(duEvidence,'64층 charge-trap TLC 3D NAND. WL·BL 제어와 추가 verify를 함께 사용',pdf)
    ], 'IPW의 후반 보상과 APP의 셀별 프로그램 제어를 동일한 위치별 RC 조건에서 비교해야 각 동작의 기여를 분리할 수 있다.',
    '같은 소자에서 고정 폭, 증가 폭, WL 2단만 적용, APP를 비교한다. near/mid/far의 로컬 WL 파형, ΔVth, verify 횟수와 총 프로그램 시간을 기록한다.',
    'Du는 Ko 2016을 실제로 인용한다. 이 점선은 인용선과 별개인 비교 실험이다.'),
    compare('settle-overshoot', 'RC 편차가 있어도 빠른 정착과 overshoot 제한을 함께 달성할까?', '정착 ↔ overshoot', [
      position(ko19Evidence,'512-Gb planar NAND의 HSPICE, 3단 VPGM 제어 및 fast verify',abstract),
      position(matsEvidence,'분포 RC 테스트 회로와 결합 모델, 허용 전압 오차 내 정착',pdf)
    ], 'Planar NAND의 3단 구동과 RC 선로의 초기 overdrive는 구조와 검증 지표가 다르다. 3D NAND 구동 시 동일한 정착·피크 제약에서 함께 평가할 수 있다.',
    '같은 3D WL·디코더 모델에서 인접 WL 전환 시점, Rdriver, Rwl, 결합 C를 바꾸며 상승시간, 정착시간, overshoot, verify 지연을 비교한다.',
    'Ko 2019는 공개 초록 기준이다. 세부 구동 조건을 확인한 뒤 정확한 회로 대조 실험을 설계해야 한다.'),
    compare('settle-injection', '가장 빨리 정착하는 WL 파형이 Vth 위치 편차도 줄일까?', '정착 ↔ ΔVth', [
      position(matsEvidence,'분포 RC 선로 응답 및 pre-emphasis 최적 폭',pdf),
      position(ahnEvidence,'3D NAND의 위치별 SPICE 파형과 Vth 콤팩트 모델',thesisScope)
    ], 'RC 노드의 정착시간과 주입 전계의 시간 이력은 서로 다른 측정량이다. 정착 최적 파형이 가장 좁은 Vth 분포를 만드는지는 위치별 검증이 필요하다.',
    '동일한 near/mid/far RC 파형을 프로그램 모델에 전달한다. 정착시간 기준 최적 파형과 ΔVth 기준 최적 파형을 같은 전압·폭 예산에서 비교하고 TCAD 또는 실측으로 확인한다.',
    '학위논문의 구체적인 위치별 결과와 오차는 본문을 확보해 확인해야 한다.'),
    compare('pareto-delivery', '하강 계단형 Pareto 파형의 이득이 WL 끝에서도 남을까?', '로컬 파형 ↔ Pareto', [
      position(ahnEvidence,'3D NAND SPICE 로컬 파형 → 콤팩트 프로그램 모델 → TCAD 비교',thesisScope),
      position(namEvidence,'128층 TLC 실측 및 보정 TCAD. 약 100 µs 고정 폭과 동일 파형 면적, 목표 셀과 Y-mode disturb',pdf)
    ], 'Nam의 계단형 후보가 드라이버에서 셀까지 전달되면서 모서리와 피크가 바뀌면, 프로그램 이득과 disturb 순위도 달라질 수 있다.',
    '직사각형·단순 하강 계단형·Pareto 후보를 같은 분포 RC에 인가하고 위치별 로컬 파형을 저장한다. 목표 Vth와 분포를 맞춘 상태에서 시간, 공급단 에너지, Y-mode disturb를 대조한다.',
    '파형 최적화 논문의 결과와 로컬 WL 모델을 연결한 검증 질문이며, 논문 간 결과 상충을 주장하지 않는다.')
  ];
  const citation = {
    id:'cite-ispp-rc-du21-ko16', source:du, target:ko16, type:'cites', status:'citation_verified',
    checkedAt, note:'Du et al.은 후반 ISPP loop에서 펄스 폭을 늘려 WL 먼 쪽 셀의 RC 영향을 보완한 선행연구로 Ko et al.을 인용한다.',
    evidence:[evidence(du, duUrl, 'pp. 102–103 · Introduction; p. 107 · Ref. [12]',
      '참고문헌 [12]의 제목 및 DOI(10.1109/ELINFOCOM.2016.7562960), 도입부의 인용 문맥을 확인했다.')]
  };
  function apply(D) {
    D.concepts.push(topic);
    D.papers.push(...papers.map(p => ({
      ...p, checkedAt, publishedReference:true, owned:false, personal:false, publisherVerified:false,
      graphLabel:p.shortTitle
    })));
    for (const [id, ev, label] of [
      [du, duEvidence, 'APP · 유효 펄스 폭'], [nam, namEvidence, 'ML Pareto · 하강 계단형']
    ]) {
      const p = D.papers.find(p => p.id === id);
      p.topics = [...new Set([...p.topics, topic.id])];
      p.graphLabel = label;
      p.evidence = [...p.evidence, ev];
    }
    const app = D.papers.find(p => p.id === du);
    Object.assign(app, {
      authors:['Zhichao Du','Shuang Li','Yu Wang','Xiang Fu','Fei Liu','Qi Wang','Zongliang Huo'],
      bibliography:'IEEE JEDS 9, 102–107 (2021)', checkedAt, family:'control',
      approach:'추가 verify · WL/BL 유효 폭 제어',
      verification:{level:'pdf',label:pdf,detail:'보유한 IEEE 원문에서 Fig. 2, 4, 6–7과 참고문헌 [12] 확인.'},
      summary:'추가 verify로 셀을 분류하고 WL·BL 제어로 유효 폭을 달리해 Vth 분포와 시간을 개선한다.',
      problem:'느린 셀의 프로그램 시간과 목표 근처 셀의 overshoot가 TLC의 분포 폭을 제약한다.',
      method:'WL 후반 전압을 높이며 목표에 가까운 셀은 BL을 올려 주입을 억제한다.',
      finding:'일반 ISPP 대비 Vth 분포 폭이 평균 약 15% 좁았다. 유사한 분포 폭 조건의 별도 비교에서는 프로그램 시간이 약 21% 짧았다.',
      conditions:'64층 charge-trap TLC NAND, FPGA 기반 실측. ΔVPGM 0.5 V APP와 약 0.35 V 일반 ISPP를 유사 분포 폭 기준으로 비교.',
      limitation:'APP의 효과는 WL 구동·BL 제어·추가 verify의 합산 결과다. 동일 WL 내 거리별 RC 기여는 분리 검증이 필요하다.',
      sourceUrl:duUrl,sourceLabel:'IEEE 원문'
    });
    D.relations.push(citation);
    D.questions.push(...questions);
    D.checkedAt = checkedAt;
    D.description = `공개 문헌 ${D.papers.length}편의 서지·주제 분류와 확인된 관계를 탐색합니다. 원문과 초록의 확인 범위를 논문별로 표시합니다.`;
    return D;
  }
  window.NAND_ISPP_RC = {apply};
})();
