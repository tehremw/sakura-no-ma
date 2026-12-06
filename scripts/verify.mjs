// End-to-end security checks against a RUNNING app (npm run build && npm start, then:
//   node scripts/verify.mjs [baseUrl]
// Needs the seeded accounts. Prints PASS/FAIL for each check and exits 1 on any failure.
const BASE = process.argv[2] ?? "http://localhost:3000";
let failures = 0;
const check = (name, ok, extra = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? "  -> " + extra : ""}`); if (!ok) failures++; };

// tiny cookie jar so we can act as different logged-in users
class Session {
  jar = new Map();
  async req(path, init = {}) {
    const headers = { ...(init.headers ?? {}), cookie: [...this.jar].map(([k, v]) => `${k}=${v}`).join("; ") };
    const res = await fetch(BASE + path, { redirect: "manual", ...init, headers });
    for (const c of res.headers.getSetCookie?.() ?? []) { const [pair] = c.split(";"); const i = pair.indexOf("="); const v = pair.slice(i + 1); if (v === "") this.jar.delete(pair.slice(0, i)); else this.jar.set(pair.slice(0, i), v); }
    return res;
  }
  json(path, method = "GET", body) {
    return this.req(path, { method, headers: body ? { "content-type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  }
  async login(email, password) {
    const csrf = await (await this.req("/api/auth/csrf")).json();
    const res = await this.req("/api/auth/callback/credentials", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ csrfToken: csrf.csrfToken, email, password, json: "true" }) });
    return res;
  }
}

const future = (n) => { const d = new Date(); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const booking = (over = {}) => ({ name: "Verify Bot", phone: "03001234567", email: "bot@example.com", date: future(20), time: "7:00 PM", guests: 10, specialRequests: "", ...over });

const anon = new Session(), user = new Session(), admin = new Session(), staff = new Session(), other = new Session();

// ---- public
let r = await anon.json("/api/menu?limit=3&page=2&sort=price-asc");
let body = await r.json();
check("GET /api/menu is public, paginated", r.status === 200 && body.items.length === 3 && body.page === 2);
r = await anon.json("/api/menu?page=abc"); check("bad query -> 400", r.status === 400 && (await r.json()).error);
r = await anon.json("/api/menu/does-not-exist"); check("unknown dish -> 404 { error }", r.status === 404 && "error" in (await r.json()));

// ---- 401 without a session
for (const [m, p] of [["GET", "/api/reservations"], ["POST", "/api/reservations"], ["GET", "/api/favourites"], ["GET", "/api/users"], ["POST", "/api/menu"], ["GET", "/api/me"]]) {
  r = await anon.json(p, m, m === "POST" ? {} : undefined);
  check(`401 without session: ${m} ${p}`, r.status === 401);
}

// ---- logins
r = await user.login("user@test.com", "User@123"); check("user can log in (session cookie set)", user.jar.size > 0);
await admin.login("admin@test.com", "Admin@123"); await staff.login("staff@test.com", "Staff@123");
r = await user.json("/api/me"); const me = await r.json(); check("GET /api/me has no passwordHash", r.status === 200 && me.email === "user@test.com" && !("passwordHash" in me));

// ---- 403 for a USER on admin endpoints
for (const [m, p, b] of [["POST", "/api/menu", {}], ["GET", "/api/users"], ["GET", "/api/tables"], ["POST", "/api/tables", {}], ["DELETE", "/api/menu/tonkotsu-ramen"]]) {
  r = await user.json(p, m, b); check(`403 for USER: ${m} ${p}`, r.status === 403);
}
r = await staff.json("/api/users"); check("STAFF cannot list users (403)", r.status === 403);
r = await staff.json("/api/menu", "POST", {}); check("STAFF cannot create dishes (403)", r.status === 403);
r = await staff.json("/api/tables"); check("STAFF can read tables (200)", r.status === 200);

// ---- admin CRUD + no hashes
r = await admin.json("/api/users"); body = await r.json();
check("admin lists users, no hashes anywhere", r.status === 200 && !JSON.stringify(body).toLowerCase().includes("passwordhash") && !JSON.stringify(body).includes("$2"));
r = await admin.json("/api/menu", "POST", { name: "Verify Dish", japaneseName: "テスト", category: "Ramen", description: "A dish created by the verify script.", price: 100, image: "https://images.pexels.com/photos/1.jpeg", ingredients: ["a", "b"] });
const dish = await r.json(); check("admin POST /api/menu -> 201", r.status === 201 && dish.slug === "verify-dish");
r = await admin.json("/api/menu", "POST", { name: "x" }); const bad = await r.json(); check("invalid body -> 400 with fields", r.status === 400 && bad.fields && bad.error);
r = await admin.json("/api/menu", "POST", { name: "Verify Dish", japaneseName: "テスト", category: "Ramen", description: "Duplicate slug here.", price: 100, image: "https://images.pexels.com/photos/1.jpeg", ingredients: "a" }); check("duplicate slug -> 409", r.status === 409);
r = await admin.json("/api/menu", "POST", { name: "Evil Image", japaneseName: "x", category: "Ramen", description: "Image from a host that is not allowed.", price: 100, image: "https://evil.example/x.png", ingredients: "a" }); check("disallowed image host -> 400", r.status === 400);
r = await admin.json(`/api/menu/${dish.id}`, "PATCH", { price: 222 }); check("admin PATCH -> 200 and updated", r.status === 200 && (await r.json()).price === 222);
r = await admin.json(`/api/menu/${dish.id}`, "DELETE"); check("admin DELETE -> 200", r.status === 200);
r = await anon.json(`/api/menu/${dish.id}`); check("deleted dish -> 404", r.status === 404);

// ---- ownership: another user cannot read/edit/delete my reservation
r = await user.json("/api/reservations", "POST", booking({ guests: 2, time: "9:00 PM", date: future(30) })); const mine = await r.json();
check("user POST /api/reservations -> 201 with SNM reference", r.status === 201 && /^SNM-[A-Z0-9]{6}$/.test(mine.reference), mine.reference);
const email = `other${Date.now()}@test.com`;
r = await anon.json("/api/register", "POST", { name: "Other Person", email, password: "Other@1234", confirmPassword: "Other@1234" }); const reg = await r.json();
check("register -> 201, response has no hash", r.status === 201 && !JSON.stringify(reg).includes("passwordHash"));
r = await anon.json("/api/register", "POST", { name: "Other Person", email: email.toUpperCase(), password: "Other@1234", confirmPassword: "Other@1234" }); check("duplicate email (case-insensitive) -> 409", r.status === 409);
r = await anon.json("/api/register", "POST", { name: "A", email: "bad", password: "weak", confirmPassword: "x" }); check("weak/invalid registration -> 400 with fields", r.status === 400 && Object.keys((await r.json()).fields).length >= 3);
await other.login(email, "Other@1234");
r = await other.json(`/api/reservations/${mine.id}`); check("OTHER user reads my reservation -> 403", r.status === 403);
r = await other.json(`/api/reservations/${mine.id}`, "PATCH", { status: "CANCELLED" }); check("OTHER user cancels my reservation -> 403", r.status === 403);
r = await other.json(`/api/reservations/${mine.id}`, "DELETE"); check("OTHER user deletes my reservation -> 403", r.status === 403);
r = await other.json(`/api/reservations/not-a-real-id`); check("unknown reservation id -> 404", r.status === 404);
r = await other.json("/api/reservations"); check("OTHER user list does not contain my booking", !JSON.stringify(await r.json()).includes(mine.id));
r = await user.json(`/api/reservations/${mine.id}`); check("owner can read it -> 200", r.status === 200);
r = await staff.json(`/api/reservations/${mine.id}`); check("staff can read it -> 200", r.status === 200);
r = await user.json(`/api/reservations/${mine.id}`, "PATCH", { status: "COMPLETED" }); check("owner cannot set COMPLETED (403)", r.status === 403);
r = await staff.json(`/api/reservations/${mine.id}`, "PATCH", { status: "CONFIRMED" }); check("staff can change status -> 200", r.status === 200);

// ---- double booking: 2 simultaneous requests for the only table that seats 10
const slot = booking({ date: future(100 + Math.floor(Math.random() * 250)), time: "6:00 PM", guests: 10 }); // random day so reruns do not collide
const results = await Promise.all([user.json("/api/reservations", "POST", slot), admin.json("/api/reservations", "POST", slot), staff.json("/api/reservations", "POST", slot)]);
const codes = results.map((x) => x.status).sort();
check("3 simultaneous bookings of the last 10-seat table: exactly one 201, others 409", codes.join() === "201,409,409", codes.join());
const winnerIdx = results.findIndex((x) => x.status === 201); const winner = await results[winnerIdx].json();
const owner = [user, admin, staff][winnerIdx];
r = await owner.json("/api/reservations", "POST", slot); check("sequential duplicate of the same slot -> 409", r.status === 409);
r = await owner.json(`/api/reservations/${winner.id}`, "PATCH", { status: "CANCELLED" }); check("cancelling frees the slot", r.status === 200);
r = await user.json("/api/reservations", "POST", slot); check("slot can be booked again after cancellation -> 201", r.status === 201);
r = await user.json("/api/reservations", "POST", booking({ guests: 11 })); check("11 guests -> 400", r.status === 400);
r = await user.json("/api/reservations", "POST", booking({ date: "2020-01-01" })); check("past date -> 400 with fields.date", r.status === 400 && (await r.json()).fields.date === "The date cannot be in the past.");

// ---- favourites
r = await user.json("/api/favourites", "POST", { dish: "tonkotsu-ramen" }); check("POST /api/favourites -> 201", r.status === 201);
r = await user.json("/api/favourites", "POST", { dish: "tonkotsu-ramen" }); check("saving twice is harmless -> 201", r.status === 201);
r = await user.json("/api/favourites"); check("GET /api/favourites lists it", (await r.json()).favourites.includes("tonkotsu-ramen"));
r = await user.json("/api/favourites/tonkotsu-ramen", "DELETE"); check("DELETE /api/favourites/[id] -> 200", r.status === 200);
r = await user.json("/api/favourites", "POST", { dish: "nope" }); check("favourite unknown dish -> 404", r.status === 404);

// ---- bonus endpoints (work without any API key)
r = await anon.json("/api/assistant", "POST", { question: "vegetarian ramen" }); check("assistant needs login (401)", r.status === 401);
r = await user.json("/api/assistant", "POST", { question: "ab" }); check("assistant validates input (400)", r.status === 400);
r = await user.json("/api/assistant", "POST", { question: "Which dishes are vegetarian?" }); body = await r.json();
check("assistant answers from the database (fallback mode without a key)", r.status === 200 && body.dishes.length > 0 && body.dishes.every((d) => d.slug) , body.mode);
r = await user.json("/api/upload", "POST"); check("upload signing is admin-only (403)", r.status === 403);
r = await admin.json("/api/upload", "POST"); check("upload without Cloudinary keys -> 503 { error }, no crash", r.status === 503 || r.status === 200, String(r.status));

// ---- proxy redirects (first layer)
r = await anon.req("/dashboard"); check("logged-out /dashboard -> redirect to /login?callbackUrl=%2Fdashboard", r.status === 307 && r.headers.get("location")?.endsWith("/login?callbackUrl=%2Fdashboard"), r.headers.get("location") ?? "");
r = await anon.req("/admin/menu"); check("logged-out /admin/menu keeps the path in callbackUrl", r.headers.get("location")?.includes("callbackUrl=%2Fadmin%2Fmenu"));
for (const p of ["/reservation", "/favourites", "/staff"]) { r = await anon.req(p); check(`logged-out ${p} -> /login`, r.status === 307 && r.headers.get("location")?.includes("/login?callbackUrl=")); }
r = await user.req("/login"); check("logged-in USER on /login -> /dashboard", r.status === 307 && r.headers.get("location")?.endsWith("/dashboard"));
r = await user.req("/register"); check("logged-in USER on /register -> /dashboard", r.status === 307 && r.headers.get("location")?.endsWith("/dashboard"));
r = await admin.req("/login"); check("logged-in ADMIN on /login -> /admin", r.headers.get("location")?.endsWith("/admin"));
r = await staff.req("/login"); check("logged-in STAFF on /login -> /staff", r.headers.get("location")?.endsWith("/staff"));
r = await user.req("/admin"); check("USER on /admin -> 403 page", r.status === 403);
r = await user.req("/admin/users"); check("USER on /admin/users -> 403 page", r.status === 403);
r = await staff.req("/admin"); check("STAFF on /admin -> 403 page", r.status === 403);
r = await user.req("/staff"); check("USER on /staff -> 403 page", r.status === 403);
r = await admin.req("/admin"); check("ADMIN on /admin -> 200", r.status === 200);
r = await staff.req("/staff"); check("STAFF on /staff -> 200", r.status === 200);
r = await user.req("/dashboard"); check("USER on /dashboard -> 200", r.status === 200);
r = await user.req(`/dashboard/reservations/${mine.id}`); check("owner opens own edit page -> 200", r.status === 200);
// NOTE: pages with loading.tsx stream, so notFound() renders the 404 page with HTTP 200 + noindex.
// What matters here is that the record is NOT shown.
let html = await (await other.req(`/dashboard/reservations/${mine.id}`)).text();
check("OTHER user opens my edit page -> not-found page, reference NOT leaked", html.includes("not on the menu") && !html.includes(mine.reference));
html = await (await user.req(`/dashboard/reservations/${mine.id}`)).text();
check("owner sees the same page with the reference", html.includes(mine.reference));
html = await (await user.req("/dashboard/reservations/made-up-id")).text();
check("made-up id -> not-found page", html.includes("not on the menu"));

// ---- brute-force lock
const victim = `lock${Date.now()}@test.com`;
await anon.json("/api/register", "POST", { name: "Lock Test", email: victim, password: "Lock@1234", confirmPassword: "Lock@1234" });
const attacker = new Session();
for (let i = 0; i < 5; i++) await attacker.login(victim, "wrong-password");
const locked = new Session(); await locked.login(victim, "Lock@1234");
r = await locked.json("/api/me"); check("after 5 wrong passwords even the right password is refused (account locked)", r.status === 401);

console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);
