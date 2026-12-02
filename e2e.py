import sys, json, re
from playwright.sync_api import sync_playwright
BASE = "file:///home/claude/site/"
errors = []
def run(p):
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
    ctx = b.new_context(viewport={"width": 1280, "height": 900}, accept_downloads=True)
    pg = ctx.new_page()
    pg.on("console", lambda m: errors.append(("console", m.type, m.text)) if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: errors.append(("pageerror", str(e))))
    for name, nsec in (("cold.html", 11), ("gentrification.html", 11)):
        pg.goto(BASE + name); pg.wait_for_selector(".sec")
        assert pg.locator("main .sec:not(.finish)").count() == nsec, name
        assert pg.locator("#toc-list li").count() == nsec
        print(name, "sections ok, items:", pg.locator(".item").count())
        # media load
        if name == "cold.html":
            d = pg.evaluate("new Promise(r=>{const a=document.querySelector('audio'); if(a.readyState>0) r(a.duration); else a.addEventListener('loadedmetadata',()=>r(a.duration)); a.addEventListener('error',()=>r(-1)); setTimeout(()=>r(-2),5000)})")
            print(" audio duration", d); assert 370 < d < 380
        else:
            d = pg.evaluate("new Promise(r=>{const a=document.querySelector('video'); if(a.readyState>0) r(a.duration); else a.addEventListener('loadedmetadata',()=>r(a.duration)); a.addEventListener('error',()=>r(-1)); setTimeout(()=>r(-2),5000)})")
            print(" video duration", d); assert 449 < d < 452
    # ---- interaction test on cold
    pg.goto(BASE + "cold.html"); pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_selector(".sec")
    pg.fill("#student-name", "Test Student")
    # mcq m1 correct = option index 1
    it = pg.locator("#it-m1")
    it.locator("label.opt").nth(1).click()
    it.get_by_text("Check my answers").click()
    assert it.locator(".opt.right").count() == 1 and "Correct" in it.locator(".explain").inner_text()
    # wrong answer
    it.locator("label.opt").nth(0).click()
    assert it.locator(".explain").count() == 0  # cleared on change
    it.get_by_text("Check my answers").click()
    assert it.locator(".opt.wrong").count() == 1 and "Not quite" in it.locator(".explain").inner_text()
    # multi mcq k2 correct [0,1,2]
    it = pg.locator("#it-k2")
    for i in (0, 1, 2): it.locator("label.opt").nth(i).click()
    it.get_by_text("Check my answers").click(); assert it.locator(".result").inner_text() == "1 / 1"
    # gap v4
    it = pg.locator("#it-v4"); ans = ["first and foremost", "tolerant of", "Used To", "yes and no", "subjectively", "shiver"]
    inputs = it.locator("input[type=text]"); assert inputs.count() == 6
    for i, a in enumerate(ans): inputs.nth(i).fill(a)
    # inline layout: input should share a line with text -> same parent paragraph
    assert pg.evaluate("document.querySelector('#it-v4 input').parentElement.tagName") == "P"
    it.get_by_text("Check my answers").click(); assert it.locator(".result").inner_text() == "6 / 6", it.locator(".result").inner_text()
    inputs.nth(5).fill("shiverr"); it.get_by_text("Check my answers").click()
    assert it.locator(".result").inner_text() == "5 / 6" and "→ shiver" in it.locator(".fixans").last.inner_text()
    # match v1 : choose correct def by text
    it = pg.locator("#it-v1"); rows = it.locator(".row")
    pairs = pg.evaluate("window.COURSE.sections[3].items[0].pairs")
    for i, pr in enumerate(pairs): rows.nth(i).locator("select").select_option(label=pr["d"])
    it.get_by_text("Check my answers").click(); assert it.locator(".result").inner_text() == "10 / 10"
    # tfng t1
    it = pg.locator("#it-t1"); sts = pg.evaluate("window.COURSE.sections[6].items[0].statements")
    for i, s in enumerate(sts):
        it.locator(".tf").nth(i).locator("label", has_text={"T": "True", "F": "False", "NG": "Not given"}[s["a"]]).first.click()
    it.get_by_text("Check my answers").click(); assert it.locator(".result").inner_text() == "9 / 9", it.locator(".result").inner_text()
    assert it.locator(".tf.right").count() == 9
    # open with counters: f1 summary
    it = pg.locator("#it-f1"); model = re.sub("<[^>]+>", "", pg.evaluate("window.COURSE.sections[10].items[0].model"))
    it.locator("textarea").fill(model)
    t = it.locator(".counter").all_inner_texts(); print(" f1 counters:", [x.replace("\n", " | ") for x in t][:4])
    assert it.locator(".chip.used").count() >= 4
    # reveal blocked when empty
    it2 = pg.locator("#it-d1"); it2.get_by_text("Show / hide a model answer").click(); assert it2.locator(".model").is_hidden()
    it2.locator("textarea").fill("as far as I'm concerned perhaps it is geography ok yes sure why not " * 3)
    it2.get_by_text("Show / hide a model answer").click(); assert it2.locator(".model").is_visible()
    # table g1
    it3 = pg.locator("#it-g1"); ta = it3.locator("textarea")
    for i in range(ta.count()): ta.nth(i).fill("some words here")
    it3.get_by_text("Show / hide model answers").click(); assert it3.locator(".model:visible").count() == 5
    # progress, persistence
    pct = pg.locator("#pct").inner_text(); print(" progress:", pct); assert pct != "0%"
    pg.reload(); pg.wait_for_selector(".sec")
    assert pg.locator("#student-name").input_value() == "Test Student"
    assert pg.locator("#it-m1 .opt.wrong").count() == 1  # checked state restored
    assert pg.locator("#it-v4 .result").inner_text() == "5 / 6"
    assert pg.locator("#it-f1 textarea").input_value().startswith("This episode")
    assert pg.locator("#pct").inner_text() == pct
    # download
    with pg.expect_download() as dl:
        pg.locator("#dl-btn").click()
    path = dl.value.path(); txt = open(path, encoding="utf-8").read()
    assert "Name: Test Student" in txt and "Summarise the episode" in txt and "[5/6]" in txt, txt[:600]
    print(" download ok, bytes:", len(txt)); print(txt[:420])
    # glossary
    pg.locator("#open-gloss").click(); pg.fill("#gl-q", "shiver")
    assert pg.locator("#gl-list dt").count() == 1 and "shiver" in pg.locator("#gl-list dt").first.inner_text()
    pg.fill("#gl-q", "faire face"); assert pg.locator("#gl-list dt").count() == 1
    pg.fill("#gl-q", "zzzz"); assert "No term found" in pg.locator("#gl-list").inner_text()
    pg.fill("#gl-q", ""); pg.locator("#gl-fr").uncheck(); assert pg.locator("#gl-list dd.fr").first.is_hidden()
    pg.keyboard.press("Escape"); assert pg.locator("#gloss[open]").count() == 0
    # reset
    pg.locator("#reset-btn").click(); pg.locator("#reset-yes").click(); pg.wait_for_selector(".sec")
    assert pg.locator("#pct").inner_text() == "0%" and pg.locator("#student-name").input_value() == ""
    # index page progress card
    pg.goto(BASE + "index.html"); assert pg.locator(".course-card").count() == 2
    # ---- mobile
    m = b.new_context(viewport={"width": 390, "height": 800}, is_mobile=True, has_touch=True).new_page()
    m.on("pageerror", lambda e: errors.append(("pageerror-mobile", str(e))))
    m.goto(BASE + "gentrification.html"); m.wait_for_selector(".sec")
    assert m.locator("#menu-btn").is_visible()
    sw = m.evaluate("document.documentElement.scrollWidth"); print(" mobile scrollWidth", sw); assert sw <= 392, sw
    m.locator("#menu-btn").click(); m.wait_for_timeout(300)
    m.locator("#toc a", has_text="Extract 3").click(); m.wait_for_timeout(500)
    assert not m.evaluate("document.body.classList.contains('nav-open')")
    # segment buttons: click extract 2 -> currentTime ~65
    m.locator("#e2 button", has_text="Play extract 2").click(); m.wait_for_timeout(2500)
    ct = m.evaluate("document.querySelectorAll('video')[1].currentTime"); print(" video seek ->", ct); assert 64 < ct < 72
    assert m.evaluate("document.querySelectorAll('video').length") == 5
    m.locator("#e3").scroll_into_view_if_needed(); m.locator("#e3 .gaptext").first.scroll_into_view_if_needed(); m.wait_for_timeout(300)
    m.screenshot(path="/home/claude/work/mobile_gent.png", full_page=False)
    m.locator("#d2").scroll_into_view_if_needed() if m.locator("#d2").count() else None
    m.locator("#it-d2").scroll_into_view_if_needed(); m.wait_for_timeout(300); m.screenshot(path="/home/claude/work/mobile_tfng.png")
    pg.goto(BASE + "gentrification.html"); pg.wait_for_selector(".sec"); pg.locator("video").first.scroll_into_view_if_needed()
    pg.screenshot(path="/home/claude/work/desk_gent_video.png")
    pg.goto(BASE + "cold.html"); pg.wait_for_selector(".sec")
    pg.locator("#it-t1").scroll_into_view_if_needed(); pg.screenshot(path="/home/claude/work/desk_cold_tfng.png")
    pg.locator("#it-v4").scroll_into_view_if_needed(); pg.locator("#it-v4 input").nth(0).fill("first and foremost"); pg.locator("#it-v4").get_by_text("Check my answers").click(); pg.screenshot(path="/home/claude/work/desk_cold_gap.png")
    b.close()
with sync_playwright() as p: run(p)
print("ERRORS:", errors)
