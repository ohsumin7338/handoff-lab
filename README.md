# HANDOFF LAB

> Can AI pick up where another AI left off?
> 두 개의 AI, 하나의 프로젝트, 끊기지 않는 개발 과정.

SKT ALEPH 과제 5 「AI 세션 간 컨텍스트 인수인계와 작업 재개 검증」의 결과 보고서입니다.
POST LAB 편집기에 SNS SAFE ZONE 기능을 추가하는 작업을 AI A가 시작하고, AI B가 저장소와 인수인계 문서만으로 이어받아 마무리한 과정을 기록했습니다.
이 보고서는 두 모델의 성능 대결이 아니라 **순차 인수인계 실험**입니다.

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 보고서 페이지 (01 개요 ~ 10 근거) |
| `assets/css/report.css`, `assets/js/report.js` | 보고서 스타일·렌더링. 화면의 모든 수치는 데이터 파일 하나에서 읽음 |
| `data/report-data.js` | **단일 데이터 원본**. `tools/build_data.py`가 자동 생성 (손으로 고치지 않음) |
| `tools/build_data.py` | POST LAB 저장소의 Git 태그에서 검사 정의·결과·해시·인수인계 문서를 읽어 데이터 생성 |
| `tools/observations.json` | Git으로 확인할 수 없는 관측값 (세션 시각, 요청 수, 플랫폼 기록, 학생 판단 문안) |
| `tools/capture.py` | 데스크톱·모바일 화면 캡처와 콘솔 오류·글꼴·가로 넘침 점검 |
| `app/` | V2(`t05-b-final`) 앱 파일 그대로 (34개, 바이트 단위 일치 확인). 「기능 체험」 섹션에서 실제로 실행 |
| `evidence/` | 공식 검사 회차(baseline, a-02, b-01)의 증거 화면 |
| `docs/screenshots/` | 보고서 확인용 캡처 |

백엔드, 외부 API, 분석 스크립트는 없습니다. CSP로 외부 연결(`connect-src 'none'`)을 막았습니다.

## 로컬 실행

```bash
python -m http.server 4180
# http://127.0.0.1:4180
```

## 데이터 다시 만들기

```bash
python tools/build_data.py ../POST-LAB-T05-B
```

V0·V1·V2 태그가 바뀌지 않는 한 같은 결과가 나옵니다. 실행 결과로 `app/`가 V2와 같은지, 고정 검사가 V0와 같은지도 출력합니다.

## 근거 버전

| 버전 | 커밋 | 태그 |
|---|---|---|
| V0 (AI A 시작) | `fa9274193b9c5a01c9d49a87fb5ecbf81668ff14` | `t05-v0` |
| V1 (AI A 인계 = AI B 시작) | `f0510cce836b9b91508a8261a14858db96ec63bc` | `t05-a-handoff` |
| V2 (AI B 종료 = 최종) | `23948e9737126007b6b5c553f84b0a8dd456a137` | `t05-b-final` |

원본 저장소: https://github.com/ohsumin7338/post-lab (브랜치 `t05`)

## 배포 계획 (학생 승인 후)

- 과제 3 운영 배포(POST LAB)와 **분리된 새 정적 호스팅 프로젝트**로 배포합니다. 빌드 단계 없음, 루트 디렉터리 = 이 폴더.
- 과제 3 저장소의 `main`·`t05` 브랜치와 기존 배포는 건드리지 않습니다.

## 공개 원칙

- 실제 개인정보, 로컬 경로, 비밀값, AI 대화 전문을 넣지 않습니다.
- 비교 구간에서는 서비스·모델 이름 없이 AI A, AI B로만 구분합니다.
