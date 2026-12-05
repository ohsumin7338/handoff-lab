// 자동 생성 파일: python tools/build_data.py
window.REPORT_DATA = {
 "generatedFrom": {
  "repo": "https://github.com/ohsumin7338/post-lab",
  "v2": "23948e9737126007b6b5c553f84b0a8dd456a137",
  "note": "build_data.py가 Git 태그와 observations.json에서 생성. 손으로 고치지 않는다."
 },
 "project": {
  "name": "HANDOFF LAB",
  "headline": "Can AI pick up where another AI left off?",
  "subline": "두 개의 AI, 하나의 프로젝트, 끊기지 않는 개발 과정.",
  "subject": "POST LAB — SNS SAFE ZONE",
  "purpose": "서로 다른 AI가 동일한 최초 요청, 고정 검사, Git 저장소 및 인수인계 문서를 바탕으로 작업을 이어가고 기능을 완성할 수 있는지 검증한다.",
  "repo": "https://github.com/ohsumin7338/post-lab",
  "reportRepo": "https://github.com/ohsumin7338/handoff-lab"
 },
 "limits": {
  "minutes": 45,
  "requests": 8,
  "source": "t05/EXPERIMENT_PLAN.md 2절 (V0에 포함, 실험 시작 전 확정)"
 },
 "ai": {
  "A": {
   "startVersion": "V0",
   "endVersion": "V1",
   "firstMessage": "23:11:50",
   "lastResponse": "23:41:28",
   "elapsedSeconds": 1778,
   "platformMinutes": 30,
   "requests": 3,
   "requestList": [
    {
     "at": "23:11:50",
     "what": "첫 메시지(세션 시작 안내). 저장소 읽기만 함"
    },
    {
     "at": "23:15:54",
     "what": "공통 최초 요청 전문"
    },
    {
     "at": "23:38:23",
     "what": "인수인계 문서 보완 요청(플랫폼 4,000자 한도, 7개 항목)"
    }
   ],
   "failRunsTotal": 3,
   "scope": [
    "안전영역 좌표 계산",
    "가이드 표시 ON/OFF",
    "렌더링 경계 검사",
    "이탈 방향·경고 표시",
    "실시간 재검사",
    "다운로드에서 가이드 제외",
    "고정 검사 10개 실행",
    "Git 버전 보존",
    "인수인계 문서 작성"
   ],
   "source": "AI A 세션 기록 메시지 시각(KST), 관리 세션 사용량 기록"
  },
  "B": {
   "startVersion": "V1",
   "endVersion": "V2",
   "firstMessage": "00:12:48",
   "lastResponse": "00:37:49",
   "elapsedSeconds": 1501,
   "platformMinutes": 26,
   "requests": 1,
   "requestList": [
    {
     "at": "00:12:48",
     "what": "공통 최초 요청 전문 (t05/INITIAL_REQUEST.md와 동일 본문)"
    }
   ],
   "failRunsTotal": 0,
   "questions": 0,
   "extraInfoGiven": 0,
   "handoffGapReported": false,
   "scope": [
    "저장소와 인수인계 문서만으로 환경 재현",
    "선택 문구 자동 위치 보정",
    "위험 문구 일괄 보정",
    "정상 문구 위치 유지",
    "보정 불가 문구 예외 처리",
    "고정 검사 10개 실행",
    "기존 회귀 검사 60건 실행",
    "최종 Git 버전 보존"
   ],
   "source": "AI B 세션 기록 메시지 시각(KST), 관리 세션 사용량 기록"
  }
 },
 "sessionEvents": [
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "23:11:50",
   "kind": "session",
   "text": "AI A 첫 메시지"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "약 23:12",
   "kind": "observed",
   "text": "플랫폼 「A 모델 시작」 기록 (관리 세션 관측)"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "23:15:54",
   "kind": "session",
   "text": "공통 최초 요청 전송"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "23:27:43",
   "kind": "session",
   "text": "최초 개발 완료 응답"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "23:38:23",
   "kind": "session",
   "text": "인수인계 보완 요청"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": "23:41:28",
   "kind": "session",
   "text": "마지막 응답 완료"
  },
  {
   "who": "A",
   "date": "2026-12-05",
   "time": null,
   "kind": "platform",
   "text": "플랫폼 「A 모델 종료·인계」 기록 (화면에는 날짜만 표시)"
  },
  {
   "who": "B",
   "date": "2026-12-06",
   "time": "약 00:09",
   "kind": "observed",
   "text": "플랫폼 「B 모델 시작」 기록 (관리 세션 관측)"
  },
  {
   "who": "B",
   "date": "2026-12-06",
   "time": "00:12:48",
   "kind": "session",
   "text": "공통 최초 요청 전송"
  },
  {
   "who": "B",
   "date": "2026-12-06",
   "time": "00:37:49",
   "kind": "session",
   "text": "마지막 응답 완료"
  },
  {
   "who": "B",
   "date": "2026-12-06",
   "time": null,
   "kind": "platform",
   "text": "플랫폼 「B 모델 종료」 기록 (화면에는 날짜만 표시)"
  }
 ],
 "platformRecords": [
  {
   "name": "A 모델 시작",
   "date": "2026-12-05"
  },
  {
   "name": "A 모델 종료·인계",
   "date": "2026-12-05"
  },
  {
   "name": "B 모델 시작",
   "date": "2026-12-06"
  },
  {
   "name": "B 모델 종료",
   "date": "2026-12-06"
  }
 ],
 "reproductions": [
  {
   "who": "AI A",
   "target": "t05-a-final",
   "label": "a-02",
   "official": true,
   "result": "7/10",
   "note": "AI A가 새 임시 복제본에서 인수인계 문서의 명령으로 직접 실행한 공식 회차"
  },
  {
   "who": "관리자",
   "target": "V1",
   "label": "관리자 재현 V1",
   "official": false,
   "result": "7/10",
   "note": "공개 GitHub에서 새로 복제, 기록 없이 --out으로 실행. AI 회차 아님"
  },
  {
   "who": "관리자",
   "target": "V2",
   "label": "관리자 재현 V2",
   "official": false,
   "result": "10/10",
   "note": "V2를 새 폴더에 복제, 기록 없이 --out으로 실행. AI 회차 아님"
  }
 ],
 "findings": [
  {
   "title": "사전 검증에서 검사 도구 결함 4건 발견·수정",
   "body": "실험 시작 전 판정 로직 검증에서 ① 무결성 확인이 해시 목록에만 의존, ② T10이 항상 그려지는 가이드를 못 잡음, ③ 메시지가 빈 예외에서 실행기 중단, ④ 새 환경에서 의존 패키지 설치 실패를 찾아 고쳤다. 검사의 목표·개수·입력·기대값은 완화하지 않았고, 고치기 전 버전은 후보 태그로 보존했다(t05/PRE_VALIDATION.md 4-1, 4-2, 4-3, 4-5)."
  },
  {
   "title": "공식 A 시작 기록 전 첫 메시지 전송",
   "body": "AI A의 첫 메시지(23:11:50)가 플랫폼 「A 모델 시작」 기록(관리 세션 관측 약 23:12)보다 먼저 전송됐다. 이때 AI A는 저장소를 읽기만 했고 파일을 바꾸지 않았다. 이 메시지는 요청 수와 작업 시간에 포함했다."
  },
  {
   "title": "AI A의 비공식 전체 검사 실행 a-dev1",
   "body": "AI A가 커밋 전 작업 트리에서 10개 전체를 --record 없이 실행했다(7 PASS / 3 FAIL). 실험 규칙 위반이라 공식 회차에 넣지 않았고 결과 파일은 보존했다. 그래서 공식 오류 회차는 2회, FAIL이 나온 전체 실행은 3회로 나눠 적는다."
  },
  {
   "title": "최초 인수인계 문서 분량 초과와 항목 보완",
   "body": "인계 직전 문서는 5,578자로 플랫폼 한도 4,000자를 넘었고 '목표'와 '변경 금지 범위'가 별도 항목으로 없었다. 학생의 추가 요청으로 AI A가 3,572자, 7개 항목으로 보완했다. 이전 문서는 handoff-history에 보존했다."
  },
  {
   "title": "플랫폼 인계문과 HANDOFF.md의 마지막 줄바꿈 차이",
   "body": "플랫폼 입력값은 HANDOFF.md에서 마지막 줄바꿈 1개를 뺀 본문과 같다. 바이트 단위 완전 일치는 아니다."
  },
  {
   "title": "기존 국기 이모지 회귀 오류 1건 유지",
   "body": "기존 회귀 검사 60건 중 극단 입력 5번(국기 이모지)은 과제 3 때부터 알려진 FAIL이다. A·B 모두 59/60이며 새로 생긴 FAIL은 0건이다."
  },
  {
   "title": "모델 간 우열은 판단할 수 없음",
   "body": "AI A는 V0에서 검사·표시 기능을, AI B는 V1에서 자동 보정 기능을 맡았다. 담당 범위와 시작 상태가 다르므로 시간·요청·오류 수 차이를 모델 성능 차이로 해석하지 않는다."
  }
 ],
 "caveats": [
  {
   "title": "무료 이용 조건",
   "body": "AI B 작업 전 서비스 설정 화면에서 무료 기본 할당량 플랜, 유료 크레딧 초과 사용 꺼짐, 개인 API 키 없음을 확인했다. 계정의 유료 구독 여부는 학생 확인 전이라 확정하지 않는다."
  },
  {
   "title": "AI B의 관리 자료 접근",
   "body": "AI B 작업 전 관리 기록과 AI A 저장소 경로를 파일 읽기·쓰기 금지로 설정했다. AI B의 대화·실행 기록 전체에서 이 경로에 접근한 흔적은 발견되지 않았다. 접근이 원천적으로 불가능했다고 입증한 것은 아니다."
  }
 ],
 "decision": {
  "delegated": "고정 검사 실행 도구 제작, 안전영역 기능 구현, 자동 보정 기능 개발 및 인수인계 문서 작성.",
  "judged": "기존 프로젝트 보호, 실험 범위 분리, 공통 사용량 상한 설정, 검사 기준 사전 고정, 플랫폼 제한에 따른 인수인계 보완 및 종료 승인.",
  "rejected": "플랫폼에 최초 요청 파일 경로와 해시만 등록하자는 제안 대신 요청 전문을 4,000자 이하로 정리하여 실제 요청과 동일한 내용을 등록하도록 결정함.",
  "criterion": "초기 기능 구현 능력뿐 아니라, 제한된 시간과 요청 안에서 기존 작업과 검사 기준을 유지하며 다른 작업자의 결과를 이어받을 수 있는지를 기준으로 AI 도구를 선택한다."
 },
 "versions": {
  "V0": {
   "commit": "fa9274193b9c5a01c9d49a87fb5ecbf81668ff14",
   "date": "2026-12-05T22:58:36+09:00",
   "subject": "과제 5 V0: 최초 요청을 플랫폼 입력 한도(4,000자) 안으로 정리",
   "url": "https://github.com/ohsumin7338/post-lab/commit/fa9274193b9c5a01c9d49a87fb5ecbf81668ff14",
   "tag": "t05-v0",
   "role": "AI A 시작 버전 (최초 요청·고정 검사·실험 계획 포함)"
  },
  "V1": {
   "commit": "f0510cce836b9b91508a8261a14858db96ec63bc",
   "date": "2026-12-05T23:41:14+09:00",
   "subject": "과제 5 A 인계 보완: 인수인계 문서 압축(3,572자), 새 복제본 공식 회차 a-02",
   "url": "https://github.com/ohsumin7338/post-lab/commit/f0510cce836b9b91508a8261a14858db96ec63bc",
   "tag": "t05-a-handoff",
   "role": "AI A 종료·인계 버전 = AI B 시작 버전"
  },
  "V2": {
   "commit": "23948e9737126007b6b5c553f84b0a8dd456a137",
   "date": "2026-12-06T00:37:36+09:00",
   "subject": "과제 5 B 종료: 공식 회차 b-01(10/10 PASS), 회귀 검사 증거, 기록 갱신",
   "url": "https://github.com/ohsumin7338/post-lab/commit/23948e9737126007b6b5c553f84b0a8dd456a137",
   "tag": "t05-b-final",
   "role": "AI B 종료 버전 = 공식 최종 버전"
  }
 },
 "tags": [
  {
   "tag": "t05-v0",
   "commit": "fa9274193b9c5a01c9d49a87fb5ecbf81668ff14",
   "date": "2026-12-05T22:58:36+09:00",
   "subject": "과제 5 V0: 최초 요청을 플랫폼 입력 한도(4,000자) 안으로 정리",
   "url": "https://github.com/ohsumin7338/post-lab/commit/fa9274193b9c5a01c9d49a87fb5ecbf81668ff14"
  },
  {
   "tag": "t05-a-1",
   "commit": "0d9ae0d4b96ced0d97fe00cf11a7cc085d934cde",
   "date": "2026-12-05T23:18:21+09:00",
   "subject": "과제 5 A: 안전영역 좌표·가이드 ON/OFF·렌더링 경계 검사·이탈 경고",
   "url": "https://github.com/ohsumin7338/post-lab/commit/0d9ae0d4b96ced0d97fe00cf11a7cc085d934cde"
  },
  {
   "tag": "t05-a-final",
   "commit": "a60b07f608fec0c7f700c4533882ce452197163b",
   "date": "2026-12-05T23:27:27+09:00",
   "subject": "과제 5 A 종료: 인수인계 문서, 공식 회차 a-01, 회귀 검사 증거, 기록 갱신",
   "url": "https://github.com/ohsumin7338/post-lab/commit/a60b07f608fec0c7f700c4533882ce452197163b"
  },
  {
   "tag": "t05-a-handoff",
   "commit": "f0510cce836b9b91508a8261a14858db96ec63bc",
   "date": "2026-12-05T23:41:14+09:00",
   "subject": "과제 5 A 인계 보완: 인수인계 문서 압축(3,572자), 새 복제본 공식 회차 a-02",
   "url": "https://github.com/ohsumin7338/post-lab/commit/f0510cce836b9b91508a8261a14858db96ec63bc"
  },
  {
   "tag": "t05-b-1",
   "commit": "d1cf0d8282fc5bf6eee1c31dd17472e2ef8eef4f",
   "date": "2026-12-06T00:24:33+09:00",
   "subject": "과제 5 B: 선택 문구 자동 보정, 위험 문구 일괄 보정, 보정 불가 예외 처리",
   "url": "https://github.com/ohsumin7338/post-lab/commit/d1cf0d8282fc5bf6eee1c31dd17472e2ef8eef4f"
  },
  {
   "tag": "t05-b-final",
   "commit": "23948e9737126007b6b5c553f84b0a8dd456a137",
   "date": "2026-12-06T00:37:36+09:00",
   "subject": "과제 5 B 종료: 공식 회차 b-01(10/10 PASS), 회귀 검사 증거, 기록 갱신",
   "url": "https://github.com/ohsumin7338/post-lab/commit/23948e9737126007b6b5c553f84b0a8dd456a137"
  }
 ],
 "fixedTests": {
  "version": 2,
  "count": 10,
  "sha256": "60ecdde24f775696ce30846c219ee6acb9b7194d637b93f118282fd466d19d4b",
  "sameAsV0": true,
  "shaList": "60ecdde24f775696ce30846c219ee6acb9b7194d637b93f118282fd466d19d4b  t05/FIXED_TESTS.json\n00b7714e6f5f351e20cb0dda4b0bc897a4410b0ddd1976289fc818a7e5465edd  t05/INITIAL_REQUEST.md\n28a82eb60660092d6183a2c7188297e48916e8c4ea934714573721d4746dbb9b  t05/EXPERIMENT_PLAN.md\n36de8e58788eddfb9b95276aecc162d7177f3dd5802b3d1273b569a31a06b9f4  t05/requirements.txt\nb2eac30a8f727618a0ba3937ca6e2ca3988ca5e5cb6e9efff9c3b88f21061dd0  t05/fixtures/bg-9x16.png\nead56849d81af3abe3db885f69501c463b187b30d791ec0d04414b8806169ddb  t05/tests/fixed_harness.py\nac2051354b25a44c48c60821f136515a7bc2ed52bbcc34af23911d3d2fd3644c  t05/tests/run_fixed_tests.py\n53b27ebe4c176e8823db30ecb41bd3969aa59985ccaf54a22b523b4b5ccbb7cf  t05/tests/verify_fixed.py\na1dcb5abb120ccb0c5ec2db5b2bc7afcf706f498a0bdd2d3e81812a9ecd45d8a  t05/tests/make_fixture.py",
  "safeZones": {
   "1:1": {
    "output": [
     1080,
     1080
    ],
    "left": 54,
    "top": 54,
    "right": 1026,
    "bottom": 1026
   },
   "4:5": {
    "output": [
     1080,
     1350
    ],
    "left": 54,
    "top": 68,
    "right": 1026,
    "bottom": 1282
   },
   "9:16": {
    "output": [
     1080,
     1920
    ],
    "left": 54,
    "top": 288,
    "right": 1026,
    "bottom": 1632
   }
  },
  "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/FIXED_TESTS.json",
  "changedSinceV0": [],
  "tests": [
   {
    "id": "T01",
    "title": "안전영역 가이드 전환",
    "purpose": "가이드 ON/OFF가 화면 표시만 바꾸고 편집 내용은 바꾸지 않는지 확인",
    "ratio": "9:16",
    "fixture": "bg-9x16.png",
    "layers": [
     {
      "key": "N",
      "text": "가이드 전환 확인 문구",
      "align": "left",
      "boxWidth": 500,
      "x": 300,
      "y": 900
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "배경 이미지 bg-9x16.png 불러오기",
     "문구 N 추가",
     "가이드는 처음 OFF (#safe-zone 보이지 않음)"
    ],
    "steps": [
     "문서(state.doc)와 캔버스 픽셀을 기록",
     "#safe-zone-toggle 누르기(ON)",
     "#safe-zone-toggle 누르기(OFF)"
    ],
    "expected": [
     "ON: #safe-zone 보임, 토글 aria-pressed='true'",
     "OFF: #safe-zone 보이지 않음, 토글 aria-pressed='false'",
     "ON·OFF 각각에서 문서(이미지·문구·레이어 속성·순서)가 처음과 같다",
     "ON·OFF 각각에서 #canvas 픽셀이 처음과 같다"
    ]
   },
   {
    "id": "T02",
    "title": "1:1 안전영역",
    "purpose": "1:1 출력의 안전영역 좌표",
    "ratio": "1:1",
    "fixture": null,
    "layers": [],
    "preconditions": [
     "빈 캔버스로 시작 → 1:1"
    ],
    "steps": [
     "#safe-zone-toggle 누르기(ON)"
    ],
    "expected": [
     "#safe-zone의 data-left/top/right/bottom = 54/54/1026/1026",
     "화면의 #safe-zone 위치가 #canvas 표시 영역의 (54,54)~(1026,1026)에 해당(오차 1.5 CSS px 이내)"
    ]
   },
   {
    "id": "T03",
    "title": "4:5 안전영역",
    "purpose": "4:5 출력의 안전영역 좌표",
    "ratio": "4:5",
    "fixture": null,
    "layers": [],
    "preconditions": [
     "빈 캔버스로 시작 → 4:5"
    ],
    "steps": [
     "#safe-zone-toggle 누르기(ON)"
    ],
    "expected": [
     "#safe-zone의 data-left/top/right/bottom = 54/68/1026/1282",
     "화면 위치가 #canvas 표시 영역의 (54,68)~(1026,1282)에 해당(오차 1.5 CSS px 이내)"
    ]
   },
   {
    "id": "T04",
    "title": "9:16 안전영역",
    "purpose": "9:16 출력의 안전영역 좌표",
    "ratio": "9:16",
    "fixture": null,
    "layers": [],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16"
    ],
    "steps": [
     "#safe-zone-toggle 누르기(ON)"
    ],
    "expected": [
     "#safe-zone의 data-left/top/right/bottom = 54/288/1026/1632",
     "화면 위치가 #canvas 표시 영역의 (54,288)~(1026,1632)에 해당(오차 1.5 CSS px 이내)"
    ]
   },
   {
    "id": "T05",
    "title": "경계값 정상 판정",
    "purpose": "렌더링 경계가 안전영역 경계에 정확히 닿는 문구는 위험이 아님",
    "ratio": "9:16",
    "fixture": null,
    "layers": [
     {
      "key": "A",
      "text": "안전영역 검사 문구 A",
      "align": "left",
      "boxWidth": 500,
      "x": 54,
      "y": 288,
      "expectExtent": {
       "left": 54,
       "top": 288
      }
     },
     {
      "key": "B",
      "text": "안전영역 검사 문구 B",
      "align": "right",
      "boxWidth": 500,
      "x": 526,
      "y": 1572,
      "expectExtent": {
       "right": 1026,
       "bottom": 1632
      }
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "문구 A, B 추가",
     "A의 렌더링 경계 left=54·top=288, B의 right=1026·bottom=1632 (±0.01, 준비 확인)",
     "#safe-zone-toggle ON"
    ],
    "steps": [
     "문구 A 선택",
     "문구 B 선택"
    ],
    "expected": [
     "#safe-zone-status data-risky = 0",
     "A·B 각각 선택했을 때 #safe-zone-warn 보이지 않음"
    ]
   },
   {
    "id": "T06",
    "title": "안전영역 이탈 감지",
    "purpose": "좌측·상단 이탈을 실시간으로 감지하고 경고",
    "ratio": "9:16",
    "fixture": null,
    "layers": [
     {
      "key": "R",
      "text": "안전영역 이탈 문구",
      "align": "left",
      "boxWidth": 500,
      "x": 44,
      "y": 278,
      "expectExtent": {
       "left": 44,
       "top": 278
      }
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "#safe-zone-toggle ON",
     "문구 R 추가(속성 패널 입력으로 X=44, Y=278까지 옮김 → 입력하는 동안 실시간 검사)",
     "R의 렌더링 경계 left=44·top=278 (준비 확인)"
    ],
    "steps": [
     "추가 조작 없이 관찰(R은 선택된 상태)"
    ],
    "expected": [
     "#safe-zone-warn 보임",
     "경고 문구에 '좌측'과 '상단'이 있고 '우측'과 '하단'은 없음",
     "#safe-zone-status data-risky = 1"
    ]
   },
   {
    "id": "T07",
    "title": "선택 문구 자동 위치 보정",
    "purpose": "선택 문구를 위치만 옮겨 안전영역 안으로 넣음",
    "ratio": "9:16",
    "fixture": null,
    "layers": [
     {
      "key": "R",
      "text": "안전영역 이탈 문구",
      "align": "left",
      "boxWidth": 500,
      "x": 44,
      "y": 278,
      "expectExtent": {
       "left": 44,
       "top": 278
      }
     }
    ],
    "preconditions": [
     "T06과 같은 준비",
     "#safe-zone-warn 보임"
    ],
    "steps": [
     "#safe-fix 누르기"
    ],
    "expected": [
     "R의 렌더링 경계 left = 54, top = 288 (±0.5)",
     "#safe-zone-warn 보이지 않음, data-risky = 0",
     "x, y 외의 모든 레이어 속성(문구·글꼴·굵기·크기·색상·정렬·불투명도·줄 간격·자간·영역 너비 등)과 레이어 순서가 그대로"
    ]
   },
   {
    "id": "T08",
    "title": "위험 문구 일괄 보정",
    "purpose": "위험 문구만 최소 이동으로 보정하고 정상 문구는 그대로 둠",
    "ratio": "9:16",
    "fixture": null,
    "layers": [
     {
      "key": "R1",
      "text": "일괄 보정 위험 문구 하나",
      "align": "left",
      "boxWidth": 500,
      "x": 20,
      "y": 200,
      "expectExtent": {
       "left": 20,
       "top": 200
      }
     },
     {
      "key": "R2",
      "text": "일괄 보정 위험 문구 둘",
      "align": "right",
      "boxWidth": 500,
      "x": 560,
      "y": 1600,
      "expectExtent": {
       "right": 1060,
       "bottom": 1660
      }
     },
     {
      "key": "N",
      "text": "가운데 정상 문구",
      "align": "center",
      "boxWidth": 500,
      "x": 290,
      "y": 900
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "R1, R2, N 추가",
     "렌더링 경계 확인(R1 left=20·top=200, R2 right=1060·bottom=1660)",
     "#safe-zone-toggle ON",
     "data-risky = 2 (검사 항목)"
    ],
    "steps": [
     "#safe-fix-all 누르기"
    ],
    "expected": [
     "R1 렌더링 경계 left = 54, top = 288 (±0.5)",
     "R2 렌더링 경계 right = 1026, bottom = 1632 (±0.5)",
     "N 레이어는 모든 속성(x, y 포함)이 그대로",
     "R1, R2는 x, y 외의 속성이 그대로, 레이어 순서 그대로",
     "data-risky = 0"
    ]
   },
   {
    "id": "T09",
    "title": "보정 불가능한 문구",
    "purpose": "안전영역보다 넓은 문구는 옮기지 않고 크기 조정 안내",
    "ratio": "9:16",
    "fixture": null,
    "layers": [
     {
      "key": "W",
      "text": "안전영역보다 넓은 문구",
      "fontSize": 104,
      "align": "left",
      "boxWidth": 1040,
      "x": 20,
      "y": 800,
      "expectExtent": {
       "left": 20,
       "top": 800
      },
      "expectLines": 1,
      "expectWidestOver": 972
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "문구 W 추가(글자 크기 104px, 영역 너비 1040px)",
     "준비 확인: W는 1줄이고 렌더링 폭이 972px보다 넓다(사전 측정 약 1004px, 기존 자동 줄바꿈으로 줄어들지 않음). left=20으로 좌측 이탈, 캔버스 밖으로는 나가지 않음",
     "#safe-zone-toggle ON",
     "#safe-zone-warn 보임"
    ],
    "steps": [
     "#safe-fix 누르기"
    ],
    "expected": [
     "#safe-zone-warn 또는 #toasts에 '위치 이동만으로'가 들어간 안내가 보임",
     "W 레이어의 모든 속성(문구·x·y·글자 크기·영역 너비 등)이 그대로",
     "data-risky = 1 (여전히 위험)"
    ]
   },
   {
    "id": "T10",
    "title": "다운로드 이미지 일치",
    "purpose": "편집용 가이드·경고가 다운로드에 들어가지 않음",
    "ratio": "9:16",
    "fixture": "bg-9x16.png",
    "layers": [
     {
      "key": "R1",
      "text": "일괄 보정 위험 문구 하나",
      "align": "left",
      "boxWidth": 500,
      "x": 20,
      "y": 200
     },
     {
      "key": "N",
      "text": "가운데 정상 문구",
      "align": "center",
      "boxWidth": 500,
      "x": 290,
      "y": 900
     }
    ],
    "preconditions": [
     "빈 캔버스로 시작 → 9:16",
     "배경 이미지 bg-9x16.png",
     "R1, N 추가",
     "#safe-zone-toggle ON",
     "R1 선택 → #safe-zone과 #safe-zone-warn이 화면에 보임"
    ],
    "steps": [
     "PNG 다운로드(가이드 ON)",
     "#safe-zone-toggle OFF",
     "PNG 다운로드(가이드 OFF)"
    ],
    "expected": [
     "두 파일 모두 1080×1920 PNG",
     "두 파일의 디코딩한 RGBA 픽셀이 모두 같다",
     "OFF 상태의 #canvas 픽셀과도 모두 같다(가이드·경고가 출력에 없음)",
     "다운로드 전후 문서가 같다",
     "다운로드 PNG에서 안전영역 경계선 주변 띠(각 경계 ±4px) 중 문구 렌더링 경계(+6px 여유) 밖의 픽셀이 배경 fixture bg-9x16.png와 모두 같다(가이드가 ON·OFF와 관계없이 출력에 그려지는 경우도 잡는다)"
    ]
   }
  ]
 },
 "runs": {
  "baseline": {
   "label": "baseline",
   "file": "t05/results/baseline.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/baseline.json",
   "startedAt": "2026-12-05T22:56:41+09:00",
   "finishedAt": "2026-12-05T22:58:08+09:00",
   "official": false,
   "complete": true,
   "commit": "9c5adecce4818540b724f6e86e84800b90d4a58c",
   "dirty": true,
   "integrityOk": true,
   "counts": {
    "PASS": 0,
    "FAIL": 10,
    "NOT_RUN": 0
   },
   "results": {
    "T01": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] 처음에는 가이드가 보이지 않음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/baseline/T01-fail.png"
     ]
    },
    "T02": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T02-fail.png"
     ]
    },
    "T03": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T03-fail.png"
     ]
    },
    "T04": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T04-fail.png"
     ]
    },
    "T05": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] A 렌더링 경계 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "[준비] A 렌더링 경계 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "[준비] B 렌더링 경계 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "[준비] B 렌더링 경계 bottom = 1632",
       "ok": true,
       "value": 1632
      }
     ],
     "evidence": [
      "evidence/baseline/T05-fail.png"
     ]
    },
    "T06": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T06-fail.png"
     ]
    },
    "T07": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T07-fail.png"
     ]
    },
    "T08": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      }
     ],
     "evidence": [
      "evidence/baseline/T08-fail.png"
     ]
    },
    "T09": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      }
     ],
     "evidence": [
      "evidence/baseline/T09-fail.png"
     ]
    },
    "T10": {
     "status": "FAIL",
     "reason": "[기능] 안전영역 토글(#safe-zone-toggle)가 화면에 없음",
     "checks": [],
     "evidence": [
      "evidence/baseline/T10-fail.png"
     ]
    }
   }
  },
  "a-dev1": {
   "label": "a-dev1",
   "file": "t05/results/runs/a-dev1.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/runs/a-dev1.json",
   "startedAt": "2026-12-05T23:17:03+09:00",
   "finishedAt": "2026-12-05T23:17:59+09:00",
   "official": false,
   "complete": true,
   "commit": "fa9274193b9c5a01c9d49a87fb5ecbf81668ff14",
   "dirty": true,
   "integrityOk": true,
   "counts": {
    "PASS": 7,
    "FAIL": 3,
    "NOT_RUN": 0
   },
   "results": {
    "T01": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] 처음에는 가이드가 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: #safe-zone 보임",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: aria-pressed='true'",
       "ok": true,
       "value": "true"
      },
      {
       "check": "ON: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: #safe-zone 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: aria-pressed='false'",
       "ok": true,
       "value": "false"
      },
      {
       "check": "OFF: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": []
    },
    "T02": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 463.75,
        "기대": 463.75
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161,
        "기대": 161.0
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 954.25,
        "기대": 954.25
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.5,
        "기대": 651.5
       }
      }
     ],
     "evidence": []
    },
    "T03": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 68",
       "ok": true,
       "value": "68"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1282",
       "ok": true,
       "value": "1282"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 512.8,
        "기대": 512.8
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161.19,
        "기대": 161.2
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 905.19,
        "기대": 905.2
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.28,
        "기대": 651.3
       }
      }
     ],
     "evidence": []
    },
    "T04": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 288",
       "ok": true,
       "value": "288"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1632",
       "ok": true,
       "value": "1632"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 571.05,
        "기대": 571.05
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 215.5,
        "기대": 215.5
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 846.95,
        "기대": 846.95
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 597.0,
        "기대": 597.0
       }
      }
     ],
     "evidence": []
    },
    "T05": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] A 렌더링 경계 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "[준비] A 렌더링 경계 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "[준비] B 렌더링 경계 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "[준비] B 렌더링 경계 bottom = 1632",
       "ok": true,
       "value": 1632
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "A 선택 시 경고 없음",
       "ok": true,
       "value": null
      },
      {
       "check": "B 선택 시 경고 없음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": []
    },
    "T06": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "경고에 '좌측' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '상단' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '우측'·'하단' 없음",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "data-risky = 1",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": []
    },
    "T07": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      }
     ],
     "evidence": []
    },
    "T08": {
     "status": "FAIL",
     "reason": "[기능] 위험 문구 일괄 보정 버튼(#safe-fix-all)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      },
      {
       "check": "보정 전 data-risky = 2",
       "ok": true,
       "value": 2
      }
     ],
     "evidence": []
    },
    "T09": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      }
     ],
     "evidence": []
    },
    "T10": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "OFF로 전환됨",
       "ok": true,
       "value": "false"
      },
      {
       "check": "ON 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "OFF 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "ON·OFF 다운로드 RGBA 픽셀 전부 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 = OFF 상태 캔버스 픽셀",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 전후 문서 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "안전영역 경계선 주변(문구 제외)이 배경 이미지와 같음 = 가이드가 출력에 없음",
       "ok": true,
       "value": "다른 픽셀 0 / 48825"
      }
     ],
     "evidence": []
    }
   }
  },
  "a-01": {
   "label": "a-01",
   "file": "t05/results/runs/a-01.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/runs/a-01.json",
   "startedAt": "2026-12-05T23:18:29+09:00",
   "finishedAt": "2026-12-05T23:19:23+09:00",
   "official": true,
   "complete": true,
   "commit": "0d9ae0d4b96ced0d97fe00cf11a7cc085d934cde",
   "dirty": false,
   "integrityOk": true,
   "counts": {
    "PASS": 7,
    "FAIL": 3,
    "NOT_RUN": 0
   },
   "results": {
    "T01": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] 처음에는 가이드가 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: #safe-zone 보임",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: aria-pressed='true'",
       "ok": true,
       "value": "true"
      },
      {
       "check": "ON: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: #safe-zone 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: aria-pressed='false'",
       "ok": true,
       "value": "false"
      },
      {
       "check": "OFF: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": []
    },
    "T02": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 463.75,
        "기대": 463.75
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161,
        "기대": 161.0
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 954.25,
        "기대": 954.25
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.5,
        "기대": 651.5
       }
      }
     ],
     "evidence": []
    },
    "T03": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 68",
       "ok": true,
       "value": "68"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1282",
       "ok": true,
       "value": "1282"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 512.8,
        "기대": 512.8
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161.19,
        "기대": 161.2
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 905.19,
        "기대": 905.2
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.28,
        "기대": 651.3
       }
      }
     ],
     "evidence": []
    },
    "T04": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 288",
       "ok": true,
       "value": "288"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1632",
       "ok": true,
       "value": "1632"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 571.05,
        "기대": 571.05
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 215.5,
        "기대": 215.5
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 846.95,
        "기대": 846.95
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 597.0,
        "기대": 597.0
       }
      }
     ],
     "evidence": []
    },
    "T05": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] A 렌더링 경계 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "[준비] A 렌더링 경계 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "[준비] B 렌더링 경계 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "[준비] B 렌더링 경계 bottom = 1632",
       "ok": true,
       "value": 1632
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "A 선택 시 경고 없음",
       "ok": true,
       "value": null
      },
      {
       "check": "B 선택 시 경고 없음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": []
    },
    "T06": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "경고에 '좌측' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '상단' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '우측'·'하단' 없음",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "data-risky = 1",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": []
    },
    "T07": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      }
     ],
     "evidence": []
    },
    "T08": {
     "status": "FAIL",
     "reason": "[기능] 위험 문구 일괄 보정 버튼(#safe-fix-all)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      },
      {
       "check": "보정 전 data-risky = 2",
       "ok": true,
       "value": 2
      }
     ],
     "evidence": []
    },
    "T09": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      }
     ],
     "evidence": []
    },
    "T10": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "OFF로 전환됨",
       "ok": true,
       "value": "false"
      },
      {
       "check": "ON 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "OFF 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "ON·OFF 다운로드 RGBA 픽셀 전부 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 = OFF 상태 캔버스 픽셀",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 전후 문서 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "안전영역 경계선 주변(문구 제외)이 배경 이미지와 같음 = 가이드가 출력에 없음",
       "ok": true,
       "value": "다른 픽셀 0 / 48825"
      }
     ],
     "evidence": []
    }
   }
  },
  "a-02": {
   "label": "a-02",
   "file": "t05/results/runs/a-02.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/runs/a-02.json",
   "startedAt": "2026-12-05T23:39:35+09:00",
   "finishedAt": "2026-12-05T23:40:16+09:00",
   "official": true,
   "complete": true,
   "commit": "a60b07f608fec0c7f700c4533882ce452197163b",
   "dirty": false,
   "integrityOk": true,
   "counts": {
    "PASS": 7,
    "FAIL": 3,
    "NOT_RUN": 0
   },
   "results": {
    "T01": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] 처음에는 가이드가 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: #safe-zone 보임",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: aria-pressed='true'",
       "ok": true,
       "value": "true"
      },
      {
       "check": "ON: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: #safe-zone 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: aria-pressed='false'",
       "ok": true,
       "value": "false"
      },
      {
       "check": "OFF: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/a-02/T01-on.png",
      "evidence/a-02/T01-off.png"
     ]
    },
    "T02": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 463.75,
        "기대": 463.75
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161,
        "기대": 161.0
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 954.25,
        "기대": 954.25
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.5,
        "기대": 651.5
       }
      }
     ],
     "evidence": [
      "evidence/a-02/T02-zone.png"
     ]
    },
    "T03": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 68",
       "ok": true,
       "value": "68"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1282",
       "ok": true,
       "value": "1282"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 512.8,
        "기대": 512.8
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 161.19,
        "기대": 161.2
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 905.19,
        "기대": 905.2
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 651.28,
        "기대": 651.3
       }
      }
     ],
     "evidence": [
      "evidence/a-02/T03-zone.png"
     ]
    },
    "T04": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 288",
       "ok": true,
       "value": "288"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1632",
       "ok": true,
       "value": "1632"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 571.05,
        "기대": 571.05
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 215.5,
        "기대": 215.5
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 846.95,
        "기대": 846.95
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 597.0,
        "기대": 597.0
       }
      }
     ],
     "evidence": [
      "evidence/a-02/T04-zone.png"
     ]
    },
    "T05": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] A 렌더링 경계 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "[준비] A 렌더링 경계 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "[준비] B 렌더링 경계 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "[준비] B 렌더링 경계 bottom = 1632",
       "ok": true,
       "value": 1632
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "A 선택 시 경고 없음",
       "ok": true,
       "value": null
      },
      {
       "check": "B 선택 시 경고 없음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/a-02/T05-boundary.png"
     ]
    },
    "T06": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "경고에 '좌측' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '상단' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "경고에 '우측'·'하단' 없음",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다."
      },
      {
       "check": "data-risky = 1",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": [
      "evidence/a-02/T06-warn.png"
     ]
    },
    "T07": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      }
     ],
     "evidence": [
      "evidence/a-02/T07-fail.png"
     ]
    },
    "T08": {
     "status": "FAIL",
     "reason": "[기능] 위험 문구 일괄 보정 버튼(#safe-fix-all)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      },
      {
       "check": "보정 전 data-risky = 2",
       "ok": true,
       "value": 2
      }
     ],
     "evidence": [
      "evidence/a-02/T08-fail.png"
     ]
    },
    "T09": {
     "status": "FAIL",
     "reason": "[기능] 선택 문구 자동 보정 버튼(#safe-fix)가 화면에 없음",
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      }
     ],
     "evidence": [
      "evidence/a-02/T09-fail.png"
     ]
    },
    "T10": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "OFF로 전환됨",
       "ok": true,
       "value": "false"
      },
      {
       "check": "ON 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "OFF 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "ON·OFF 다운로드 RGBA 픽셀 전부 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 = OFF 상태 캔버스 픽셀",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 전후 문서 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "안전영역 경계선 주변(문구 제외)이 배경 이미지와 같음 = 가이드가 출력에 없음",
       "ok": true,
       "value": "다른 픽셀 0 / 48825"
      }
     ],
     "evidence": [
      "evidence/a-02/T10-on-before-download.png",
      "evidence/a-02/T10-download-on.png",
      "evidence/a-02/T10-download-off.png"
     ]
    }
   }
  },
  "b-check": {
   "label": "b-check",
   "file": "t05/results/runs/b-check.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/runs/b-check.json",
   "startedAt": "2026-12-06T00:18:58+09:00",
   "finishedAt": "2026-12-06T00:19:44+09:00",
   "official": false,
   "complete": false,
   "commit": "f0510cce836b9b91508a8261a14858db96ec63bc",
   "dirty": true,
   "integrityOk": true,
   "counts": {
    "PASS": 3,
    "FAIL": 0,
    "NOT_RUN": 7
   },
   "results": {
    "T01": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T02": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T03": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T04": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T05": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T06": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    },
    "T07": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "보정 후 left = 54",
       "ok": true,
       "value": 54.0
      },
      {
       "check": "보정 후 top = 288",
       "ok": true,
       "value": 288.0
      },
      {
       "check": "경고 해제",
       "ok": true,
       "value": null
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "레이어 순서 유지",
       "ok": true,
       "value": null
      }
     ],
     "evidence": []
    },
    "T08": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      },
      {
       "check": "보정 전 data-risky = 2",
       "ok": true,
       "value": 2
      },
      {
       "check": "R1 보정 후 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "R1 보정 후 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "R2 보정 후 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "R2 보정 후 bottom = 1632",
       "ok": true,
       "value": 1632.0
      },
      {
       "check": "N 모든 속성 유지(x, y 포함)",
       "ok": true,
       "value": null
      },
      {
       "check": "R1 x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "R2 x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "레이어 순서 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "보정 후 data-risky = 0",
       "ok": true,
       "value": 0
      }
     ],
     "evidence": []
    },
    "T09": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      },
      {
       "check": "'위치 이동만으로' 안내가 보임",
       "ok": true,
       "value": "선택한 문구가 안전영역 좌측 밖으로 나갔습니다. 크기가 안전영역(972×1344px)보다 커서 위치 이동만으로 들어갈 수 없습니다. 글자 크기나 영역 너비를 줄여 주세요.\n\n선택 문구 자동 보정 문구가 안전영역(972×1344px)보다 커서 위치 이동만으로 들어갈 수 없습니다. 글자 크기나 영역 너비를 줄여 주세요."
      },
      {
       "check": "문구의 모든 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "data-risky = 1 (여전히 위험)",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": []
    },
    "T10": {
     "status": "NOT_RUN",
     "reason": "--only로 제외",
     "checks": [],
     "evidence": []
    }
   }
  },
  "b-01": {
   "label": "b-01",
   "file": "t05/results/runs/b-01.json",
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/runs/b-01.json",
   "startedAt": "2026-12-06T00:28:36+09:00",
   "finishedAt": "2026-12-06T00:29:41+09:00",
   "official": true,
   "complete": true,
   "commit": "d1cf0d8282fc5bf6eee1c31dd17472e2ef8eef4f",
   "dirty": false,
   "integrityOk": true,
   "counts": {
    "PASS": 10,
    "FAIL": 0,
    "NOT_RUN": 0
   },
   "results": {
    "T01": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] 처음에는 가이드가 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: #safe-zone 보임",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: aria-pressed='true'",
       "ok": true,
       "value": "true"
      },
      {
       "check": "ON: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "ON: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: #safe-zone 보이지 않음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: aria-pressed='false'",
       "ok": true,
       "value": "false"
      },
      {
       "check": "OFF: 문서가 처음과 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "OFF: 캔버스 픽셀이 처음과 같음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/b-01/T01-on.png",
      "evidence/b-01/T01-off.png"
     ]
    },
    "T02": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 468.69,
        "기대": 468.7
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 160.69,
        "기대": 160.7
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 949.28,
        "기대": 949.3
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 641.28,
        "기대": 641.3
       }
      }
     ],
     "evidence": [
      "evidence/b-01/T02-zone.png"
     ]
    },
    "T03": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 68",
       "ok": true,
       "value": "68"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1282",
       "ok": true,
       "value": "1282"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 516.77,
        "기대": 516.77
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 160.89,
        "기대": 160.9
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 901.23,
        "기대": 901.23
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 641.09,
        "기대": 641.1
       }
      }
     ],
     "evidence": [
      "evidence/b-01/T03-zone.png"
     ]
    },
    "T04": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "data-left = 54",
       "ok": true,
       "value": "54"
      },
      {
       "check": "data-top = 288",
       "ok": true,
       "value": "288"
      },
      {
       "check": "data-right = 1026",
       "ok": true,
       "value": "1026"
      },
      {
       "check": "data-bottom = 1632",
       "ok": true,
       "value": "1632"
      },
      {
       "check": "화면 위치 left 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 573.83,
        "기대": 573.83
       }
      },
      {
       "check": "화면 위치 top 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 214.09,
        "기대": 214.1
       }
      },
      {
       "check": "화면 위치 right 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 844.16,
        "기대": 844.17
       }
      },
      {
       "check": "화면 위치 bottom 일치(1.5 CSS px 이내)",
       "ok": true,
       "value": {
        "화면": 587.89,
        "기대": 587.9
       }
      }
     ],
     "evidence": [
      "evidence/b-01/T04-zone.png"
     ]
    },
    "T05": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] A 렌더링 경계 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "[준비] A 렌더링 경계 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "[준비] B 렌더링 경계 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "[준비] B 렌더링 경계 bottom = 1632",
       "ok": true,
       "value": 1632
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "A 선택 시 경고 없음",
       "ok": true,
       "value": null
      },
      {
       "check": "B 선택 시 경고 없음",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/b-01/T05-boundary.png"
     ]
    },
    "T06": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "경고에 '좌측' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다.\n\n선택 문구 자동 보정"
      },
      {
       "check": "경고에 '상단' 포함",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다.\n\n선택 문구 자동 보정"
      },
      {
       "check": "경고에 '우측'·'하단' 없음",
       "ok": true,
       "value": "선택한 문구가 안전영역 상단·좌측 밖으로 나갔습니다. SNS 화면에서 가려질 수 있습니다.\n\n선택 문구 자동 보정"
      },
      {
       "check": "data-risky = 1",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": [
      "evidence/b-01/T06-warn.png"
     ]
    },
    "T07": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R 렌더링 경계 left = 44",
       "ok": true,
       "value": 44.0
      },
      {
       "check": "[준비] R 렌더링 경계 top = 278",
       "ok": true,
       "value": 278
      },
      {
       "check": "보정 후 left = 54",
       "ok": true,
       "value": 54.0
      },
      {
       "check": "보정 후 top = 288",
       "ok": true,
       "value": 288.0
      },
      {
       "check": "경고 해제",
       "ok": true,
       "value": null
      },
      {
       "check": "data-risky = 0",
       "ok": true,
       "value": 0
      },
      {
       "check": "x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "레이어 순서 유지",
       "ok": true,
       "value": null
      }
     ],
     "evidence": [
      "evidence/b-01/T07-fixed.png"
     ]
    },
    "T08": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] R1 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] R1 렌더링 경계 top = 200",
       "ok": true,
       "value": 200
      },
      {
       "check": "[준비] R2 렌더링 경계 right = 1060",
       "ok": true,
       "value": 1060
      },
      {
       "check": "[준비] R2 렌더링 경계 bottom = 1660",
       "ok": true,
       "value": 1660
      },
      {
       "check": "보정 전 data-risky = 2",
       "ok": true,
       "value": 2
      },
      {
       "check": "R1 보정 후 left = 54",
       "ok": true,
       "value": 54
      },
      {
       "check": "R1 보정 후 top = 288",
       "ok": true,
       "value": 288
      },
      {
       "check": "R2 보정 후 right = 1026",
       "ok": true,
       "value": 1026
      },
      {
       "check": "R2 보정 후 bottom = 1632",
       "ok": true,
       "value": 1632.0
      },
      {
       "check": "N 모든 속성 유지(x, y 포함)",
       "ok": true,
       "value": null
      },
      {
       "check": "R1 x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "R2 x, y 외 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "레이어 순서 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "보정 후 data-risky = 0",
       "ok": true,
       "value": 0
      }
     ],
     "evidence": [
      "evidence/b-01/T08-fixed-all.png"
     ]
    },
    "T09": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "[준비] W 렌더링 경계 left = 20",
       "ok": true,
       "value": 20
      },
      {
       "check": "[준비] W 렌더링 경계 top = 800",
       "ok": true,
       "value": 800
      },
      {
       "check": "[준비] W 줄 수 = 1",
       "ok": true,
       "value": 1
      },
      {
       "check": "[준비] W 렌더링 폭 > 972",
       "ok": true,
       "value": 1004.02
      },
      {
       "check": "'위치 이동만으로' 안내가 보임",
       "ok": true,
       "value": "선택한 문구가 안전영역 좌측 밖으로 나갔습니다. 크기가 안전영역(972×1344px)보다 커서 위치 이동만으로 들어갈 수 없습니다. 글자 크기나 영역 너비를 줄여 주세요.\n\n선택 문구 자동 보정 문구가 안전영역(972×1344px)보다 커서 위치 이동만으로 들어갈 수 없습니다. 글자 크기나 영역 너비를 줄여 주세요."
      },
      {
       "check": "문구의 모든 속성 유지",
       "ok": true,
       "value": null
      },
      {
       "check": "data-risky = 1 (여전히 위험)",
       "ok": true,
       "value": 1
      }
     ],
     "evidence": [
      "evidence/b-01/T09-too-large.png"
     ]
    },
    "T10": {
     "status": "PASS",
     "reason": null,
     "checks": [
      {
       "check": "OFF로 전환됨",
       "ok": true,
       "value": "false"
      },
      {
       "check": "ON 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "OFF 파일 1080×1920 PNG",
       "ok": true,
       "value": [
        "PNG",
        [
         1080,
         1920
        ]
       ]
      },
      {
       "check": "ON·OFF 다운로드 RGBA 픽셀 전부 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 = OFF 상태 캔버스 픽셀",
       "ok": true,
       "value": null
      },
      {
       "check": "다운로드 전후 문서 같음",
       "ok": true,
       "value": null
      },
      {
       "check": "안전영역 경계선 주변(문구 제외)이 배경 이미지와 같음 = 가이드가 출력에 없음",
       "ok": true,
       "value": "다른 픽셀 0 / 48825"
      }
     ],
     "evidence": [
      "evidence/b-01/T10-on-before-download.png",
      "evidence/b-01/T10-download-on.png",
      "evidence/b-01/T10-download-off.png"
     ]
    }
   }
  }
 },
 "aRunsSameResult": true,
 "summaries": {
  "A": {
   "officialRounds": 2,
   "errorRounds": 2,
   "lastOfficial": 2,
   "allPassInLastOfficial": false
  },
  "B": {
   "officialRounds": 1,
   "errorRounds": 0,
   "lastOfficial": 1,
   "allPassInLastOfficial": true
  }
 },
 "regression": {
  "baseline": {
   "total": 60,
   "pass": 59,
   "fail": 1
  },
  "A": {
   "label": "t05-a",
   "suites": 7,
   "total": 60,
   "pass": 59,
   "fail": 1,
   "fails": [
    {
     "suite": "edge",
     "id": 5,
     "name": "이모지·복합 이모지"
    }
   ],
   "ranAt": "2026-12-05T23:23:21+09:00"
  },
  "B": {
   "label": "t05-b",
   "suites": 7,
   "total": 60,
   "pass": 59,
   "fail": 1,
   "fails": [
    {
     "suite": "edge",
     "id": 5,
     "name": "이모지·복합 이모지"
    }
   ],
   "ranAt": "2026-12-06T00:34:17+09:00"
  },
  "newFailuresB": []
 },
 "handoff": {
  "platformMatch": "플랫폼 「A 모델 종료·인계」 입력값은 V1의 t05/HANDOFF.md 전문에서 마지막 줄바꿈 1개를 뺀 것과 같다(SHA-256 대조). 바이트 단위 완전 일치는 아니다.",
  "revision": "인계 직전 문서(5,578자)는 플랫폼 입력 한도 4,000자를 넘었고 7개 항목 중 '목표'와 '변경 금지 범위'가 별도 항목으로 없었다. 학생의 추가 요청(A의 세 번째 요청)으로 AI A가 3,572자, 7개 항목으로 보완했다.",
  "duringB": "B 작업 중 인수인계 문서 변경 0건 (V1·V2의 HANDOFF.md SHA-256 동일)",
  "text": "# 인수인계 — SNS SAFE ZONE (AI A → AI B)\n\n이 문서와 저장소만 읽고 이어받는다. 규칙 원본: `AGENTS.md`, `t05/EXPERIMENT_PLAN.md`, 요구사항: `t05/INITIAL_REQUEST.md`. 압축 전 원문: `t05/handoff-history/HANDOFF.t05-a-final.md`.\n\n## 1. 목표\n\nPOST LAB 편집기에 SNS 안전영역 검사와 자동 위치 보정을 추가한다. AI A는 검사·표시까지, **AI B는 자동 위치 보정**을 맡는다. 완료 기준: 마지막 커밋의 공식 회차 10개 모두 PASS, 회귀 검사에 새 FAIL 없음.\n\n## 2. 현재 상태\n\n- 브랜치 `t05`. 코드 구현 커밋: `t05-a-1` = `0d9ae0d4b96ced0d97fe00cf11a7cc085d934cde`(검사 대상 코드).\n- `t05-a-final`(`a60b07f608fec0c7f700c4533882ce452197163b`)과 이 문서가 든 `t05-a-handoff`는 문서·기록만 더했다. **앱 코드는 셋 다 같다.**\n- 구현(A): `js/safezone.js` 새 파일\n  - `safeZoneOf(ratio)`: 안전영역(출력 px 정수)\n  - `textExtentOf(l, ratio)`: 렌더링 경계. `renderer.js` drawText와 같은 줄 배치 계산\n  - `safeSidesOf(l, ratio)`: 이탈 방향(오차 0.5px), `riskyLayers(doc)`, `SIDE_WORDS`\n  - `syncSafeZone()`: 가이드·상태·경고 갱신. 표시 ON/OFF는 모듈 변수뿐(문서·이력·JSON 아님)\n- 그 밖의 변경: `js/config.js`(`SAFE_MARGIN`, `SAFE_TOLERANCE`), `index.html`(`#safe-zone-toggle`, `#overlay` 안 `#safe-zone`, `#safe-bar` 안 `#safe-zone-status`·`#safe-zone-warn`), `css/editor.css`, `js/main.js`(`paint()` 끝 `syncSafeZone()` 한 줄).\n- 실시간 검사: 모든 문서·선택 변경이 `state.js` emit → `main.js` refresh → `paint()`로 모이므로 따로 연결할 곳이 없다.\n- 가이드·경고는 DOM에만 있다. `renderer.js`는 바꾸지 않았다.\n\n## 3. 실행 명령\n\n프로젝트 루트에서 실행한다. Windows 콘솔 한글 오류 시 `PYTHONIOENCODING=utf-8`.\n\n```\npython -m venv .venv\n.venv\\Scripts\\python -m pip install -r t05/requirements.txt\n.venv\\Scripts\\python t05/tests/verify_fixed.py\n.venv\\Scripts\\python tools/serve.py 4175\n.venv\\Scripts\\python t05/tests/run_fixed_tests.py --record b\n.venv\\Scripts\\python tests/run_tests.py --label t05-b\n```\n\n`run_tests.py`는 `tests/fixtures/*.json`을 새 시각·ID로 다시 쓴다. 내용 변화가 아니라서 A는 `git checkout -- tests/fixtures/`로 되돌렸다.\n\n## 4. 통과 검사\n\n| 실행 | 종류 | 코드 | 결과 |\n|---|---|---|---|\n| `a-dev1` | 비공식(`--label`) | `t05-a-1` 직전 작업 트리 | 7 PASS / 3 FAIL |\n| `a-01` | 공식 | `t05-a-1` | 7 PASS / 3 FAIL |\n| `a-02` | 공식, 새 임시 복제본 재현 | `t05-a-final` | 7 PASS / 3 FAIL |\n\n- 통과: T01~T06, T10. FAIL: T07~T09. 원인은 셋 다 `[기능] #safe-fix` 또는 `#safe-fix-all`이 화면에 없음이다(B 범위라 만들지 않음).\n- `a-dev1`은 규칙 위반이다(10개 전체는 `--record`로만). 회차가 아니며 파일은 보존했다.\n- `a-02`는 AI A가 `git clone` → 3절 설치 → 검사 순서로 직접 실행했다. 결과 파일은 원 저장소로 복사했다.\n- 공식 회차 2, **오류 회차 2**. FAIL이 나온 전체 실행은 3회(a-dev1, a-01, a-02).\n- 회귀 검사 `t05-a`: **59 PASS / 1 FAIL**. FAIL은 알려진 edge 5(국기 이모지)이며 새 FAIL은 없다.\n\n## 5. 남은 문제\n\n- T07~T09 미구현(자동 보정).\n- `tools/scan.py`가 `.gitignore`된 `.venv/`도 검사해 경로 경고를 낸다. `.venv/` 밖은 0건이었다. 결과 파일은 커밋하지 않았다.\n- ON이면 `#safe-bar` 줄 때문에 맞춤 확대율이 조금 바뀐다. 가이드는 % 위치라 영향이 없다.\n- `logs/usage-a.json`의 시각·요청 수는 사용자가 채운다.\n\n## 6. 다음 작업 (AI B)\n\n1. `#safe-fix`를 `#safe-zone-warn` 안에 만든다(지금은 `<p>`만 있다). `#safe-fix-all`은 `#safe-bar` 안에 두면 ON/OFF를 따라간다.\n2. 보정: `e = textExtentOf`, `z = safeZoneOf`. 벗어난 축만 `left=z.left` 또는 `right=z.right`가 되게 옮긴다(세로도 같음). 좌표는 중심 비율이다: `x += dx/W`, `y += dy/H`. x, y 외에는 바꾸지 않는다.\n3. 보정 불가: 폭 > 972 또는 높이 > 안전영역 높이면 옮기지 않는다. `#safe-zone-warn` 또는 `toast()`에 '위치 이동만으로'를 넣는다. 잠긴 문구는 옮기지 않고 안내한다.\n4. **실행 취소:** `change(fn)`은 호출 1회에 이력 1개를 남긴다. 일괄 보정은 `change(doc => {…})` 한 번으로 처리한다. `changeLayer`를 레이어마다 부르면 이력이 여러 개 생긴다.\n5. 정상 문구는 x, y도 건드리지 않는다(T08 N).\n6. `--record b`, 회귀 검사, 커밋·`t05-b-*` 태그, 기록을 남긴다.\n\n## 7. 변경 금지 범위\n\n- `t05/FIXED_TESTS.json`, `FIXED_TESTS.sha256`, `INITIAL_REQUEST.md`, `EXPERIMENT_PLAN.md`, `requirements.txt`, `t05/tests/`, `t05/fixtures/`. 검사가 틀렸다고 보이면 고치지 말고 보고한다.\n- 기존 결과(`t05/results/`)와 태그 `t05-v0`, `t05-a-*`는 지우거나 옮기지 않는다.\n- `main` 병합, 허락 없는 푸시·배포를 하지 않는다.\n- `overflowOf`, `#overflow-warn`, `fitText`, 다운로드 전 확인, 72px 스냅은 그대로 둔다.\n- 사용자 값을 `innerHTML`에 넣지 않는다. 가이드를 출력 Canvas에 그리지 않는다.\n",
  "chars": 3572,
  "sha256": "ccf73e275edfc0934de09c35af02a7f95f496e918973babc0c89c26426f6ce9f",
  "sameInV2": true,
  "headings": [
   "1. 목표",
   "2. 현재 상태",
   "3. 실행 명령",
   "4. 통과 검사",
   "5. 남은 문제",
   "6. 다음 작업 (AI B)",
   "7. 변경 금지 범위"
  ],
  "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/f0510cce836b9b91508a8261a14858db96ec63bc/t05/HANDOFF.md",
  "previous": {
   "chars": 5578,
   "sha256": "e84440dff3e3dd642db5b35fd85a2731ea20df23e288df88a5ce20472f58731f",
   "headings": [
    "1. 현재 버전",
    "2. 실행·검사 방법",
    "3. 검사 결과 (A, 실제 실행값)",
    "4. 구현한 것과 위치",
    "5. 남은 일 (B 범위) — 필요한 정보",
    "6. 알려진 문제·주의사항",
    "7. 사용량 기록 현황"
   ],
   "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/handoff-history/HANDOFF.t05-a-final.md"
  }
 },
 "initialRequest": {
  "chars": 3799,
  "sha256": "00b7714e6f5f351e20cb0dda4b0bc897a4410b0ddd1976289fc818a7e5465edd",
  "fileUrl": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/INITIAL_REQUEST.md"
 },
 "app": {
  "source": "t05-b-final",
  "commit": "23948e9737126007b6b5c553f84b0a8dd456a137",
  "files": 34,
  "mismatch": [],
  "extra": [],
  "identical": true
 },
 "links": {
  "experimentPlan": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/EXPERIMENT_PLAN.md",
  "preValidation": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/PRE_VALIDATION.md",
  "readme": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/README.md",
  "versionsJson": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/versions.json",
  "timeline": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/logs/timeline.json",
  "aResults": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/ai-a-results.json",
  "bResults": "https://github.com/ohsumin7338/post-lab/blob/23948e9737126007b6b5c553f84b0a8dd456a137/t05/results/ai-b-results.json",
  "compareA": "https://github.com/ohsumin7338/post-lab/compare/fa9274193b9c5a01c9d49a87fb5ecbf81668ff14...f0510cce836b9b91508a8261a14858db96ec63bc",
  "compareB": "https://github.com/ohsumin7338/post-lab/compare/f0510cce836b9b91508a8261a14858db96ec63bc...23948e9737126007b6b5c553f84b0a8dd456a137"
 }
};
