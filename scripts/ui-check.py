import re, time, datetime
from playwright.sync_api import sync_playwright
B="http://localhost:3000"
ok=True
def check(n,c,extra=""):
    global ok
    print(("PASS " if c else "FAIL ")+n+(("  -> "+str(extra)) if extra else "")); ok = ok and bool(c)
fut=lambda n:(datetime.date.today()+datetime.timedelta(days=n)).isoformat()
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={"width":1280,"height":900}); pg=ctx.new_page()
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
    # 1 logged-out protected page -> login with callbackUrl
    pg.goto(B+"/reservation"); check("logged-out /reservation -> login with callbackUrl", "/login?callbackUrl=%2Freservation" in pg.url, pg.url)
    # 2 empty submit
    pg.click("button:has-text('Log in')"); pg.wait_for_timeout(800)
    check("empty login shows field messages", pg.locator("text=Please enter your email address.").count()==1 and pg.locator("text=Please enter your password.").count()==1)
    # 3 wrong password
    pg.fill("#email","user@test.com"); pg.fill("#password","wrong"); pg.click("button:has-text('Log in')"); pg.wait_for_timeout(1500)
    check("wrong password shows clear message", pg.locator("text=Invalid email or password.").count()==1)
    check("email kept after error", pg.input_value("#email")=="user@test.com")
    # 4 correct -> returns to /reservation
    pg.fill("#password","User@123"); pg.click("button:has-text('Log in')"); pg.wait_for_url("**/reservation", timeout=8000)
    check("after login returned to /reservation (callbackUrl)", pg.url.endswith("/reservation"))
    pg.screenshot(path="/tmp/shots/new_reservation.png", full_page=True)
    # 5 reservation form: client validation
    pg.click("button:has-text('Reserve my table')"); pg.wait_for_timeout(300)
    check("client-side validation messages (A3 text)", pg.locator("text=Please enter your full name (at least 2 characters).").count()==1 and pg.locator("text=Please choose a date.").count()==1)
    d=fut(60+int(time.time())%100)
    pg.fill("#name","UI Tester"); pg.fill("#phone","0300 1234567"); pg.fill("#email","ui@example.com"); pg.fill("#date",d); pg.select_option("#time","8:00 PM"); pg.fill("#guests","10")
    pg.click("button:has-text('Reserve my table')"); pg.wait_for_selector("text=SNM-", timeout=8000)
    ref=re.search(r"SNM-[A-Z0-9]{6}", pg.content()).group(0); check("booking saved, server reference shown", True, ref)
    pg.screenshot(path="/tmp/shots/new_confirmation.png", full_page=True)
    pg.click("text=Make another booking") if pg.locator("text=Make another booking").count() else None
    # 6 same slot again -> server error
    pg.goto(B+"/reservation")
    pg.fill("#name","UI Tester 2"); pg.fill("#phone","03001234567"); pg.fill("#email","ui2@example.com"); pg.fill("#date",d); pg.select_option("#time","8:00 PM"); pg.fill("#guests","10")
    pg.click("button:has-text('Reserve my table')"); pg.wait_for_selector("text=No table is free", timeout=8000)
    check("double booking via the form shows a clear error", True)
    # 7 favourites heart
    pg.goto(B+"/menu"); pg.wait_for_timeout(500)
    hearts=pg.locator("button[aria-label$='to favourites'],button[aria-label$='from favourites']"); n=hearts.count(); check("heart buttons present", n>0, n)
    before=hearts.first.get_attribute("aria-pressed"); name=hearts.first.get_attribute("aria-label")
    hearts.first.click(); pg.wait_for_timeout(1500)
    pg.reload(); pg.wait_for_timeout(500)
    after=pg.locator("button[aria-label$='to favourites'],button[aria-label$='from favourites']").first.get_attribute("aria-pressed")
    check("heart state flipped and survives a reload (stored in DB)", before!=after, f"{before}->{after}")
    pg.goto(B+"/favourites"); pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/shots/new_favourites.png", full_page=True)
    # 8 dashboard
    pg.goto(B+"/dashboard"); check("dashboard lists reservation", pg.locator(f"text={ref}").count()>=1)
    pg.click(f"article:has-text('{ref}') a:has-text('Edit')"); pg.wait_for_load_state()
    pg.select_option("#time","9:00 PM"); pg.click("button:has-text('Save changes')"); pg.wait_for_selector("text=has been updated", timeout=8000)
    check("reschedule works", True)
    pg.goto(B+"/dashboard"); pg.click(f"article:has-text('{ref}') button:has-text('Cancel')"); pg.click(f"article:has-text('{ref}') button:has-text('Yes, cancel it')"); pg.wait_for_timeout(2000)
    pg.goto(B+"/dashboard"); check("cancel works (shows cancelled)", pg.locator(f"article:has-text('{ref}'):has-text('cancelled')").count()==1)
    # 9 USER on /admin
    r=pg.goto(B+"/admin"); check("USER opening /admin gets 403 page", r.status==403 and pg.locator("text=This room is not open to you").count()==1, r.status)
    # 10 logout
    pg.goto(B+"/"); pg.locator("header button:has-text('Log out')").first.click(); pg.wait_for_timeout(1500)
    check("logout -> home and Log in link visible", pg.url.rstrip("/")==B and pg.locator("header a:has-text('Log in')").count()>=1, pg.url)
    r=pg.goto(B+"/dashboard"); check("after logout /dashboard redirects to login", "/login" in pg.url)
    # 11 register page errors
    pg.goto(B+"/register"); pg.click("button:has-text('Create account')"); pg.wait_for_timeout(800)
    check("empty register shows messages", pg.locator("text=Please enter your name.").count()==1)
    pg.fill("#name","New Person"); pg.fill("#email","user@test.com"); pg.fill("#password","weakpass"); pg.fill("#confirmPassword","different"); pg.click("button:has-text('Create account')"); pg.wait_for_timeout(1000)
    check("weak password + mismatch errors", pg.locator("text=Use at least one uppercase").count()==1 and pg.locator("text=Passwords do not match.").count()==1)
    em=f"ui{int(time.time())}@test.com"
    pg.fill("#email","user@test.com"); pg.fill("#password","Strong@123"); pg.fill("#confirmPassword","Strong@123"); pg.click("button:has-text('Create account')"); pg.wait_for_timeout(1500)
    check("duplicate email error", pg.locator("text=An account with this email already exists.").count()>=1)
    pg.fill("#email",em); pg.fill("#password","Strong@123"); pg.fill("#confirmPassword","Strong@123"); pg.click("button:has-text('Create account')"); pg.wait_for_url("**/dashboard", timeout=10000)
    check("register logs in and lands on /dashboard", True)
    # 12 admin
    ctx2=b.new_context(viewport={"width":1280,"height":900}); a=ctx2.new_page()
    a.goto(B+"/login"); a.fill("#email","admin@test.com"); a.fill("#password","Admin@123"); a.click("button:has-text('Log in')"); a.wait_for_url("**/admin", timeout=8000)
    check("admin lands on /admin", True); a.screenshot(path="/tmp/shots/new_admin.png", full_page=True)
    a.goto(B+"/admin/menu/new"); a.fill("#name","UI Test Dish"); a.fill("#japaneseName","試験"); a.fill("#price","999"); a.fill("#description","Created through the admin form in a test.")
    a.fill("#image","https://evil.example/x.png"); a.fill("#ingredients","rice, fish"); a.click("button:has-text('Add dish')"); a.wait_for_timeout(1200)
    check("admin form rejects image from a disallowed host", a.locator("text=allowed image host").count()==1)
    a.fill("#image","https://images.pexels.com/photos/29989995/pexels-photo-29989995.jpeg"); a.click("button:has-text('Add dish')"); a.wait_for_url("**/admin/menu", timeout=8000)
    check("admin created a dish via Server Action", a.locator("text=UI Test Dish").count()==1)
    row=a.locator("tr:has-text('UI Test Dish')"); row.locator("button:has-text('Delete')").click(); row.locator("button:has-text('Yes, delete')").click(); a.wait_for_timeout(1500)
    check("admin deleted it", a.locator("text=UI Test Dish").count()==0)
    a.goto(B+"/admin/reservations"); check("admin reservations page lists bookings", a.locator("article").count()>0)
    a.goto(B+"/admin/tables"); check("admin tables page", a.locator("input[value='T10']").count()>0)
    a.goto(B+"/admin/users"); check("admin users page, no hashes", a.locator("text=$2b$").count()==0 and a.locator("text=staff@test.com").count()==1)
    check("no browser JS errors", not errs, errs[:2])
    b.close()
print("ALL OK" if ok else "SOME FAILED")
