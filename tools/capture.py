"""로컬 서버의 보고서를 실제 Edge로 열어 섹션별 화면을 캡처하고 콘솔 오류를 모은다.

사용법: python tools/capture.py http://127.0.0.1:4180 docs/screenshots
(Playwright가 설치된 Python 필요. 저장소에는 결과 이미지만 남긴다.)
"""
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:4180"
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "docs/screenshots")
SECTIONS = ["overview", "method", "timeline", "comparison", "tests", "demo", "handoff", "findings", "decision", "evidence"]
VIEWS = {"desktop": {"width": 1440, "height": 900}, "mobile": {"width": 390, "height": 844}}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    report = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        for name, vp in VIEWS.items():
            ctx = browser.new_context(viewport=vp, device_scale_factor=1, is_mobile=name == "mobile", has_touch=name == "mobile")
            page = ctx.new_page()
            errors, failed = [], []
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("requestfailed", lambda r: failed.append(r.url))
            page.on("response", lambda r: failed.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            page.goto(BASE + "/", wait_until="load")
            page.wait_for_timeout(1500)
            page.evaluate("document.fonts.ready")
            overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            fonts = page.evaluate("Array.from(document.fonts).filter(f => f.status === 'loaded').map(f => f.family)")
            for sec in SECTIONS:
                page.evaluate(f"document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, document.getElementById('{sec}').getBoundingClientRect().top + window.scrollY - 60)")
                page.wait_for_timeout(250)
                page.screenshot(path=str(OUT / f"{name}-{sec}.png"))
            if name == "desktop":
                page.click("#tests .m-item[data-id='T07'] .m-row")
                page.evaluate("window.scrollTo(0, document.querySelector(\"#tests .m-item[data-id='T07']\").getBoundingClientRect().top + window.scrollY - 70)")
                page.wait_for_timeout(300)
                page.screenshot(path=str(OUT / "desktop-tests-T07-open.png"))
                page.goto(BASE + "/app/index.html", wait_until="load")
                page.wait_for_timeout(1500)
                page.screenshot(path=str(OUT / "desktop-app.png"))
            report[name] = {"consoleErrors": errors, "failedRequests": failed, "horizontalOverflowPx": overflow, "loadedFonts": sorted(set(fonts))}
            ctx.close()
        browser.close()
    print(json.dumps(report, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
