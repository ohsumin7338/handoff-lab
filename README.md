# HANDOFF LAB

> Can AI pick up where another AI left off?
> 두 개의 AI, 하나의 프로젝트, 끊기지 않는 개발 과정.

- **공개 보고서:** https://handoff-lab.vercel.app
- **실제 V2 편집기:** https://handoff-lab.vercel.app/app/index.html
- **공식 실험 소스(V2):** https://github.com/ohsumin7338/post-lab/commit/23948e9737126007b6b5c553f84b0a8dd456a137

## 프로젝트 소개

SKT ALEPH 과제 5 「AI 세션 간 컨텍스트 인수인계와 작업 재개 검증」의 결과 보고서입니다.
과제 3의 POST LAB 이미지·텍스트 편집기에 **SNS SAFE ZONE**(SNS 화면에서 가려지기 쉬운 가장자리 검사와 문구 자동 위치 보정) 기능을 추가하는 일을, AI A가 시작하고 AI B가 이어받아 마무리했습니다.

## 실험 목적

서로 다른 AI가 같은 최초 요청, 고정 검사 10개, Git 저장소, 인수인계 문서만으로 작업을 이어가 기능을 완성할 수 있는지 확인합니다.
AI B는 AI A의 대화 내용 없이 V1 저장소와 인수인계 문서만 받았습니다.
이 실험은 두 모델의 성능 대결이 아니라 **순차 인수인계 실험**입니다. 공개 비교에서는 AI A, AI B로만 구분합니다.

## 주요 기능

- 개요부터 근거까지 10개 섹션의 보고서 (한국어, 데스크톱·모바일 대응, 인쇄 스타일)
- AI A·B 블라인드 비교표: 실제 작업 시간, 요청 수, 공식 검사 회차, 오류 회차, 통과 수
- 고정 검사 10개 결과표: 단계별 필터, 검사 상세, 증거 이미지 확대
- 인수인계 문서 전문 보기, 필수 7개 항목 확인, 재현 결과
- **실제 V2 편집기 체험:** `app/`는 공식 V2(`t05-b-final`)의 앱 파일 34개를 바이트 그대로 복사한 것입니다
- 근거 섹션: V0·V1·V2 커밋, 검사 명령, 해시, 결과 파일 링크

## 로컬 실행

```bash
python -m http.server 4180
# 브라우저에서 http://127.0.0.1:4180 열기
```

빌드 과정이 없는 정적 사이트입니다. 백엔드, 외부 API, 분석 스크립트가 없고 CSP로 외부 연결을 막았습니다.

## 공식 실험 고정 커밋 (post-lab 저장소)

| 버전 | 의미 | 커밋 |
|---|---|---|
| V0 | AI A 시작 | [fa9274193b9c5a01c9d49a87fb5ecbf81668ff14](https://github.com/ohsumin7338/post-lab/commit/fa9274193b9c5a01c9d49a87fb5ecbf81668ff14) (`t05-v0`) |
| V1 | AI A 인계 = AI B 시작 | [f0510cce836b9b91508a8261a14858db96ec63bc](https://github.com/ohsumin7338/post-lab/commit/f0510cce836b9b91508a8261a14858db96ec63bc) (`t05-a-handoff`) |
| V2 | AI B 종료 = 공식 최종 | [23948e9737126007b6b5c553f84b0a8dd456a137](https://github.com/ohsumin7338/post-lab/commit/23948e9737126007b6b5c553f84b0a8dd456a137) (`t05-b-final`) |

## 보고서 저장소와 공식 실험 소스의 차이

- **공식 실험 소스는 post-lab 저장소의 V2 커밋**(`23948e9`)입니다. 고정 검사와 AI A·B의 공식 결과는 모두 그 저장소에 있습니다.
- **이 저장소(handoff-lab)는 공식 실험이 끝난 뒤 만든 보고서**입니다. 보고서 제작 시간과 요청은 AI A·B의 기록에 들어가지 않고, 새 검사 회차도 만들지 않았습니다.
- `app/`는 V2 앱 파일의 복사본이며 수정하지 않았습니다. 기능을 고치려면 이 저장소가 아니라 공식 소스를 기준으로 봐야 합니다.
- 보고서 화면의 모든 수치는 `data/report-data.js` 하나에서 나옵니다. 이 파일은 `tools/build_data.py`가 post-lab의 Git 태그와 `tools/observations.json`(저장소로 확인할 수 없는 관측값: 세션 시각, 요청 수, 플랫폼 기록 날짜)을 읽어 만듭니다.

```bash
python tools/build_data.py ../POST-LAB-T05-B   # post-lab 저장소(t05 브랜치) 경로
```

## 폴더 구성

| 경로 | 내용 |
|---|---|
| `index.html`, `assets/` | 보고서 페이지와 스타일·스크립트 |
| `data/report-data.js` | 단일 데이터 원본 (자동 생성) |
| `app/` | 공식 V2 편집기 파일 그대로 |
| `evidence/` | 공식 검사 회차(baseline, a-02, b-01)의 증거 화면 |
| `tools/` | 데이터 생성·화면 캡처 스크립트 (배포에는 포함하지 않음) |
| `docs/screenshots/` | 보고서 확인용 캡처 (배포에는 포함하지 않음) |

## 공개 원칙

개인정보, 로컬 경로, 비밀값, AI 대화 전문, 관리용 원본 기록은 넣지 않았습니다.
