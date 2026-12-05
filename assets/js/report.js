/* HANDOFF LAB 보고서 화면. 모든 수치는 data/report-data.js(window.REPORT_DATA) 하나에서 읽는다.
   문서 값은 textContent로만 넣는다(innerHTML 미사용). */
(function () {
  'use strict';
  const D = window.REPORT_DATA;
  if (!D) return;

  /* ---------- 작은 도우미 ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
    return el;
  }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function s(tag, attrs, ...kids) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) if (v != null) el.setAttribute(k, v);
    for (const k of kids) if (k != null) el.append(k.nodeType ? k : document.createTextNode(String(k)));
    return el;
  }
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), D);
  const short = (c) => c.slice(0, 7);
  const ext = (href, text, cls) => h('a', { href, target: '_blank', rel: 'noopener', class: cls }, text);
  const mmss = (sec) => `${Math.floor(sec / 60)}분 ${String(sec % 60).padStart(2, '0')}초`;
  const hhmm = (iso) => (iso ? iso.slice(11, 19) : '');
  const statusBadge = (st) => h('span', { class: `st ${st ? st.toLowerCase().replace('_', '-') : 'na'}` }, st === 'NOT_RUN' ? '미실행' : st || '—');

  const A = D.ai.A, B = D.ai.B;
  const runA = D.runs['a-02'], runB = D.runs['b-01'], runV0 = D.runs.baseline;
  const KNOWN = (f) => f.suite === 'edge' && f.id === 5;
  const newFails = (reg) => reg.fails.filter((f) => !KNOWN(f)).length;
  const REQUIRED7 = ['목표', '현재 상태', '실행 명령', '통과 검사', '남은 문제', '다음 작업', '변경 금지 범위'];
  const has7 = (heads) => REQUIRED7.map((name) => heads.some((x) => x.replace(/^\d+\.\s*/, '').startsWith(name)));

  $$('[data-bind]').forEach((el) => { el.textContent = get(el.dataset.bind) ?? ''; });

  /* ---------- 01 Overview ---------- */
  const items7Now = has7(D.handoff.headings);
  const kpis = [
    ['최종 고정 검사', `${runB.counts.PASS}/${D.fixedTests.count}`, 'PASS · 공식 회차 b-01', 'ok'],
    ['인수인계 필수 항목', `${items7Now.filter(Boolean).length}/7`, '최종 인수인계 문서', 'ok'],
    ['총 사용자 요청', `${A.requests + B.requests}회`, `AI A ${A.requests}회 + AI B ${B.requests}회`, ''],
    ['고정 검사 변경', `${D.fixedTests.changedSinceV0.length}건`, 'V0 대비 검사·기대값·도구', 'ok'],
    ['신규 회귀 오류', `${newFails(D.regression.B)}건`, `기존 회귀 ${D.regression.B.pass}/${D.regression.B.total}`, 'ok'],
    ['공식 과정 기록', `${D.platformRecords.length}/4`, 'A 시작 → A 인계 → B 시작 → B 종료', 'ok'],
  ];
  $('#kpis').append(...kpis.map(([label, value, sub, tone]) =>
    h('li', { class: `kpi ${tone}` }, h('span', { class: 'kpi-label' }, label), h('strong', { class: 'kpi-value' }, value), h('span', { class: 'kpi-sub' }, sub))));
  $('#kpi-note').textContent = `기존 회귀 검사의 FAIL 1건(극단 입력 5번, 국기 이모지)은 과제 3부터 알려진 오류라 신규 오류에 넣지 않았습니다.`;

  /* ---------- 02 Methodology ---------- */
  $('#method-common').append(
    h('li', {}, h('b', {}, '기반'), ' 과제 3의 POST LAB 편집기(정적 웹앱)'),
    h('li', {}, h('b', {}, '개선 기능'), ' SNS SAFE ZONE — 안전영역 검사와 자동 위치 보정'),
    h('li', {}, h('b', {}, '최초 요청'), ` 두 AI에 같은 전문(${D.initialRequest.chars.toLocaleString()}자)`),
    h('li', {}, h('b', {}, '고정 검사'), ` 같은 ${D.fixedTests.count}개(T01~T10), 시작 전 해시 고정`),
    h('li', {}, h('b', {}, '시간 상한'), ` AI별 ${D.limits.minutes}분`),
    h('li', {}, h('b', {}, '요청 상한'), ` AI별 사용자 요청 ${D.limits.requests}회`),
    h('li', {}, h('b', {}, '인계'), ' AI B는 AI A의 대화 전문 없이 V1 저장소와 인수인계 문서로 재개'),
  );
  $('#scope-a').append(...A.scope.map((t) => h('li', {}, t)));
  $('#scope-b').append(...B.scope.map((t) => h('li', {}, t)));

  /* ---------- 03 Timeline ---------- */
  const tlEvents = { A: [], B: [] };
  for (const e of D.sessionEvents) tlEvents[e.who].push({ time: e.time, kind: e.kind, text: e.text });
  const gitEv = [
    ['A', 't05-v0', 'V0 확정 (실험 시작 버전)'],
    ['A', 't05-a-1', 'AI A 구현 커밋 t05-a-1'],
    ['A', 't05-a-final', 'AI A 기록 커밋 t05-a-final'],
    ['A', 't05-a-handoff', 'V1 확정 (인수인계 보완 커밋 t05-a-handoff)'],
    ['B', 't05-b-1', 'AI B 구현 커밋 t05-b-1'],
    ['B', 't05-b-final', 'V2 확정 (최종 커밋 t05-b-final)'],
  ];
  for (const [who, tag, text] of gitEv) {
    const t = D.tags.find((x) => x.tag === tag);
    tlEvents[who].push({ time: hhmm(t.date), kind: 'git', text, sub: short(t.commit) });
  }
  const runEv = [
    ['A', 'a-dev1', '비공식 전체 실행 a-dev1 (규칙 위반, 회차 아님)'],
    ['A', 'a-01', '공식 회차 a-01'],
    ['A', 'a-02', '공식 회차 a-02 (새 임시 복제본)'],
    ['B', 'b-check', '부분 확인 b-check (T07~T09만, 회차 아님)'],
    ['B', 'b-01', '공식 회차 b-01'],
  ];
  for (const [who, label, text] of runEv) {
    const r = D.runs[label];
    const c = r.counts;
    tlEvents[who].push({ time: hhmm(r.startedAt), kind: 'test', text, sub: `PASS ${c.PASS} / FAIL ${c.FAIL}${c.NOT_RUN ? ` / 미실행 ${c.NOT_RUN}` : ''}` });
  }
  tlEvents.A.push({ time: hhmm(D.regression.A.ranAt), kind: 'test', text: '기존 회귀 검사 t05-a 완료', sub: `${D.regression.A.pass}/${D.regression.A.total}` });
  tlEvents.B.push({ time: hhmm(D.regression.B.ranAt), kind: 'test', text: '기존 회귀 검사 t05-b 완료', sub: `${D.regression.B.pass}/${D.regression.B.total}` });
  const key = (t) => (t ? t.replace('약 ', '').padEnd(8, ':00').slice(0, 8) : '99:99:99');
  const KIND = { session: '세션 기록', observed: '관측', platform: '플랫폼 날짜', git: 'Git', test: '검사' };
  for (const who of ['A', 'B']) {
    const list = tlEvents[who].sort((x, y) => key(x.time).localeCompare(key(y.time)));
    $(`#tl-${who.toLowerCase()}`).append(...list.map((e) =>
      h('li', { class: `tl-item k-${e.kind}` },
        h('span', { class: 'tl-time' }, e.time || '날짜만'),
        h('span', { class: `badge ${e.kind}` }, KIND[e.kind]),
        h('span', { class: 'tl-text' }, e.text, e.sub ? h('span', { class: 'tl-sub' }, ` · ${e.sub}`) : null))));
  }
  const dur = $('#duration');
  for (const [who, ai] of [['A', A], ['B', B]]) {
    const pct = (ai.elapsedSeconds / 60 / D.limits.minutes) * 100;
    const fill = h('div', { class: `dur-fill ${who.toLowerCase()}` });
    fill.style.width = `${pct.toFixed(1)}%`; // CSSOM: CSP style-src 'self'에서도 허용
    dur.append(h('div', { class: 'dur-row' },
      h('span', { class: `tag ${who.toLowerCase()}` }, `AI ${who}`),
      h('div', { class: 'dur-track', role: 'img', 'aria-label': `AI ${who} 실제 경과 ${mmss(ai.elapsedSeconds)}, 상한 ${D.limits.minutes}분` }, fill),
      h('span', { class: 'dur-val' }, `${ai.firstMessage} → ${ai.lastResponse} · ${mmss(ai.elapsedSeconds)}`)));
  }
  dur.append(h('p', { class: 'muted small' }, `막대 전체 길이 = 공통 시간 상한 ${D.limits.minutes}분. 작업 시간은 첫 메시지부터 마지막 응답 완료까지입니다.`));

  /* ---------- 04 Blind Comparison ---------- */
  const rows = [
    ['시작 버전', A.startVersion, B.startVersion],
    ['종료 버전', A.endVersion, B.endVersion],
    ['실제 경과 시간', mmss(A.elapsedSeconds), mmss(B.elapsedSeconds)],
    ['플랫폼 기록 시간', `${A.platformMinutes}분`, `${B.platformMinutes}분`],
    ['사용자 요청', `${A.requests}회`, `${B.requests}회`],
    ['공식 검사 회차', `${D.summaries.A.officialRounds}회`, `${D.summaries.B.officialRounds}회`],
    ['공식 오류 회차', `${D.summaries.A.errorRounds}회`, `${D.summaries.B.errorRounds}회`],
    ['FAIL이 나온 전체 실행 (비공식 포함)', `${A.failRunsTotal}회`, `${B.failRunsTotal}회`],
    ['최종 검사 통과', `${runA.counts.PASS}/${D.fixedTests.count}`, `${runB.counts.PASS}/${D.fixedTests.count}`],
    ['기존 회귀 검사', `${D.regression.A.pass}/${D.regression.A.total}`, `${D.regression.B.pass}/${D.regression.B.total}`],
    ['신규 회귀 오류', `${newFails(D.regression.A)}건`, `${newFails(D.regression.B)}건`],
  ];
  $('#compare-table').append(
    h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, '항목'), h('th', { scope: 'col' }, h('span', { class: 'tag a' }, 'AI A')), h('th', { scope: 'col' }, h('span', { class: 'tag b' }, 'AI B')))),
    h('tbody', {}, ...rows.map(([k, a, b]) => h('tr', {}, h('th', { scope: 'row' }, k), h('td', {}, a), h('td', {}, b)))));
  $('#round-notes').append(
    h('li', {}, `AI A의 공식 오류 회차는 ${D.summaries.A.errorRounds}회(a-01, a-02)입니다. 규칙을 어긴 비공식 전체 실행 a-dev1까지 더하면 FAIL이 나온 실행은 ${A.failRunsTotal}회입니다.`),
    h('li', {}, 'AI B의 b-check는 T07~T09만 돌린 부분 실행이라 공식 회차에 넣지 않습니다.'),
    h('li', {}, '관리자의 새 복제본 재현 검사(V1 7/10, V2 10/10)도 공식 회차가 아닙니다.'),
    h('li', {}, 'AI A의 최종 7/10은 정상 범위입니다. T07~T09(자동 보정)는 처음부터 AI B의 몫으로 나눴습니다.'));

  const tip = h('div', { class: 'tip', role: 'tooltip', hidden: true });
  document.body.append(tip);
  function showTip(ev, text) {
    tip.textContent = text; tip.hidden = false;
    const r = (ev.currentTarget || ev.target).getBoundingClientRect();
    tip.style.left = `${Math.min(window.innerWidth - tip.offsetWidth - 8, Math.max(8, r.left + r.width / 2 - tip.offsetWidth / 2))}px`;
    tip.style.top = `${r.top + window.scrollY - tip.offsetHeight - 8}px`;
  }
  const hideTip = () => { tip.hidden = true; };

  function barChart({ title, unit, a, b, max, cap, capLabel, fmt, note }) {
    const W = 320, rowH = 34, top = 8, left = 52, right = 64, Hh = top + rowH * 2 + 26;
    const x = (v) => left + (v / max) * (W - left - right);
    const svg = s('svg', { viewBox: `0 0 ${W} ${Hh}`, class: 'chart', role: 'img', 'aria-label': `${title}: AI A ${fmt(a)}, AI B ${fmt(b)}${cap ? `, 상한 ${cap}${unit}` : ''}` });
    const ticks = max <= 10 ? Array.from({ length: max + 1 }, (_, i) => i).filter((i) => max <= 4 || i % 2 === 0 || i === max) : [0, 15, 30, 45].filter((t) => t <= max);
    for (const t of ticks) {
      svg.append(s('line', { x1: x(t), x2: x(t), y1: top - 2, y2: top + rowH * 2, class: 'grid' }));
      svg.append(s('text', { x: x(t), y: Hh - 8, class: 'tick', 'text-anchor': 'middle' }, String(t)));
    }
    [['A', a], ['B', b]].forEach(([who, v], i) => {
      const y = top + i * rowH + 6, bh = 20;
      svg.append(s('text', { x: 0, y: y + bh / 2 + 4, class: 'lbl' }, `AI ${who}`));
      const w = Math.max(v > 0 ? 4 : 0, x(v) - left);
      const bar = s('path', { d: roundRight(left, y, w, bh, Math.min(4, w)), class: `bar ${who.toLowerCase()}`, tabindex: '0' });
      const label = `AI ${who} · ${title}: ${fmt(v)}`;
      bar.addEventListener('mouseenter', (e) => showTip(e, label));
      bar.addEventListener('focus', (e) => showTip(e, label));
      bar.addEventListener('mouseleave', hideTip);
      bar.addEventListener('blur', hideTip);
      svg.append(bar);
      svg.append(s('text', { x: left + w + 6, y: y + bh / 2 + 4, class: 'val' }, fmt(v)));
    });
    if (cap) {
      svg.append(s('line', { x1: x(cap), x2: x(cap), y1: top - 4, y2: top + rowH * 2 + 2, class: 'cap' }));
      svg.append(s('text', { x: x(cap) - 3, y: top + rowH * 2 + 14, class: 'cap-t', 'text-anchor': 'end' }, capLabel));
    }
    return h('figure', { class: 'chart-card' }, h('figcaption', {}, h('strong', {}, title), h('span', {}, unit === '분' ? '단위: 분' : `단위: ${unit}`)), svg, note ? h('p', { class: 'chart-note' }, note) : null);
  }
  function roundRight(x, y, w, hgt, r) {
    if (w <= 0) return '';
    return `M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + hgt - r}Q${x + w},${y + hgt} ${x + w - r},${y + hgt}H${x}Z`;
  }
  const minA = A.elapsedSeconds / 60, minB = B.elapsedSeconds / 60;
  $('#charts').append(
    barChart({ title: '실제 경과 시간', unit: '분', a: minA, b: minB, max: 45, cap: D.limits.minutes, capLabel: `상한 ${D.limits.minutes}분`, fmt: (v) => `${v.toFixed(1)}분` }),
    barChart({ title: '사용자 요청', unit: '회', a: A.requests, b: B.requests, max: 8, cap: D.limits.requests, capLabel: `상한 ${D.limits.requests}회`, fmt: (v) => `${v}회` }),
    barChart({ title: '공식 오류 회차', unit: '회', a: D.summaries.A.errorRounds, b: D.summaries.B.errorRounds, max: 3, fmt: (v) => `${v}회`, note: '공식 회차 중 FAIL이 1개 이상인 회차 수' }),
    barChart({ title: '최종 고정 검사 통과', unit: '개 (10개 중)', a: runA.counts.PASS, b: runB.counts.PASS, max: 10, fmt: (v) => `${v}/10`, note: 'AI A의 T07~T09는 B 범위라 미구현' }),
  );
  const L = D.links;
  $('#rework').append(
    h('div', { class: 'rw' }, h('span', { class: 'tag a' }, 'AI A'), h('code', {}, `V0 ${short(D.versions.V0.commit)} → V1 ${short(D.versions.V1.commit)}`), ext(L.compareA, '변경 비교 보기', 'btn small')),
    h('div', { class: 'rw' }, h('span', { class: 'tag b' }, 'AI B'), h('code', {}, `V1 ${short(D.versions.V1.commit)} → V2 ${short(D.versions.V2.commit)}`), ext(L.compareB, '변경 비교 보기', 'btn small')));

  /* ---------- 05 Fixed Test Matrix ---------- */
  const STAGES = [['baseline', 'V0 기준', runV0], ['a-02', 'AI A', runA], ['b-01', 'AI B', runB]];
  const fmtLayer = (l) => `${l.key}「${l.text}」 x${l.x} y${l.y} · 영역 너비 ${l.boxWidth} · ${({ left: '왼쪽', center: '가운데', right: '오른쪽' })[l.align] || l.align} 정렬${l.fontSize ? ` · 크기 ${l.fontSize}` : ''}`;
  const matrix = $('#matrix');
  matrix.append(h('div', { class: 'm-head', 'aria-hidden': 'true' }, h('span', {}, 'ID'), h('span', {}, '검사'), ...STAGES.map(([, name]) => h('span', { class: 'c' }, name)), h('span', {})));
  for (const t of D.fixedTests.tests) {
    const id = `t-${t.id}`;
    const btn = h('button', { type: 'button', class: 'm-row', 'aria-expanded': 'false', 'aria-controls': id },
      h('span', { class: 'm-id' }, t.id), h('span', { class: 'm-title' }, t.title),
      ...STAGES.map(([, name, r]) => h('span', { class: 'c', 'data-label': name }, statusBadge(r.results[t.id].status))),
      h('span', { class: 'chev', 'aria-hidden': 'true' }));
    const detail = h('div', { class: 'm-detail', id, hidden: true });
    detail.append(
      h('p', { class: 'purpose' }, t.purpose),
      h('dl', { class: 'spec' },
        h('dt', {}, '입력'), h('dd', {}, `${t.ratio} 캔버스 · 배경 ${t.fixture || '이미지 없음'}`, ...(t.layers || []).map((l) => h('div', { class: 'layer' }, fmtLayer(l)))),
        t.preconditions && t.preconditions.length ? [h('dt', {}, '준비'), h('dd', {}, h('ul', {}, ...t.preconditions.map((p) => h('li', {}, p))))] : null,
        h('dt', {}, '조작'), h('dd', {}, h('ol', {}, ...t.steps.map((p) => h('li', {}, p)))),
        h('dt', {}, '기대 결과'), h('dd', {}, h('ul', {}, ...t.expected.map((p) => h('li', {}, p))))),
      h('div', { class: 'obs' }, ...STAGES.map(([label, name, r]) => {
        const res = r.results[t.id];
        return h('div', { class: 'obs-col' },
          h('h4', {}, `${name} `, statusBadge(res.status), h('span', { class: 'muted small' }, ` ${r.label} · ${short(r.commit)}`)),
          res.reason ? h('p', { class: 'reason' }, res.reason) : null,
          res.checks.length ? h('ul', { class: 'checks' }, ...res.checks.map((c) => h('li', { class: c.ok ? 'ok' : 'no' }, h('span', { class: 'sr-only' }, c.ok ? '통과: ' : '실패: '), c.check, c.value != null && typeof c.value !== 'object' ? h('span', { class: 'v' }, ` (관찰값 ${c.value})`) : null))) : null,
          res.evidence.length ? h('div', { class: 'thumbs' }, ...res.evidence.map((src) => thumb(src, `${t.id} ${name} 증거 화면`))) : null);
      })));
    btn.addEventListener('click', () => toggleRow(btn, detail));
    matrix.append(h('div', { class: 'm-item', 'data-id': t.id }, btn, detail));
  }
  function toggleRow(btn, detail, force) {
    const open = force ?? btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    detail.hidden = !open;
  }
  let fStage = 'all', fStatus = 'all';
  function applyFilter() {
    let n = 0;
    for (const item of $$('.m-item', matrix)) {
      const tid = item.dataset.id;
      const stages = fStage === 'all' ? STAGES.map(([l]) => l) : [fStage];
      const ok = fStatus === 'all' || stages.some((l) => D.runs[l].results[tid].status === fStatus);
      item.hidden = !ok; if (ok) n++;
    }
    $('#f-count').textContent = `${n}개 표시`;
  }
  $('#f-stage').addEventListener('change', (e) => { fStage = e.target.value; applyFilter(); });
  $$('.seg button').forEach((b) => b.addEventListener('click', () => {
    $$('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    fStatus = b.dataset.status; applyFilter();
  }));
  $('#expand-all').addEventListener('click', (e) => {
    const open = e.currentTarget.dataset.open !== '1';
    e.currentTarget.dataset.open = open ? '1' : '0';
    e.currentTarget.textContent = open ? '모두 접기' : '모두 펼치기';
    $$('.m-item', matrix).forEach((it) => toggleRow($('.m-row', it), $('.m-detail', it), open));
  });
  applyFilter();
  $('#matrix-note').textContent = `V0 기준(baseline)은 기능이 없는 상태에서 잰 기준 결과입니다(앱 코드가 V0와 같은 직전 후보 ${short(runV0.commit)}에서 실행, 회차 아님). AI A 열은 마지막 공식 회차 a-02이며 a-01도 결과가 같습니다. 검사 정의: FIXED_TESTS.json version ${D.fixedTests.version}, V0와 SHA-256 ${D.fixedTests.sameAsV0 ? '동일' : '다름'}.`;

  /* ---------- 06 Live Demo ---------- */
  $('#demo-commit').textContent = short(D.app.commit);
  const tries = [
    ['안전영역 가이드 ON/OFF', '캔버스 위 「안전영역」 버튼을 누르면 점선 가이드가 나타나고, 다시 누르면 사라집니다.'],
    ['비율 전환', '「1:1」「4:5」「9:16」을 바꾸면 가이드 위치가 비율에 맞게 바뀝니다. 9:16은 위아래 여백이 더 큽니다.'],
    ['이탈 방향 경고', '「문구 추가」로 문구를 만들고 가장자리로 끌면 아래에 벗어난 방향(상단·하단·좌측·우측) 경고가 나옵니다.'],
    ['선택 문구 자동 보정', '경고 안의 「선택 문구 자동 보정」을 누르면 위치만 안전영역 안으로 옮겨집니다.'],
    ['위험 문구 일괄 보정', '여러 문구를 밖으로 둔 뒤 「위험 문구 일괄 보정」을 누릅니다. Ctrl+Z 한 번이면 모두 되돌아갑니다.'],
    ['보정 불가 안내', '오른쪽 속성 패널에서 글자 크기와 영역 너비를 키워 문구를 안전영역보다 넓게 만든 뒤 보정하면, 옮기지 않고 「위치 이동만으로」 들어갈 수 없다는 안내가 나옵니다.'],
    ['PNG에서 가이드 제외', '가이드를 켠 채 「PNG 다운로드」를 누르면, 받은 이미지에는 가이드 선이 없습니다.'],
  ];
  $('#try').append(...tries.map(([t, d]) => h('li', {}, h('strong', {}, t), h('span', {}, d))));
  const pairs = [
    ['T01 가이드 표시', 'evidence/baseline/T01-fail.png', 'V0 기준: 안전영역 버튼 없음', 'evidence/a-02/T01-on.png', 'AI A 종료(a-02): 가이드 ON'],
    ['T06 이탈 방향 경고', 'evidence/baseline/T06-fail.png', 'V0 기준: 경고 없음', 'evidence/a-02/T06-warn.png', 'AI A 종료(a-02): 상단·좌측 이탈 경고'],
    ['T07 선택 문구 자동 보정', 'evidence/a-02/T07-fail.png', 'AI A 종료(a-02): 경고만 있고 보정 버튼 없음', 'evidence/b-01/T07-fixed.png', 'AI B 종료(b-01): 위치 보정 완료'],
    ['T08 위험 문구 일괄 보정', 'evidence/a-02/T08-fail.png', 'AI A 종료(a-02): 일괄 보정 버튼 없음', 'evidence/b-01/T08-fixed-all.png', 'AI B 종료(b-01): 일괄 보정 완료'],
    ['T09 보정 불가 문구', 'evidence/a-02/T09-fail.png', 'AI A 종료(a-02): 보정 기능 없음', 'evidence/b-01/T09-too-large.png', 'AI B 종료(b-01): 옮기지 않고 안내'],
  ];
  $('#beforeafter').append(...pairs.map(([title, s1, c1, s2, c2]) => h('figure', { class: 'ba' },
    h('figcaption', {}, title),
    h('div', { class: 'ba-pair' }, h('div', {}, thumb(s1, c1, true), h('span', { class: 'cap' }, c1)), h('div', {}, thumb(s2, c2, true), h('span', { class: 'cap' }, c2))))));

  /* ---------- 07 Handoff ---------- */
  const HO = D.handoff;
  const reproA = D.reproductions.find((r) => r.label === 'a-02');
  const reproV1 = D.reproductions.find((r) => r.target === 'V1');
  const reproV2 = D.reproductions.find((r) => r.target === 'V2');
  const hk = [
    [`${HO.chars.toLocaleString()}자`, '최종 인수인계 문서'],
    [`${items7Now.filter(Boolean).length}/7`, '필수 항목'],
    [reproA.result, 'AI A 새 디렉터리 재현'],
    [reproV1.result, '관리자 V1 재현'],
    [reproV2.result, '관리자 V2 재현'],
    [`${B.questions}회`, 'AI B 추가 질문'],
    [`${B.extraInfoGiven}회`, 'AI B에 준 추가 정보'],
    [HO.sameInV2 ? '0건' : '변경 있음', 'B 작업 중 문서 변경'],
    [B.handoffGapReported ? '있음' : '없음', 'B 단계 인계 누락 보고'],
  ];
  $('#handoff-kpis').append(...hk.map(([v, l]) => h('li', { class: 'kpi' }, h('strong', { class: 'kpi-value' }, v), h('span', { class: 'kpi-label' }, l))));
  const curHeads = HO.headings.map((x) => x.replace(/^\d+\.\s*/, ''));
  $('#items7').append(...REQUIRED7.map((name, i) => h('li', { class: items7Now[i] ? 'ok' : 'no' }, h('span', { class: 'sr-only' }, items7Now[i] ? '있음: ' : '없음: '), name, h('span', { class: 'muted small' }, ` — 「${HO.headings[i] || ''}」`))));
  const prevHas = has7(HO.previous.headings);
  $('#docdiff').append(
    h('div', { class: 'doc' }, h('h4', {}, `인계 직전 문서 · ${HO.previous.chars.toLocaleString()}자`), h('p', { class: 'muted small' }, '플랫폼 입력 한도 4,000자 초과'), h('ol', {}, ...HO.previous.headings.map((x) => h('li', {}, x.replace(/^\d+\.\s*/, ''))))),
    h('div', { class: 'doc now' }, h('h4', {}, `최종 문서(V1) · ${HO.chars.toLocaleString()}자`), h('p', { class: 'muted small' }, '7개 필수 항목 구조'), h('ol', {}, ...curHeads.map((x) => h('li', {}, x)))));
  const missing = REQUIRED7.filter((_, i) => !prevHas[i]);
  $('#handoff-revision').textContent = `${HO.revision} 이전 문서에서 별도 항목으로 찾을 수 없던 것: ${missing.join(', ')}.`;
  $('#repro-table').append(
    h('thead', {}, h('tr', {}, ...['누가', '대상', '결과', '공식 회차', '내용'].map((x) => h('th', { scope: 'col' }, x)))),
    h('tbody', {}, ...D.reproductions.map((r) => h('tr', {}, h('td', {}, r.who), h('td', {}, r.target), h('td', {}, h('b', {}, r.result)), h('td', {}, r.official ? '예' : '아니오'), h('td', {}, r.note)))));
  $('#handoff-match').append(h('strong', {}, '플랫폼 입력값과 문서의 일치 검증'), h('p', {}, HO.platformMatch), h('p', { class: 'muted small' }, `HANDOFF.md SHA-256 ${HO.sha256}`));

  /* ---------- 08 Findings ---------- */
  $('#findings-list').append(...D.findings.map((f) => h('li', {}, h('h3', {}, f.title), h('p', {}, f.body))));
  $('#caveats').append(...D.caveats.map((c) => h('div', { class: 'callout' }, h('strong', {}, c.title), h('p', {}, c.body))));

  /* ---------- 09 Decision ---------- */
  const dec = D.decision;
  $('#decision-list').append(
    h('div', { class: 'dec' }, h('span', { class: 'dec-k' }, 'AI에게 맡긴 일'), h('p', {}, dec.delegated)),
    h('div', { class: 'dec' }, h('span', { class: 'dec-k' }, '내가 판단한 일'), h('p', {}, dec.judged)),
    h('div', { class: 'dec' }, h('span', { class: 'dec-k' }, 'AI의 제안을 따르지 않은 일'), h('p', {}, dec.rejected)));
  $('#criterion').textContent = dec.criterion;

  /* ---------- 10 Evidence ---------- */
  $('#versions').append(...['V0', 'V1', 'V2'].map((k) => {
    const v = D.versions[k];
    return h('div', { class: 'ver-card' },
      h('div', { class: 'ver-top' }, h('span', { class: 'ver big' }, k), h('code', {}, v.tag)),
      h('p', { class: 'muted small' }, v.role),
      h('code', { class: 'hash' }, v.commit),
      h('div', { class: 'ver-actions' }, copyBtn(v.commit, `${k} 커밋 ID 복사`), ext(v.url, 'GitHub에서 보기', 'btn small')),
      h('p', { class: 'muted small' }, `커밋 시각 ${v.date.replace('T', ' ').slice(0, 19)}`));
  }));
  $('#versions').append(h('div', { class: 'tags-line' }, h('span', { class: 'muted small' }, '중간 태그: '),
    ...D.tags.filter((t) => !['t05-v0', 't05-a-handoff', 't05-b-final'].includes(t.tag)).map((t) => h('span', { class: 'chip' }, ext(t.url, `${t.tag} ${short(t.commit)}`)))));
  $('#commands').textContent = [
    'git clone https://github.com/ohsumin7338/post-lab',
    'cd post-lab',
    `git checkout ${D.versions.V2.commit}`,
    'python -m venv .venv',
    '.venv\\Scripts\\python -m pip install -r t05/requirements.txt',
    '.venv\\Scripts\\python t05/tests/verify_fixed.py',
    '.venv\\Scripts\\python t05/tests/run_fixed_tests.py --out result.json',
    '.venv\\Scripts\\python tools/serve.py 4175',
  ].join('\n');
  const hashRows = [
    ['FIXED_TESTS.json (SHA-256)', D.fixedTests.sha256],
    ['V0 대비 고정 검사 파일', D.fixedTests.sameAsV0 ? '동일' : '다름'],
    ['V0 대비 변경된 검사·도구·기대값 파일', `${D.fixedTests.changedSinceV0.length}개`],
    ['최초 요청 INITIAL_REQUEST.md (SHA-256)', D.initialRequest.sha256],
    ['인수인계 HANDOFF.md, V1 (SHA-256)', HO.sha256],
    ['V1과 V2의 HANDOFF.md', HO.sameInV2 ? '동일' : '다름'],
    ['보고서의 편집기 파일과 V2', D.app.identical ? `${D.app.files}개 파일 바이트 단위 동일` : '다름'],
  ];
  $('#hashes').append(...hashRows.flatMap(([k, v]) => [h('dt', {}, k), h('dd', {}, h('code', {}, v))]));
  const runLink = (k) => h('li', {}, ext(D.runs[k].fileUrl, D.runs[k].file), h('span', { class: 'muted small' }, ` ${D.runs[k].official ? '공식' : '비공식'} · PASS ${D.runs[k].counts.PASS}/FAIL ${D.runs[k].counts.FAIL}`));
  $('#result-links').append(
    h('li', {}, ext(D.fixedTests.fileUrl, 't05/FIXED_TESTS.json'), h('span', { class: 'muted small' }, ' 고정 검사 정의')),
    h('li', {}, ext(L.experimentPlan, 't05/EXPERIMENT_PLAN.md'), h('span', { class: 'muted small' }, ' 실험 계획·상한')),
    h('li', {}, ext(L.preValidation, 't05/PRE_VALIDATION.md'), h('span', { class: 'muted small' }, ' 사전 검증 기록')),
    h('li', {}, ext(D.initialRequest.fileUrl, 't05/INITIAL_REQUEST.md'), h('span', { class: 'muted small' }, ' 공통 최초 요청')),
    h('li', {}, ext(HO.fileUrl, 't05/HANDOFF.md (V1)'), h('span', { class: 'muted small' }, ' 인수인계 문서')),
    h('li', {}, ext(HO.previous.fileUrl, 't05/handoff-history/HANDOFF.t05-a-final.md'), h('span', { class: 'muted small' }, ' 보완 전 문서')),
    h('li', {}, ext(L.aResults, 't05/results/ai-a-results.json'), h('span', { class: 'muted small' }, ' AI A 회차 요약')),
    h('li', {}, ext(L.bResults, 't05/results/ai-b-results.json'), h('span', { class: 'muted small' }, ' AI B 회차 요약')),
    ...['baseline', 'a-dev1', 'a-01', 'a-02', 'b-check', 'b-01'].map(runLink),
    h('li', {}, ext(L.versionsJson, 't05/versions.json'), h('span', { class: 'muted small' }, ' 버전 기록')),
    h('li', {}, ext(L.timeline, 't05/logs/timeline.json'), h('span', { class: 'muted small' }, ' 저장소 타임라인')));
  const crit = [
    ['C01~C04', '고정 검사 10개, ID·입력·기대값', '#tests'],
    ['C05~C06', '공통 시간·요청 상한(실험 전 기록)', '#method'],
    ['C07', 'A 시작 → A 인계 → B 시작 → B 종료 기록 순서', '#timeline'],
    ['C08~C09', 'AI A 종료 버전과 검사 결과 보존', '#evidence'],
    ['C10~C12', '인수인계 7개 항목, 새 디렉터리 재현, 버전 ID 일치', '#handoff'],
    ['C13~C15', 'AI B 제공 자료, 인계 내용 일치, 누락 기록', '#handoff'],
    ['C16~C20', 'B 기능 완성, 같은 검사 10개, 삭제·완화·기대값 변경 0', '#tests'],
    ['C23~C27', '비교표: 시간·요청·오류 회차·통과 수, 시작·종료 버전', '#comparison'],
    ['C28', '판정 구간 블라인드', '#comparison'],
    ['C29~C31', '도구 선택 기준, 확인 방법, 판단 3줄', '#decision'],
    ['C37~C38', '개인정보·비밀값 0건', '#evidence'],
    ['C39', 'AI B는 다른 서비스 또는 모델 (실제 이름은 플랫폼 과정 기록에만 등록)', '#method'],
    ['C50~C53', '각 AI의 시간·요청이 상한 이하', '#comparison'],
    ['C21', '결과물·소스 URL이 로그인 없이 열림 (공개 배포 후 확인)', '#evidence'],
  ];
  $('#criteria').append(
    h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, '기준'), h('th', { scope: 'col' }, '내용'), h('th', { scope: 'col' }, '근거 위치'))),
    h('tbody', {}, ...crit.map(([c, t, href]) => h('tr', {}, h('td', {}, h('code', {}, c)), h('td', {}, t), h('td', {}, h('a', { href }, $(href + ' h2').textContent))))));
  $('#footer-src').append(
    `데이터 원본: data/report-data.js (V2 ${D.versions.V2.commit}에서 생성) · 편집기: app/ (V2 앱 파일 ${D.app.files}개 그대로) · `,
    h('a', { href: D.project.reportRepo, target: '_blank', rel: 'noopener' }, '보고서 소스 저장소'),
    ' (공식 실험 소스 아님)');

  /* ---------- 공용: 썸네일·확대 보기·복사·인쇄 ---------- */
  function thumb(src, alt, large) {
    return h('button', { type: 'button', class: `thumb${large ? ' lg' : ''}`, onclick: () => openImage(src, alt), 'aria-label': `${alt} 확대` },
      h('img', { src, alt, loading: 'lazy', width: 1366, height: 768 }));
  }
  const viewer = $('#viewer');
  function openViewer(title, node) {
    $('#viewer-title').textContent = title;
    $('#viewer-body').replaceChildren(node);
    viewer.showModal();
  }
  function openImage(src, alt) { openViewer(alt, h('img', { src, alt, class: 'full' })); }
  viewer.addEventListener('click', (e) => { if (e.target === viewer) viewer.close(); });
  function copyBtn(text, label) {
    const b = h('button', { type: 'button', class: 'btn small', 'aria-label': label }, '복사');
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); b.textContent = '복사됨'; }
      catch { const ta = h('textarea', {}, text); document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); b.textContent = '복사됨'; }
      setTimeout(() => { b.textContent = '복사'; }, 1600);
    });
    return b;
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-action]');
    if (!a) return;
    if (a.dataset.action === 'print') window.print();
    if (a.dataset.action === 'close-viewer') viewer.close();
    if (a.dataset.action === 'open-handoff') openViewer(`t05/HANDOFF.md · V1 · ${HO.chars.toLocaleString()}자`, h('pre', { class: 'doc-text' }, HO.text));
  });
  window.addEventListener('beforeprint', () => $$('.m-item', matrix).forEach((it) => { it.hidden = false; toggleRow($('.m-row', it), $('.m-detail', it), true); }));

  /* 현재 섹션 표시 */
  const links = $$('.toc a');
  const io = new IntersectionObserver((ents) => {
    for (const en of ents) if (en.isIntersecting) links.forEach((l) => l.toggleAttribute('aria-current', l.getAttribute('href') === `#${en.target.id}`));
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section').forEach((sec) => io.observe(sec));
})();
