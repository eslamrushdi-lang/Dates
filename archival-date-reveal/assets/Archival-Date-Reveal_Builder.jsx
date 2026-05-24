/**********************************************************************
 * Archival-Date-Reveal_Builder.jsx
 * --------------------------------------------------------------------
 * Scaffolds the "Archival Date Reveal" template described in
 * PRODUCTION-GUIDE.md: a 1920x1080 / 25fps / 6s master comp with
 * named precomps (BG, Timeline, Panel, Stamp), a MASTER_CTRL null
 * carrying all global controls, the gold-outline panel + date + archive
 * label, the left timeline with radar node, the CLASSIFIED stamp, plus a
 * grade / vignette / grain treatment stack and a few starter keyframes.
 *
 * It draws everything from shapes + text, so it runs with NO external
 * footage or fonts. After running: swap in your real background scans,
 * set your chosen Arabic/Latin fonts, and refine timing per the guide.
 *
 * HOW TO RUN:
 *   After Effects > File > Scripts > Run Script File... > pick this file.
 *   (Allow scripts to write files/access network is NOT required.)
 *
 * Tested conceptually against AE scripting API (CC2019+). All optional
 * effects are wrapped in try/catch so a missing effect never aborts it.
 *********************************************************************/

(function buildArchivalDateReveal() {

    // ---------- config ----------
    var W = 1920, H = 1080, FPS = 25, DUR = 6;
    var f = function (frame) { return frame / FPS; };

    // ---------- color helpers ----------
    function c4(hex) { // [r,g,b,1] 0..1
        return [parseInt(hex.substr(0, 2), 16) / 255,
                parseInt(hex.substr(2, 2), 16) / 255,
                parseInt(hex.substr(4, 2), 16) / 255, 1];
    }
    function c3(hex) { return c4(hex).slice(0, 3); }

    var COL = {
        bgBlack:   "0E0B08",
        sepia:     "1E1813",
        docBrown:  "3A2E22",
        gold:      "C9A24B",
        goldBright:"E6B873",
        offWhite:  "F2ECE0",
        parchment: "A9986E",
        paleLine:  "D9C9A3",
        red:       "9E3B2E"
    };

    // ---------- comp helper ----------
    function newComp(name) {
        return app.project.items.addComp(name, W, H, 1, DUR, FPS);
    }

    // ---------- transform helpers ----------
    function setPos(layer, x, y) {
        layer.property("ADBE Transform Group").property("ADBE Position").setValue([x, y]);
    }
    function setRot(layer, deg) {
        layer.property("ADBE Transform Group").property("ADBE Rotate Z").setValue(deg);
    }
    function setOpacity(layer, o) {
        layer.property("ADBE Transform Group").property("ADBE Opacity").setValue(o);
    }

    // ---------- shape helpers ----------
    function addShapeLayer(comp, name) {
        var sl = comp.layers.addShape();
        sl.name = name;
        return sl;
    }
    function rootContents(sl) { return sl.property("ADBE Root Vectors Group"); }

    function addGroup(parentContents, name) {
        var g = parentContents.addProperty("ADBE Vector Group");
        g.name = name;
        return g.property("ADBE Vectors Group");
    }
    function addRect(gc, w, h, round) {
        var r = gc.addProperty("ADBE Vector Shape - Rect");
        r.property("ADBE Vector Rect Size").setValue([w, h]);
        if (round) r.property("ADBE Vector Rect Roundness").setValue(round);
        return r;
    }
    function addEllipse(gc, d) {
        var e = gc.addProperty("ADBE Vector Shape - Ellipse");
        e.property("ADBE Vector Ellipse Size").setValue([d, d]);
        return e;
    }
    function addOpenPath(gc, verts) {
        var pg = gc.addProperty("ADBE Vector Shape - Group");
        var s = new Shape();
        s.closed = false;
        s.vertices = verts;
        var z = [];
        for (var i = 0; i < verts.length; i++) z.push([0, 0]);
        s.inTangents = z; s.outTangents = z;
        pg.property("ADBE Vector Shape").setValue(s);
        return pg;
    }
    function addFill(gc, hex) {
        var fl = gc.addProperty("ADBE Vector Graphic - Fill");
        fl.property("ADBE Vector Fill Color").setValue(c4(hex));
        return fl;
    }
    function addStroke(gc, hex, width) {
        var st = gc.addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(c4(hex));
        st.property("ADBE Vector Stroke Width").setValue(width);
        return st;
    }
    function addTrim(gc) {
        return gc.addProperty("ADBE Vector Filter - Trim");
    }

    // ---------- text helper ----------
    function addText(comp, name, str, hex, size, x, y) {
        var t = comp.layers.addText(str);
        t.name = name;
        var tp = t.property("ADBE Text Properties").property("ADBE Text Document");
        var d = tp.value;
        d.fontSize = size;
        try { d.fillColor = c3(hex); } catch (e) {}
        try { d.applyFill = true; } catch (e) {}
        try { d.justification = ParagraphJustification.CENTER_JUSTIFY; } catch (e) {}
        tp.setValue(d);
        setPos(t, x, y);
        return t;
    }

    // ---------- easing helper (1D props only) ----------
    function easeKeys(prop) {
        for (var i = 1; i <= prop.numKeys; i++) {
            try {
                prop.setInterpolationTypeAtKey(i,
                    KeyframeInterpolationType.BEZIER,
                    KeyframeInterpolationType.BEZIER);
                prop.setTemporalEaseAtKey(i,
                    [new KeyframeEase(0, 40)], [new KeyframeEase(0, 40)]);
            } catch (e) {}
        }
    }

    // =================================================================
    app.beginUndoGroup("Build Archival Date Reveal");

    // ----- 08_BG_pre -----
    var bg = newComp("08_BG_pre");
    var bgBase = bg.layers.addSolid(c3(COL.sepia), "bg_base_gradient", W, H, 1);
    var bgDoc  = bg.layers.addSolid(c3(COL.docBrown), "bg_documents_layered", 1400, 900, 1);
    setOpacity(bgDoc, 35); setPos(bgDoc, 700, 540);
    var bgPaper = bg.layers.addSolid(c3(COL.docBrown), "bg_paper_right", 700, 1080, 1);
    setOpacity(bgPaper, 25); setPos(bgPaper, 1560, 540);
    // (swap these placeholder solids for real scans later)

    // ----- 07_TIMELINE_pre -----
    var tl = newComp("07_TIMELINE_pre");

    // line glow (blurred dup), then line on top
    function makeLine(name, hex, w) {
        var sl = addShapeLayer(tl, name);
        var gc = addGroup(rootContents(sl), "line");
        addOpenPath(gc, [[60, 470], [520, 470]]);
        addStroke(gc, hex, w);
        setPos(sl, 0, 0);
        var trim = addTrim(gc);
        return { layer: sl, trim: trim };
    }
    var lineGlow = makeLine("tl_line_glow", COL.goldBright, 6);
    setOpacity(lineGlow.layer, 25);
    lineGlow.layer.blendingMode = BlendingMode.ADD;
    try { var blur = lineGlow.layer.Effects.addProperty("ADBE Gaussian Blur 2");
          blur.property("ADBE Gaussian Blur 2-0001").setValue(6); } catch (e) {}
    var line = makeLine("tl_line", COL.paleLine, 2.5);

    // ticks via repeater
    var ticks = addShapeLayer(tl, "tl_ticks");
    var tg = addGroup(rootContents(ticks), "tick");
    addRect(tg, 1.5, 12, 0);
    addFill(tg, COL.paleLine);
    var rep = tg.addProperty("ADBE Vector Filter - Repeater");
    try { rep.property("ADBE Vector Repeater Copies").setValue(16); } catch (e) {}
    try { rep.property("ADBE Vector Repeater Transform")
             .property("ADBE Vector Repeater Position").setValue([28, 0]); } catch (e) {}
    setPos(ticks, 90, 470);

    // radar node: outer ring + inner ring + dot
    var node = addShapeLayer(tl, "tl_node_radar");
    var nc = rootContents(node);
    var gOuter = addGroup(nc, "ring_outer"); addEllipse(gOuter, 44); addStroke(gOuter, COL.gold, 1.5);
    var gInner = addGroup(nc, "ring_inner"); addEllipse(gInner, 22); addStroke(gInner, COL.goldBright, 1.5);
    var gDot   = addGroup(nc, "dot");        addEllipse(gDot, 8);    addFill(gDot, COL.goldBright);
    setPos(node, 330, 470);

    addText(tl, "tl_year_1977", "1977", COL.offWhite, 28, 330, 420);

    // ----- 06_PANEL_pre -----
    var pn = newComp("06_PANEL_pre");
    var PCX = 1180, PCY = 470, PW = 880, PH = 410;

    // panel fill
    var pFill = addShapeLayer(pn, "panel_fill");
    var pfc = addGroup(rootContents(pFill), "fill");
    addRect(pfc, PW, PH, 6);
    addFill(pfc, COL.bgBlack);
    setPos(pFill, PCX, PCY);
    setOpacity(pFill, 68);

    // faint inner grid (solid + Grid effect)
    var grid = pn.layers.addSolid(c3(COL.offWhite), "panel_grid", PW, PH, 1);
    setPos(grid, PCX, PCY); setOpacity(grid, 6);
    grid.blendingMode = BlendingMode.OVERLAY;
    try { grid.Effects.addProperty("ADBE Grid"); } catch (e) {}

    // panel stroke (gold) with trim for draw-on
    var pStroke = addShapeLayer(pn, "panel_stroke");
    var psc = addGroup(rootContents(pStroke), "stroke");
    addRect(psc, PW, PH, 6);
    addStroke(psc, COL.gold, 2);
    var pTrim = addTrim(psc);
    setPos(pStroke, PCX, PCY);

    // top-edge UI detail (a short dash bar)
    var ui = addShapeLayer(pn, "ui_top_detail");
    var uic = addGroup(rootContents(ui), "dash");
    addRect(uic, 3, 8, 0);
    addFill(uic, COL.gold);
    var uiRep = uic.addProperty("ADBE Vector Filter - Repeater");
    try { uiRep.property("ADBE Vector Repeater Copies").setValue(20); } catch (e) {}
    try { uiRep.property("ADBE Vector Repeater Transform")
              .property("ADBE Vector Repeater Position").setValue([10, 0]); } catch (e) {}
    setPos(ui, PCX - PW / 2 + 40, PCY - PH / 2 + 16);

    // date text: full date off-white + separate gold year
    var txtDate = addText(pn, "txt_date", "12 مارس 1977", COL.offWhite, 92, PCX, PCY - 20);
    var txtYear = addText(pn, "txt_year", "1977", COL.goldBright, 92, PCX - 250, PCY - 20);
    // NOTE: align txt_year over the year glyphs of txt_date, or hide txt_date's
    // year run. Keeping them separate keeps the gold reliable in MOGRT edits.

    // archive label box (lower-right inside panel)
    var LBX = PCX + 150, LBY = PCY + 130;
    var lblBox = addShapeLayer(pn, "lbl_archive_box");
    var lbc = addGroup(rootContents(lblBox), "box");
    addRect(lbc, 250, 80, 6);
    addStroke(lbc, COL.gold, 1.5);
    setPos(lblBox, LBX, LBY);

    var icon = addShapeLayer(pn, "lbl_icon_file");
    var icc = addGroup(rootContents(icon), "icon");
    addRect(icc, 26, 34, 2);
    addStroke(icc, COL.gold, 1.5);
    setPos(icon, LBX - 90, LBY);

    addText(pn, "txt_archive_ar", "ملف أرشيفي", COL.goldBright, 26, LBX + 20, LBY - 6);
    addText(pn, "txt_archive_en", "ARCHIVE FILE", COL.parchment, 15, LBX + 20, LBY + 22);

    // ----- 05_STAMP_pre -----
    var sp = newComp("05_STAMP_pre");
    var SCX = 1520, SCY = 300;
    var stampFrame = addShapeLayer(sp, "stamp_frame");
    var sfc = addGroup(rootContents(stampFrame), "frame");
    addRect(sfc, 320, 170, 4);
    addStroke(sfc, COL.red, 6);
    setPos(stampFrame, SCX, SCY); setRot(stampFrame, -14);
    var stAr = addText(sp, "stamp_txt_ar", "سري للغاية", COL.red, 44, SCX, SCY - 30);
    setRot(stAr, -14);
    var stEn = addText(sp, "stamp_txt_en", "CLASSIFIED", COL.red, 30, SCX, SCY + 28);
    setRot(stEn, -14);

    // =================================================================
    // MAIN COMP
    var main = newComp("ARCHIVAL_DATE_REVEAL_MAIN");

    function place(item) { return main.layers.add(item); }

    var L_bg    = place(bg);    L_bg.name = "08_BG_pre";
    var L_stamp = place(sp);    L_stamp.name = "05_STAMP_pre";
    var L_tl    = place(tl);    L_tl.name = "07_TIMELINE_pre";
    var L_pn    = place(pn);    L_pn.name = "06_PANEL_pre";

    // light sweep
    var L_sweep = main.layers.addSolid([1, 1, 1], "04_LIGHT_SWEEP", W, H, 1);
    L_sweep.blendingMode = BlendingMode.ADD; setOpacity(L_sweep, 0);
    try { L_sweep.Effects.addProperty("CC Light Sweep"); } catch (e) {}

    // grain
    var L_grain = main.layers.addSolid([0.5, 0.5, 0.5], "03_GRAIN", W, H, 1);
    L_grain.blendingMode = BlendingMode.OVERLAY; setOpacity(L_grain, 15);
    try { L_grain.Effects.addProperty("ADBE Add Grain"); } catch (e) {}
    L_grain.property("ADBE Transform Group").property("ADBE Position").expression = "wiggle(12, 4);";

    // vignette (black solid + feathered subtract ellipse)
    var L_vig = main.layers.addSolid([0, 0, 0], "02_VIGNETTE", W, H, 1);
    setOpacity(L_vig, 45);
    try {
        var m = L_vig.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var k = 0.5523, cx = W / 2, cy = H / 2, rx = W * 0.62, ry = H * 0.62;
        var msh = new Shape(); msh.closed = true;
        msh.vertices   = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        msh.inTangents  = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
        msh.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
        m.property("ADBE Mask Shape").setValue(msh);
        m.maskMode = MaskMode.SUBTRACT;
        m.property("ADBE Mask Feather").setValue([350, 350]);
    } catch (e) {}

    // grade (adjustment layer)
    var L_grade = main.layers.addSolid([1, 1, 1], "01_GRADE", W, H, 1);
    L_grade.adjustmentLayer = true;
    try { L_grade.Effects.addProperty("ADBE CurvesCustom"); } catch (e) {}

    // master controller null
    var ctrl = main.layers.addNull();
    ctrl.name = "90_MASTER_CTRL";
    function addCtrl(matchName, name, val) {
        var fx = ctrl.Effects.addProperty(matchName);
        fx.name = name;
        if (val !== undefined) { try { fx.property(1).setValue(val); } catch (e) {} }
        return fx;
    }
    addCtrl("ADBE Color Control",    "Accent Gold",        c4(COL.gold));
    addCtrl("ADBE Color Control",    "Accent Gold Bright", c4(COL.goldBright));
    addCtrl("ADBE Slider Control",   "Panel Opacity",      68);
    addCtrl("ADBE Checkbox Control", "Stamp On",           1);
    addCtrl("ADBE Slider Control",   "Flicker Amount",     40);
    addCtrl("ADBE Slider Control",   "Parallax",           24);

    // ----- wire a few master-linked expressions -----
    pFill.property("ADBE Transform Group").property("ADBE Opacity").expression =
        'thisComp.layer("90_MASTER_CTRL").effect("Panel Opacity")("Slider");';
    L_stamp.property("ADBE Transform Group").property("ADBE Opacity").expression =
        'var t = thisComp.layer("90_MASTER_CTRL").effect("Stamp On")("Checkbox"); 65 * t;';
    L_bg.property("ADBE Transform Group").property("ADBE Position").expression =
        'p = thisComp.layer("90_MASTER_CTRL").effect("Parallax")("Slider");' +
        ' t = time/thisComp.duration; value + [-p*t, -p*0.4*t];';

    // =================================================================
    // STARTER KEYFRAMES (Section 7 timing)

    // BG fade in 0-24f
    var bgOp = L_bg.property("ADBE Transform Group").property("ADBE Opacity");
    // (BG opacity is free; parallax used Position, not Opacity)
    bgOp.setValueAtTime(f(0), 0); bgOp.setValueAtTime(f(24), 100); easeKeys(bgOp);

    // timeline line draw 10-40f
    line.trim.property("ADBE Vector Trim End").setValueAtTime(f(10), 0);
    line.trim.property("ADBE Vector Trim End").setValueAtTime(f(40), 100);
    easeKeys(line.trim.property("ADBE Vector Trim End"));
    lineGlow.trim.property("ADBE Vector Trim End").setValueAtTime(f(11), 0);
    lineGlow.trim.property("ADBE Vector Trim End").setValueAtTime(f(41), 100);

    // node rings scale up 34-52f
    var nodeScale = node.property("ADBE Transform Group").property("ADBE Scale");
    nodeScale.setValueAtTime(f(34), [0, 0]);
    nodeScale.setValueAtTime(f(52), [100, 100]);

    // panel reveal: precomp opacity 44-64f
    var pnOp = L_pn.property("ADBE Transform Group").property("ADBE Opacity");
    pnOp.setValueAtTime(f(44), 0); pnOp.setValueAtTime(f(64), 100); easeKeys(pnOp);

    // panel stroke draw 46-70f
    pTrim.property("ADBE Vector Trim End").setValueAtTime(f(46), 0);
    pTrim.property("ADBE Vector Trim End").setValueAtTime(f(70), 100);
    easeKeys(pTrim.property("ADBE Vector Trim End"));

    // date appears 70-100f (opacity inside panel precomp)
    var dOp = txtDate.property("ADBE Transform Group").property("ADBE Opacity");
    dOp.setValueAtTime(f(70), 0); dOp.setValueAtTime(f(100), 100); easeKeys(dOp);
    var yOp = txtYear.property("ADBE Transform Group").property("ADBE Opacity");
    yOp.setValueAtTime(f(74), 0); yOp.setValueAtTime(f(104), 100); easeKeys(yOp);

    // stamp press 120-126f (scale)
    var sScale = L_stamp.property("ADBE Transform Group").property("ADBE Scale");
    sScale.setValueAtTime(f(120), [115, 115]);
    sScale.setValueAtTime(f(126), [100, 100]);

    app.endUndoGroup();

    alert("Archival Date Reveal scaffold built.\n\n" +
          "Next steps:\n" +
          "1) Replace placeholder BG solids with real scans + add depth blur.\n" +
          "2) Set your Arabic/Latin fonts (guide Section 6) and turn on RTL on Arabic layers.\n" +
          "3) Align txt_year over the year glyphs of txt_date.\n" +
          "4) Refine eases in the Graph Editor and add audio.\n" +
          "5) Wire remaining controls in Essential Graphics (guide Section 12).");

})();
