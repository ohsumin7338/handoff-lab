"""HANDOFF LAB 데이터 원본(data/report-data.js)을 만든다.

- 검사 정의·결과·커밋·해시·인수인계 문서는 POST LAB 저장소의 Git 태그에서 직접 읽는다(작업 트리 아님).
- 저장소로 확인할 수 없는 관측값(세션 시각·요청 수·플랫폼 기록)은 tools/observations.json에서 읽는다.
- app/ 폴더가 V2(t05-b-final)의 앱 파일과 바이트 단위로 같은지도 확인해 기록한다.

사용법: python tools/build_data.py [POST LAB 저장소 경로]   (기본값 ../POST-LAB-T05-B)
"""
import hashlib
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
REPO = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "POST-LAB-T05-B"
V2_TAG = "t05-b-final"
GITHUB = "https://github.com/ohsumin7338/post-lab"
TAGS = ["t05-v0", "t05-a-1", "t05-a-final", "t05-a-handoff", "t05-b-1", "t05-b-final"]
APP_PATHS = ["index.html", "css", "js", "assets"]
EVIDENCE_LABELS = {"baseline", "a-02", "b-01"}


def git(*args, binary=False):
    out = subprocess.run(["git", "-C", str(REPO), *args], capture_output=True, check=True).stdout
    return out if binary else out.decode("utf-8").strip()


def show(rev, path, binary=False):
    return git("show", f"{rev}:{path}", binary=binary)


def jshow(rev, path):
    return json.loads(show(rev, path))


def sha(b):
    return hashlib.sha256(b).hexdigest()


def commit_info(rev):
    full, date, subject = git("log", "-1", "--format=%H%x00%cI%x00%s", rev).split("\x00")
    return {"commit": full, "date": date, "subject": subject, "url": f"{GITHUB}/commit/{full}"}


def blob_url(path, rev):
    return f"{GITHUB}/blob/{rev}/{path}"


def local_evidence(paths):
    out = []
    for p in paths or []:
        parts = p.split("/")
        if len(parts) >= 2 and parts[-2] in EVIDENCE_LABELS:
            local = ROOT / "evidence" / parts[-2] / parts[-1]
            if local.exists():
                out.append(f"evidence/{parts[-2]}/{parts[-1]}")
    return out


def run_summary(rev, path):
    d = jshow(rev, path)
    return {
        "label": d["label"],
        "file": path,
        "fileUrl": blob_url(path, commit_info(V2_TAG)["commit"]),
        "startedAt": d.get("startedAt"),
        "finishedAt": d.get("finishedAt"),
        "official": d.get("officialRound"),
        "complete": d.get("complete"),
        "commit": d["git"]["commit"],
        "dirty": d["git"]["dirty"],
        "integrityOk": d["integrity"]["ok"],
        "counts": d["counts"],
        "results": {
            r["id"]: {
                "status": r["status"],
                "reason": r.get("reason"),
                "checks": [{"check": c["check"], "ok": c["ok"], "value": c.get("value")} for c in r.get("checks", [])],
                "evidence": local_evidence(r.get("evidence")),
            }
            for r in d["results"]
        },
    }


def regression_from_evidence(label):
    """tests/evidence/<suite>/<label>/result.json 전부를 합산한다(기존 회귀 검사 60건)."""
    names = [n for n in git("ls-tree", "-r", "--name-only", V2_TAG, "tests/evidence").splitlines() if n.endswith(f"/{label}/result.json")]
    total = passed = 0
    fails, ran = [], []
    for n in names:
        d = jshow(V2_TAG, n)
        ran.append(d.get("ranAt"))
        for r in d["results"]:
            total += 1
            if r["status"] == "PASS":
                passed += 1
            else:
                fails.append({"suite": n.split("/")[2], "id": r["id"], "name": r.get("name")})
    return {"label": label, "suites": len(names), "total": total, "pass": passed, "fail": total - passed, "fails": fails, "ranAt": max(x for x in ran if x)}


def main():
    obs = json.loads((ROOT / "tools" / "observations.json").read_text(encoding="utf-8"))
    v2 = commit_info(V2_TAG)["commit"]

    tags = {}
    for t in TAGS:
        info = commit_info(t)
        tags[t] = info
    versions = {
        "V0": {**tags["t05-v0"], "tag": "t05-v0", "role": "AI A 시작 버전 (최초 요청·고정 검사·실험 계획 포함)"},
        "V1": {**tags["t05-a-handoff"], "tag": "t05-a-handoff", "role": "AI A 종료·인계 버전 = AI B 시작 버전"},
        "V2": {**tags["t05-b-final"], "tag": "t05-b-final", "role": "AI B 종료 버전 = 공식 최종 버전"},
    }

    fixed_raw = show(V2_TAG, "t05/FIXED_TESTS.json", binary=True)
    fixed = json.loads(fixed_raw)
    sha_list = show(V2_TAG, "t05/FIXED_TESTS.sha256")
    v0_fixed = show("t05-v0", "t05/FIXED_TESTS.json", binary=True)
    tests = [
        {k: t.get(k) for k in ["id", "title", "purpose", "ratio", "fixture", "layers", "preconditions", "steps", "expected"]}
        for t in fixed["tests"]
    ]

    runs = {
        "baseline": run_summary(V2_TAG, "t05/results/baseline.json"),
        "a-dev1": run_summary(V2_TAG, "t05/results/runs/a-dev1.json"),
        "a-01": run_summary(V2_TAG, "t05/results/runs/a-01.json"),
        "a-02": run_summary(V2_TAG, "t05/results/runs/a-02.json"),
        "b-check": run_summary(V2_TAG, "t05/results/runs/b-check.json"),
        "b-01": run_summary(V2_TAG, "t05/results/runs/b-01.json"),
    }
    same_a = all(runs["a-01"]["results"][t["id"]]["status"] == runs["a-02"]["results"][t["id"]]["status"] for t in tests)

    a_res = jshow(V2_TAG, "t05/results/ai-a-results.json")
    b_res = jshow(V2_TAG, "t05/results/ai-b-results.json")
    reg_base = jshow(V2_TAG, "t05/results/regression-baseline.json")

    handoff_v1 = show("t05-a-handoff", "t05/HANDOFF.md", binary=True)
    handoff_v2 = show(V2_TAG, "t05/HANDOFF.md", binary=True)
    handoff_old = show(V2_TAG, "t05/handoff-history/HANDOFF.t05-a-final.md", binary=True)
    hv1 = handoff_v1.decode("utf-8")
    hold = handoff_old.decode("utf-8")
    req = show(V2_TAG, "t05/INITIAL_REQUEST.md", binary=True)

    def headings(text):
        return [l[3:].strip() for l in text.splitlines() if l.startswith("## ")]

    # app/ 와 V2 앱 파일 대조
    names = git("ls-tree", "-r", "--name-only", V2_TAG, "--", *APP_PATHS).splitlines()
    mismatch = [n for n in names if not (ROOT / "app" / n).exists() or (ROOT / "app" / n).read_bytes() != show(V2_TAG, n, binary=True)]
    extra = [str(p.relative_to(ROOT / "app")).replace("\\", "/") for p in (ROOT / "app").rglob("*") if p.is_file()]
    extra = [e for e in extra if e not in names]

    integrity_files = ["t05/FIXED_TESTS.json", "t05/FIXED_TESTS.sha256", "t05/INITIAL_REQUEST.md", "t05/EXPERIMENT_PLAN.md", "t05/requirements.txt"]
    changed = git("diff", "--name-only", "t05-v0", V2_TAG, "--", *integrity_files, "t05/tests", "t05/fixtures").splitlines()

    data = {
        "generatedFrom": {"repo": GITHUB, "v2": v2, "note": "build_data.py가 Git 태그와 observations.json에서 생성. 손으로 고치지 않는다."},
        **{k: obs[k] for k in ["project", "limits", "ai", "sessionEvents", "platformRecords", "reproductions", "findings", "caveats", "decision"]},
        "versions": versions,
        "tags": [{"tag": t, **tags[t]} for t in TAGS],
        "fixedTests": {
            "version": fixed["version"],
            "count": fixed["testCount"],
            "sha256": sha(fixed_raw),
            "sameAsV0": sha(fixed_raw) == sha(v0_fixed),
            "shaList": sha_list,
            "safeZones": fixed.get("safeZones"),
            "fileUrl": blob_url("t05/FIXED_TESTS.json", v2),
            "changedSinceV0": changed,
            "tests": tests,
        },
        "runs": runs,
        "aRunsSameResult": same_a,
        "summaries": {"A": a_res["summary"], "B": b_res["summary"]},
        "regression": {
            "baseline": {k: reg_base.get(k) for k in ["total", "pass", "fail"]} if "total" in reg_base else None,
            "A": regression_from_evidence("t05-a"),
            "B": regression_from_evidence("t05-b"),
            "newFailuresB": (b_res.get("regression") or [{}])[-1].get("newFailures"),
        },
        "handoff": {
            **obs["handoff"],
            "text": hv1,
            "chars": len(hv1),
            "sha256": sha(handoff_v1),
            "sameInV2": handoff_v1 == handoff_v2,
            "headings": headings(hv1),
            "fileUrl": blob_url("t05/HANDOFF.md", versions["V1"]["commit"]),
            "previous": {
                "chars": len(hold),
                "sha256": sha(handoff_old),
                "headings": headings(hold),
                "fileUrl": blob_url("t05/handoff-history/HANDOFF.t05-a-final.md", v2),
            },
        },
        "initialRequest": {"chars": len(req.decode("utf-8")), "sha256": sha(req), "fileUrl": blob_url("t05/INITIAL_REQUEST.md", v2)},
        "app": {"source": V2_TAG, "commit": v2, "files": len(names), "mismatch": mismatch, "extra": extra, "identical": not mismatch and not extra},
        "links": {
            "experimentPlan": blob_url("t05/EXPERIMENT_PLAN.md", v2),
            "preValidation": blob_url("t05/PRE_VALIDATION.md", v2),
            "readme": blob_url("t05/README.md", v2),
            "versionsJson": blob_url("t05/versions.json", v2),
            "timeline": blob_url("t05/logs/timeline.json", v2),
            "aResults": blob_url("t05/results/ai-a-results.json", v2),
            "bResults": blob_url("t05/results/ai-b-results.json", v2),
            "compareA": f"{GITHUB}/compare/{versions['V0']['commit']}...{versions['V1']['commit']}",
            "compareB": f"{GITHUB}/compare/{versions['V1']['commit']}...{v2}",
        },
    }
    out = ROOT / "data" / "report-data.js"
    body = json.dumps(data, ensure_ascii=False, indent=1)
    out.write_bytes(("// 자동 생성 파일: python tools/build_data.py\nwindow.REPORT_DATA = " + body + ";\n").encode("utf-8"))
    print(f"wrote {out.relative_to(ROOT)} ({len(body):,} chars); app identical={data['app']['identical']} files={len(names)}; fixed sameAsV0={data['fixedTests']['sameAsV0']}; changed={changed}; aRunsSame={same_a}")


if __name__ == "__main__":
    main()
