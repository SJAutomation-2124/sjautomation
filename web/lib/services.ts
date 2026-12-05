// 사업분야 아래 특화 서비스 페이지 (/business/[slug]).
// 검색으로 바로 들어오는 분들을 위한 페이지라, 찾는 말(노후 장비 개조, 서보 튜닝 등)을 제목 · 본문에 그대로 씁니다.
// 내용은 실제 실적에 있는 것만 적고, 각 방법마다 근거가 되는 실적을 연결합니다.

export type ServiceMethod = { title: string; desc: string; works: string[] };
export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  tag: string;
  title: string;
  /** 메인 화면 링크에 쓰는 한 줄 소개. */
  short: string;
  /** 검색 결과에 보이는 제목 (사이트 이름은 자동으로 붙습니다). */
  seoTitle: string;
  description: string;
  img: string;
  imgAlt: string;
  imgPosition?: string;
  lead: string[];
  /** 이럴 때 맡겨 주세요 */
  needs: string[];
  methods: ServiceMethod[];
  /** 본문 끝에 덧붙이는 한 단락 (위치 안내 등). */
  note?: { title: string; text: string };
  faqs: ServiceFaq[];
  keywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'retrofit',
    tag: 'RETROFIT',
    title: '노후 장비 개조 · 리트로핏',
    short: '새 장비를 사지 않고, 쓰던 기계의 조작부 · 제어부만 바꿔 살립니다.',
    seoTitle: '노후 장비 개조 · CNC 리트로핏 · 컨트롤러 교체',
    description:
      '새 장비를 사지 않고 쓰던 기계를 살립니다. 노후 CNC · 절곡기 · 절단기의 조작부를 터치 HMI로 바꾸고, 오래된 CNC에 DNC 전송기를 붙이고, 수동 장비를 CNC로 개조하고, 기존 설비에 실시간 모니터링을 붙입니다. 경기 화성 에스제이모션.',
    img: '/images/works/press-brake-hmi-before-after.jpg',
    imgAlt: '기존 LCD · 키패드 절곡기 컨트롤러와 같은 기판에 붙인 터치 PC HMI',
    imgPosition: 'center',
    lead: [
      '기계 몸체는 멀쩡한데 조작부가 낡았거나, 요즘 방식으로 가공 프로그램을 넣을 수 없거나, 사람 손이 너무 많이 가서 장비를 바꿔야 하나 고민될 때가 있습니다.',
      '에스제이모션은 기계는 그대로 살리고, 바꿔야 하는 부분만 바꿉니다. 기계 몸체와 지그, 작업자가 익숙한 작업 방식은 그대로 두고 조작부 · 제어부 · 데이터 연결을 손봅니다.',
    ],
    needs: [
      '컨트롤러 화면이 작고 키패드 조작이 불편해, 작업자가 프로그램을 한눈에 보기 어려울 때',
      'PC에서 만든 가공 프로그램을 오래된 CNC에 넣을 방법이 마땅치 않을 때',
      '수동 장비로 같은 가공을 반복하느라 사람 손이 많이 갈 때',
      '길이 맞춤 · 곡률 맞춤을 매번 작업자 감으로 하고 있을 때',
      '장비가 지금 몇 개째 만들고 있는지 현장에 가야만 알 수 있을 때',
    ],
    methods: [
      {
        title: '조작부만 새로 — 터치 PC HMI 전환',
        desc: '기판과 축 제어는 그대로 두고, LCD · 키패드 대신 산업용 터치 PC로 조작하게 바꿉니다. 프로그램과 설정은 PC 파일로 남아 USB로 백업하고 다른 기계로 옮길 수 있습니다.',
        works: ['press-brake-touch-hmi-simulator'],
      },
      {
        title: '오래된 CNC에 프로그램 전송 — DNC 전송기',
        desc: '1999년식 CNC 밀링의 FANUC 컨트롤러에 시리얼 통신으로 붙어, PC에서 받은 가공 프로그램을 저장해 두었다가 장비로 보내 줍니다. 장비를 바꾸지 않고 PC에서 만든 프로그램을 계속 쓸 수 있습니다.',
        works: ['cnc-milling-dnc-transmitter'],
      },
      {
        title: '수동 장비를 CNC로 — 전용 가공기 개조',
        desc: '상용 CNC 가공기로는 잘 되지 않던 부품을 위해 수동 밀링기를 전용 CNC 가공기로 개조했습니다. 입력한 공정표대로 반복 가공합니다.',
        works: ['cnc-retrofit'],
      },
      {
        title: '쓰던 장비에 컨트롤러 추가',
        desc: '롤링기에 롤 높이를 단계별로 내려 주는 전용 컨트롤러를, 판재 절단에 남은 길이를 자동 계산하는 2축 프런트게이지 컨트롤러를 붙였습니다. 작업자 감에 맡기던 맞춤을 장비가 합니다.',
        works: ['steel-rolling', 'frontgauge-calculator'],
      },
      {
        title: '장비는 그대로, 데이터만 꺼내기 — 실시간 모니터링',
        desc: '기존 절곡기 · 절단기의 축 위치와 생산 수량을 꺼내, 장비 앞에 가지 않아도 실시간으로 보게 했습니다. 기존 설비를 바꾸지 않고 붙일 수 있습니다.',
        works: ['press-brake-scada'],
      },
    ],
    faqs: [
      {
        q: '새 장비를 사는 것보다 부담이 적은가요?',
        a: '기계 몸체와 지그를 그대로 쓰므로, 새 장비를 들이는 것보다 비용과 설치 부담을 줄일 수 있습니다. 다만 기계 자체가 많이 상했다면 교체가 나을 수도 있어, 현장을 보고 개조와 교체 중 어느 쪽이 나은지 말씀드립니다.',
      },
      {
        q: '오래된 장비도 개조할 수 있나요?',
        a: '1999년식 CNC 밀링에 DNC 전송기를 붙인 사례처럼 연식이 오래된 장비도 방법을 찾아볼 수 있습니다. 먼저 컨트롤러 종류와 통신 방식, 기계 상태를 확인합니다.',
      },
      {
        q: '개조하는 동안 장비를 얼마나 세워야 하나요?',
        a: '개조 범위에 따라 다릅니다. 조작부만 바꾸거나 전송기를 붙이는 일은 기존 제어부를 크게 건드리지 않고, 수동 장비를 CNC로 바꾸는 일은 더 걸립니다. 일정은 사양 협의 때 생산 일정에 맞춰 함께 잡습니다.',
      },
      {
        q: '일부만 맡겨도 되나요?',
        a: '네. 조작 화면만, 모니터링만, 또는 진단과 개조 방향 검토만 맡기셔도 됩니다.',
      },
    ],
    keywords: ['노후 장비 개조', '노후 CNC 개조', 'CNC 리트로핏', '리트로핏', '컨트롤러 교체', '절곡기 컨트롤러', '터치 HMI 전환', 'DNC 전송기', 'CNC 개조', '설비 모니터링'],
  },
  {
    slug: 'motion-tuning',
    tag: 'MOTION TUNING',
    title: '모션 제어 · 서보 튜닝',
    short: '장비는 그대로 두고, 서보 튜닝과 모션 제어만 따로 맡기실 수 있습니다.',
    seoTitle: '서보 튜닝 · 모션 제어 외주 — ACS · Elmo · PLC · 임베디드',
    description:
      '장비 제작사와 연구실을 위한 모션 제어 · 서보 튜닝. ACS Motion Control · Elmo · Delta Tau · LS ELECTRIC · BECKHOFF · MITSUBISHI 제어기 프로그램과 튜닝, 고속 IO, ARM 임베디드 보드 · 펌웨어, 전용 HMI까지. 경기 화성 에스제이모션.',
    img: '/images/works/servo-tuner-render.png',
    imgAlt: '서보 게인을 조정하며 명령과 응답 파형을 비교하는 튜닝 화면',
    imgPosition: 'center',
    lead: [
      '장비는 만들었는데 축이 떨리거나, 목표 위치에 늦게 들어가거나, 상용 제어기로는 원하는 동작이 나오지 않을 때 제어 부분만 따로 맡기실 수 있습니다.',
      '반도체 · 디스플레이 장비에서 많이 쓰는 ACS · Elmo 모션 제어기부터 PLC, 직접 설계하는 ARM 임베디드 보드까지 필요한 층위에서 해결합니다. 제어기를 파는 것이 아니라, 쓰시는 제어기로 프로그램 · 튜닝 · 시운전을 맡습니다.',
    ],
    needs: [
      '서보 축이 떨리거나 오버슈트 · 추종 지연이 생겨 게인을 다시 잡아야 할 때',
      '장비마다 서보 제조사가 달라 튜닝 방법이 제각각일 때',
      'ACS · Elmo 같은 모션 제어기를 장비나 실험 장치에 처음 적용할 때',
      '일반 PLC로는 잡기 어려운 짧은 신호나 빠른 응답이 필요할 때',
      '여러 기종의 컨트롤러 기판과 펌웨어를 하나로 정리하고 싶을 때',
    ],
    methods: [
      {
        title: '서보 튜닝 — 파형을 보며 게인 조정',
        desc: '서보 축에 사각파 · 사인파 명령을 넣고 응답 파형을 보면서 게인을 조정합니다. LS ELECTRIC, BECKHOFF, MITSUBISHI 등 제조사가 달라도 같은 방식으로 튜닝합니다.',
        works: ['servo-tuner-hmi'],
      },
      {
        title: '모션 제어기 적용 — 하드웨어와 제어 API',
        desc: 'Elmo 서보 드라이브를 제어하는 하드웨어와 전용 API 클래스를 만들어, 연구실이 그 위에서 바로 로봇 제어 프로그램을 짤 수 있게 했습니다.',
        works: ['elmo-drive-control-platform'],
      },
      {
        title: '고속 IO · 정밀 측정',
        desc: '일반 PLC로는 잡기 어려운 짧은 신호를 다루는 IO 모듈을 만들고, 입력에서 출력까지의 응답 시간을 오실로스코프 파형으로 확인한 뒤 납품했습니다.',
        works: ['io-precision-measure'],
      },
      {
        title: '임베디드 보드 · 펌웨어',
        desc: '여러 기종의 컨트롤러가 기판 한 종류와 펌웨어 하나로 돌도록 회로를 설계 · 제작하고 펌웨어를 통합했습니다. 기존 기판에 통신을 넣어 PC와 잇는 일도 합니다.',
        works: ['multi-model-embedded-board', 'press-brake-touch-hmi-simulator'],
      },
      {
        title: '전용 HMI · 시뮬레이터로 먼저 검증',
        desc: '실제 기판에 보내는 것과 같은 명령을 받는 기계 시뮬레이터로, 기계를 움직이기 전에 동작과 간섭을 화면에서 먼저 확인합니다.',
        works: ['press-brake-touch-hmi-simulator'],
      },
    ],
    note: {
      title: '경기 남부 장비 현장과 가깝습니다',
      text: '에스제이모션은 경기 화성에 있습니다. 화성 · 평택 · 오산 · 수원 · 용인 · 안성 등 경기 남부의 장비 제작 현장과 가까워, 튜닝과 시운전 때 직접 찾아가 장비 앞에서 함께 확인하기 좋습니다.',
    },
    faqs: [
      {
        q: '제어기나 서보 드라이브를 판매하나요?',
        a: '판매하지 않습니다. 고객이 쓰는 제어기와 드라이브를 바탕으로 프로그램 · 튜닝 · 시운전을 맡습니다. 제어기 선정 단계부터 함께 검토할 수도 있습니다.',
      },
      {
        q: '장비는 이미 만들었고 튜닝만 필요해도 되나요?',
        a: '네. 기구와 전장은 이미 갖춰져 있고 제어 프로그램이나 서보 튜닝만 필요한 경우도 맡습니다.',
      },
      {
        q: '어떤 제어기를 다루나요?',
        a: 'ACS Motion Control, Elmo, OMRON(델타타우, Delta Tau 포함), LS ELECTRIC, MITSUBISHI, BECKHOFF 제어기와, 상용 제품으로 안 되는 부분은 ARM 기반 커스텀 보드로 대응합니다.',
      },
      {
        q: '도면과 프로그램은 어떻게 관리하나요?',
        a: '받은 도면과 프로그램은 해당 작업에만 쓰고, 외부 AI 서비스 등에 함부로 올리지 않습니다.',
      },
    ],
    keywords: ['서보 튜닝', '서보 튜닝 외주', '모션 제어 외주', '모션 제어기', 'ACS 튜닝', 'ACS Motion Control', 'Elmo 튜닝', 'Elmo 서보 드라이브', '게인 튜닝', '임베디드 펌웨어', '경기 남부 자동화'],
  },
];
