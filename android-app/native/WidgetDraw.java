package app.vercel.buddhist_era.twa;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.Typeface;
import java.util.Calendar;
import java.util.Locale;
import java.util.TimeZone;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * widget රූපය අඳියි (Canvas → Bitmap). දත්ත ආකෘතිය (reminders.js → widgetData()):
 * { start:"YYYY-MM-DD", rows:[[බුව, මාස, දින, අතික්.ව, මා, දි, අවසි.ව, මා, දි], …], st:["තත්ත්වය", …],
 *   poya:{"YYYY-MM-DD":"f"|"n"}, mon:[12], wd:[7 — ඉරිදා සිට], title:"{m} {y}", lbl:{atk, be, avs, y, m, d}, empty:"…" }
 */
final class WidgetDraw {
    private WidgetDraw() {}

    /** වර්ණ කට්ටලය */
    private static final class Pal {
        int bg, border, title, text, muted, accent, sun, today, divider, green, red, shadow;
        boolean dark;
    }

    private static Pal pal(String style) {
        Pal p = new Pal();
        if ("dark".equals(style)) {                      // අඳුරු — කළු පසුබිම, සුදු අකුරු
            p.bg = 0xFF000000; p.border = 0x33FFFFFF; p.title = 0xFFFFFFFF; p.text = 0xFFFFFFFF; p.muted = 0xFFA8A8A8;
            p.accent = 0xFFFFFFFF; p.sun = 0xFFFF8A80; p.today = 0xFFFFFFFF; p.divider = 0x33FFFFFF; p.green = 0xFF69DB9A; p.red = 0xFFFF8A80;
            p.dark = true;
        } else if ("clear".equals(style)) {              // විනිවිද — සුදු අකුරු (අඳුරු බිතුපතට)
            p.bg = 0; p.border = 0; p.title = 0xFFFFFFFF; p.text = 0xFFFFFFFF; p.muted = 0xFFE6E6E6;
            p.accent = 0xFFFFFFFF; p.sun = 0xFFFFB4A8; p.today = 0xFFFFFFFF; p.divider = 0x66FFFFFF; p.green = 0xFF8CF0B4; p.red = 0xFFFFB4A8;
            p.shadow = 0xCC000000; p.dark = true;
        } else if ("clearDark".equals(style)) {          // විනිවිද — අඳුරු අකුරු (ලා බිතුපතට)
            p.bg = 0; p.border = 0; p.title = 0xFF111111; p.text = 0xFF111111; p.muted = 0xFF3A3A3A;
            p.accent = 0xFF000000; p.sun = 0xFFB71C1C; p.today = 0xFF000000; p.divider = 0x55000000; p.green = 0xFF0B7A3E; p.red = 0xFFB71C1C;
            p.shadow = 0x99FFFFFF;
        } else {                                         // ආලෝක — ක්‍රීම් / රන්
            p.bg = 0xF7FFFDF6; p.border = 0x55C08A28; p.title = 0xFF6B4410; p.text = 0xFF2B1B08; p.muted = 0xFF8A7A66;
            p.accent = 0xFFA0561D; p.sun = 0xFFC62828; p.today = 0xFFC08A28; p.divider = 0x33A0561D; p.green = 0xFF1E9E57; p.red = 0xFFC62828;
        }
        return p;
    }

    private static Paint paint(Pal p, int color, float size, boolean bold, float s) {
        Paint t = new Paint(Paint.ANTI_ALIAS_FLAG | Paint.SUBPIXEL_TEXT_FLAG);
        t.setColor(color);
        t.setTextSize(size);
        t.setTextAlign(Paint.Align.CENTER);
        t.setTypeface(bold ? Typeface.DEFAULT_BOLD : Typeface.DEFAULT);
        if (p.shadow != 0) t.setShadowLayer(2.5f * s, 0, 0.8f * s, p.shadow);
        return t;
    }

    /** පෙළ දී ඇති පළලට ගැළපෙන තුරු අකුරු ප්‍රමාණය අඩු කරයි */
    private static void fit(Paint t, String str, float maxW, float minSize) {
        while (t.measureText(str) > maxW && t.getTextSize() > minSize) t.setTextSize(t.getTextSize() * 0.92f);
    }

    /** සිරස් මැද — y යනු පෙළ පේළියේ මැද */
    private static void text(Canvas cv, Paint t, String str, float cx, float cy) {
        Paint.FontMetrics fm = t.getFontMetrics();
        cv.drawText(str, cx, cy - (fm.ascent + fm.descent) / 2f, t);
    }

    private static String iso(int y, int m0, int d) { return String.format(Locale.US, "%04d-%02d-%02d", y, m0 + 1, d); }

    private static long dayNum(int y, int m0, int d) {
        Calendar u = Calendar.getInstance(TimeZone.getTimeZone("UTC"));
        u.clear();
        u.set(y, m0, d, 0, 0, 0);
        return u.getTimeInMillis() / 86400000L;
    }

    private static long dayNum(String iso) {
        try {
            String[] a = iso.split("-");
            return dayNum(Integer.parseInt(a[0]), Integer.parseInt(a[1]) - 1, Integer.parseInt(a[2]));
        } catch (Exception e) { return Long.MIN_VALUE; }
    }

    static Bitmap render(Context c, int kind, int wDp, int hDp, float s, JSONObject d, String style, int off, Calendar today) {
        int W = Math.max(1, Math.round(wDp * s)), H = Math.max(1, Math.round(hDp * s));
        Bitmap b = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(b);
        Pal p = pal(style);
        float r = 20 * s;
        if (p.bg != 0) {
            Paint bg = new Paint(Paint.ANTI_ALIAS_FLAG);
            bg.setColor(p.bg);
            RectF rf = new RectF(0.5f * s, 0.5f * s, W - 0.5f * s, H - 0.5f * s);
            cv.drawRoundRect(rf, r, r, bg);
            if (p.border != 0) {
                Paint bd = new Paint(Paint.ANTI_ALIAS_FLAG);
                bd.setStyle(Paint.Style.STROKE);
                bd.setStrokeWidth(1f * s);
                bd.setColor(p.border);
                cv.drawRoundRect(rf, r, r, bd);
            }
        }
        if (d == null) {
            Paint t = paint(p, p.title, 15 * s, true, s);
            fit(t, "බුද්ධ වර්ෂය · Buddhist Era", W - 16 * s, 8 * s);
            text(cv, t, "බුද්ධ වර්ෂය · Buddhist Era", W / 2f, H / 2f - 11 * s);
            Paint t2 = paint(p, p.muted, 12 * s, false, s);
            String m = "ඇප් එක විවෘත කරන්න · Open the app";
            fit(t2, m, W - 16 * s, 7 * s);
            text(cv, t2, m, W / 2f, H / 2f + 11 * s);
            return b;
        }
        if (kind == 0) {
            drawCal(cv, p, d, 0, 0, W, H, s, off, today);
        } else if (kind == 1) {
            drawEra(cv, p, d, 0, 0, W, H, s, today);
        } else {
            float eraH = Math.max(72 * s, Math.min(H * 0.30f, 118 * s));
            drawCal(cv, p, d, 0, 0, W, H - eraH, s, off, today);
            Paint dv = new Paint(Paint.ANTI_ALIAS_FLAG);
            dv.setColor(p.divider);
            dv.setStrokeWidth(1f * s);
            cv.drawLine(14 * s, H - eraH, W - 14 * s, H - eraH, dv);
            drawEra(cv, p, d, 0, H - eraH, W, eraH, s, today);
        }
        return b;
    }

    /* ------------------------------ මාසික දින දර්ශනය ------------------------------ */
    private static void drawCal(Canvas cv, Pal p, JSONObject d, float x, float y, float w, float h, float s, int off, Calendar today) {
        Calendar m = (Calendar) today.clone();
        m.set(Calendar.DAY_OF_MONTH, 1);
        m.add(Calendar.MONTH, off);
        int yy = m.get(Calendar.YEAR), mo = m.get(Calendar.MONTH);
        int first = m.get(Calendar.DAY_OF_WEEK) - 1;            // 0 = ඉරිදා
        int days = m.getActualMaximum(Calendar.DAY_OF_MONTH);
        int rows = (first + days + 6) / 7;
        boolean thisMonth = yy == today.get(Calendar.YEAR) && mo == today.get(Calendar.MONTH);
        int tDay = today.get(Calendar.DAY_OF_MONTH);

        JSONArray mon = d.optJSONArray("mon"), wd = d.optJSONArray("wd");
        JSONObject poya = d.optJSONObject("poya");
        String mName = mon != null && mon.length() == 12 ? mon.optString(mo) : String.valueOf(mo + 1);
        String title = d.optString("title", "{m} {y}").replace("{m}", mName).replace("{y}", String.valueOf(yy));

        // ශීර්ෂය: ‹  මාසය  ›   (layout/widget_be.xml හි w_nav — NAV_DP)
        float navH = WidgetCore.NAV_DP * s;
        Paint tp = paint(p, p.title, 15.5f * s, true, s);
        fit(tp, title, w - 96 * s, 8 * s);
        text(cv, tp, title, x + w / 2f, y + navH / 2f + 1 * s);
        Paint ap = paint(p, p.accent, 24 * s, true, s);
        text(cv, ap, "‹", x + 26 * s, y + navH / 2f);
        text(cv, ap, "›", x + w - 26 * s, y + navH / 2f);
        if (!thisMonth) {                                  // වත්මන් මාසය නොවේ නම් කුඩා තිතක් (මාතෘකාව ඔබූ විට අද දිනයට)
            Paint dot = new Paint(Paint.ANTI_ALIAS_FLAG);
            dot.setColor(p.today);
            cv.drawCircle(x + w / 2f, y + navH - 4 * s, 2 * s, dot);
        }

        float pad = 8 * s;
        float gx = x + pad, gw = w - 2 * pad;
        float gy = y + navH, gh = h - navH - 6 * s;
        float cw = gw / 7f;
        float wdH = Math.min(20 * s, gh * 0.14f);
        float ch = (gh - wdH) / rows;

        Paint wp = paint(p, p.muted, Math.min(11 * s, cw * 0.34f), true, s);
        for (int i = 0; i < 7; i++) {
            String n = wd != null && wd.length() == 7 ? wd.optString(i) : "SMTWTFS".substring(i, i + 1);
            wp.setColor(i == 0 ? p.sun : p.muted);
            Paint q = new Paint(wp);
            fit(q, n, cw - 2 * s, 5 * s);
            text(cv, q, n, gx + cw * i + cw / 2f, gy + wdH / 2f);
        }

        float num = Math.min(Math.min(ch * 0.5f, cw * 0.46f), 15 * s);
        float rr = Math.min(cw, ch) * 0.43f;
        Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        Paint ring = new Paint(Paint.ANTI_ALIAS_FLAG);
        ring.setStyle(Paint.Style.STROKE);
        for (int day = 1; day <= days; day++) {
            int cell = first + day - 1, col = cell % 7, row = cell / 7;
            float cx = gx + cw * col + cw / 2f, cy = gy + wdH + ch * row + ch / 2f;
            String k = poya != null ? poya.optString(iso(yy, mo, day), "") : "";
            boolean isToday = thisMonth && day == tDay;
            int tc = col == 0 ? p.sun : p.text;
            if ("f".equals(k)) {                       // පසළොස්වක — කහ
                fill.setColor(0xFFF7C948);
                cv.drawCircle(cx, cy, rr, fill);
                ring.setColor(0xFFE0A800); ring.setStrokeWidth(1.4f * s);
                cv.drawCircle(cx, cy, rr, ring);
                tc = 0xFF3A2A00;
            } else if ("n".equals(k)) {                // අමාවක — කළු
                fill.setColor(p.dark ? 0xFF000000 : 0xFF111111);
                cv.drawCircle(cx, cy, rr, fill);
                if (p.dark) { ring.setColor(0xFFBDBDBD); ring.setStrokeWidth(1.4f * s); cv.drawCircle(cx, cy, rr, ring); }
                tc = 0xFFFFFFFF;
            }
            if (isToday) {                             // අද — වළල්ල
                ring.setColor(p.today);
                ring.setStrokeWidth(2.2f * s);
                cv.drawCircle(cx, cy, k.isEmpty() ? rr : rr + 2.6f * s, ring);
            }
            Paint np = paint(p, tc, num, isToday || !k.isEmpty(), s);
            if (!k.isEmpty()) np.clearShadowLayer();
            text(cv, np, String.valueOf(day), cx, cy);
        }
    }

    /* ------------------------------ බුද්ධ වර්ෂය (අතික්කන්ත / අවසිට්ඨ) ------------------------------ */
    private static void drawEra(Canvas cv, Pal p, JSONObject d, float x, float y, float w, float h, float s, Calendar today) {
        JSONObject lbl = d.optJSONObject("lbl");
        if (lbl == null) lbl = new JSONObject();
        String lA = lbl.optString("atk", "Atikkanta"), lB = lbl.optString("be", "B.E."), lV = lbl.optString("avs", "Avasiṭṭha");
        String sy = lbl.optString("y", "Y"), sm = lbl.optString("m", "M"), sd = lbl.optString("d", "D");

        int ty = today.get(Calendar.YEAR), tm = today.get(Calendar.MONTH), td = today.get(Calendar.DAY_OF_MONTH);
        long idx = dayNum(ty, tm, td) - dayNum(d.optString("start", ""));
        JSONArray rows = d.optJSONArray("rows"), st = d.optJSONArray("st");
        JSONArray row = rows != null && idx >= 0 && idx < rows.length() ? rows.optJSONArray((int) idx) : null;
        String[] v = new String[9];
        for (int i = 0; i < 9; i++) v[i] = row != null && i < row.length() ? String.valueOf(row.optInt(i)) : "–";
        String status = st != null && idx >= 0 && idx < st.length() ? st.optString((int) idx, "") : "";
        JSONObject poya = d.optJSONObject("poya");
        boolean poyaToday = poya != null && poya.has(iso(ty, tm, td));

        float pad = 10 * s;
        float iw = w - 2 * pad;
        if (h < 96 * s) {
            // සංයුක්ත: තීරු තුනක් — ලේබලය සහ "ව · මා · දි"
            float[] cwf = { 0.32f, 0.36f, 0.32f };
            String[] lab = { lA, lB, lV };
            String[] val = { v[3] + " · " + v[4] + " · " + v[5], v[0] + " · " + v[1] + " · " + v[2], v[6] + " · " + v[7] + " · " + v[8] };
            float lx = x + pad;
            float lh = Math.min(11 * s, h * 0.2f), vh = Math.min(17 * s, h * 0.32f);
            float cyL = y + h * 0.33f, cyV = y + h * 0.66f;
            for (int i = 0; i < 3; i++) {
                float colW = iw * cwf[i], cx = lx + colW / 2f;
                Paint lp = paint(p, i == 1 ? p.accent : p.muted, lh, true, s);
                fit(lp, lab[i], colW - 4 * s, 6 * s);
                text(cv, lp, lab[i], cx, cyL);
                Paint vp = paint(p, i == 1 ? p.accent : p.text, i == 1 ? vh * 1.08f : vh, true, s);
                fit(vp, val[i], colW - 4 * s, 6 * s);
                text(cv, vp, val[i], cx, cyV);
                lx += colW;
            }
            return;
        }
        // වගුව: [ ] අතික්කන්ත | බු.ව. | අවසිට්ඨ  — පේළි: ව / මා / දි   (+ උපෝසථ තත්ත්වය)
        boolean showSt = !status.isEmpty() && h >= 128 * s;
        float stH = showSt ? Math.min(22 * s, h * 0.17f) : 0;
        float top = y + 4 * s, avail = h - 8 * s - stH;
        float rh = avail / 4f;
        float labW = Math.min(iw * 0.13f, 34 * s);
        float colW = (iw - labW) / 3f;
        float x0 = x + pad + labW;
        String[] head = { lA, lB, lV };
        for (int i = 0; i < 3; i++) {
            Paint hp = paint(p, i == 1 ? p.accent : p.muted, Math.min(12 * s, rh * 0.5f), true, s);
            fit(hp, head[i], colW - 4 * s, 6 * s);
            text(cv, hp, head[i], x0 + colW * i + colW / 2f, top + rh / 2f);
        }
        String[] rl = { sy, sm, sd };
        int[][] map = { { 3, 0, 6 }, { 4, 1, 7 }, { 5, 2, 8 } };
        for (int r = 0; r < 3; r++) {
            float cy = top + rh * (r + 1) + rh / 2f;
            Paint rp = paint(p, p.muted, Math.min(11.5f * s, rh * 0.48f), true, s);
            fit(rp, rl[r], labW - 2 * s, 5 * s);
            text(cv, rp, rl[r], x + pad + labW / 2f, cy);
            for (int i = 0; i < 3; i++) {
                float base = Math.min(i == 1 ? 18 * s : 15 * s, rh * (i == 1 ? 0.7f : 0.6f));
                Paint vp = paint(p, i == 1 ? p.accent : p.text, base, i == 1, s);
                String t = v[map[r][i]];
                fit(vp, t, colW - 4 * s, 6 * s);
                text(cv, vp, t, x0 + colW * i + colW / 2f, cy);
            }
        }
        if (showSt) {
            Paint sp = paint(p, poyaToday ? p.red : p.green, Math.min(12.5f * s, stH * 0.62f), true, s);
            fit(sp, status, iw, 6 * s);
            text(cv, sp, status, x + w / 2f, y + h - 4 * s - stH / 2f);
        }
    }
}
