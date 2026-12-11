/*
 kf.jsx — DESIGN DRAFT, NOT RUN. REPLICATE: NOT PERFORMED (owner: no AE, directive 2026-12-11 03:04).
 PURPOSE : áp "easing token" (cubic-bezier của MOTION LAB, ví dụ motion.easing.enter.emphasized = [0.05,0.7,0.1,1])
           lên các cặp keyframe ĐANG CHỌN trong After Effects, quy đổi bezier → KeyframeEase(speed, influence).
 INPUTS  : biến TOKENS dưới đây (copy từ motion-lab rules.yaml easing_table) + tên token chọn qua prompt().
 OUTPUTS : thay đổi ease của keyframe đã chọn; alert() liệt kê key đã đổi + giá trị đọc lại (readback) để QC.
 DEPENDS : After Effects ExtendScript (API: Property.setTemporalEaseAtKey, KeyframeEase, keyTime, keyValue, selectedKeys).
 FORMULA : (MOTION LAB rules.yaml header; influence L2 khớp Carbon, speed L1 chưa readback)
           avg = |v2 - v1| / (t2 - t1)   (property units / s; với Position dùng khoảng cách Euclid)
           out.influence = x1*100 ; out.speed = (y1/x1)*avg
           in.influence  = (1-x2)*100 ; in.speed = ((1-y2)/(1-x2))*avg
 LIMITS  : - Chưa chạy. Cần thử trên AE khi owner cho phép.
           - Property nhiều chiều không phải spatial (Scale 3D) cần mảng KeyframeEase theo số chiều; Position (spatial) dùng 1 phần tử.
           - Influence AE trong [0.1, 100]; x1=0 hoặc x2=1 → kẹp 0.1.
           - Chỉ xử lý cặp key liền nhau; key giữa (có cả in và out) nhận out từ đoạn sau và in từ đoạn trước.
*/
(function () {
  var TOKENS = {
    // copied from motion-lab/research/2026-12-11_cycle02-motion-cards/rules.yaml easing_table (2026-12-11)
    "motion.easing.enter.emphasized": [0.05, 0.7, 0.1, 1],
    "motion.easing.enter.m3_standard": [0.2, 0, 0, 1],
    "motion.easing.move.apple_standard": [0.4, 0, 0.6, 1]
  };
  function clampInf(v) { return Math.max(0.1, Math.min(100, v)); }
  function dist(a, b) {
    if (typeof a === "number") return Math.abs(b - a);
    var s = 0; for (var i = 0; i < a.length; i++) s += (b[i] - a[i]) * (b[i] - a[i]); return Math.sqrt(s);
  }
  function dims(prop) {
    if (prop.propertyValueType === PropertyValueType.TwoD_SPATIAL || prop.propertyValueType === PropertyValueType.ThreeD_SPATIAL) return 1;
    var v = prop.keyValue(1); return (typeof v === "number") ? 1 : v.length;
  }
  var comp = app.project.activeItem;
  if (!(comp instanceof CompItem)) { alert("Chọn một comp."); return; }
  var name = prompt("Token: " + (function () { var k = []; for (var t in TOKENS) k.push(t); return k.join(", "); })(), "motion.easing.enter.emphasized");
  var bz = TOKENS[name]; if (!bz) { alert("Không có token " + name); return; }
  var log = [];
  app.beginUndoGroup("kf.jsx " + name);
  var props = comp.selectedProperties;
  for (var p = 0; p < props.length; p++) {
    var prop = props[p];
    if (!prop.canVaryOverTime || prop.selectedKeys.length < 2) continue;
    var keys = prop.selectedKeys; var n = dims(prop);
    for (var k = 0; k < keys.length - 1; k++) {
      var k1 = keys[k], k2 = keys[k + 1];
      var dt = prop.keyTime(k2) - prop.keyTime(k1); if (dt <= 0) continue;
      var avg = dist(prop.keyValue(k1), prop.keyValue(k2)) / dt;
      var outInf = clampInf(bz[0] * 100), inInf = clampInf((1 - bz[2]) * 100);
      var outSpd = bz[0] > 0 ? (bz[1] / bz[0]) * avg : 0;
      var inSpd = bz[2] < 1 ? ((1 - bz[3]) / (1 - bz[2])) * avg : 0;
      var outE = [], inE = [];
      for (var d = 0; d < n; d++) { outE.push(new KeyframeEase(outSpd, outInf)); inE.push(new KeyframeEase(inSpd, inInf)); }
      // keep the existing IN ease of k1 and OUT ease of k2
      prop.setTemporalEaseAtKey(k1, prop.keyInTemporalEase(k1), outE);
      prop.setTemporalEaseAtKey(k2, inE, prop.keyOutTemporalEase(k2));
      var rb = prop.keyOutTemporalEase(k1)[0];
      log.push(prop.name + " k" + k1 + "→k" + k2 + " avg=" + avg.toFixed(2) + " out(" + rb.speed.toFixed(2) + "," + rb.influence.toFixed(1) + ") in(" + inSpd.toFixed(2) + "," + inInf.toFixed(1) + ")");
    }
  }
  app.endUndoGroup();
  alert(log.length ? log.join("\n") : "Không có cặp key nào được chọn.");
})();
