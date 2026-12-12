const T = [
    ["BP", "Blood Pressure", "血壓", "理想值低於 120/80 mmHg"],
    ["HR", "Heart Rate", "心率", "成人安靜時約每分鐘 60–100 次"],
    ["RR", "Respiratory Rate", "呼吸速率", "成人安靜時約每分鐘 12–20 次"],
    ["BT", "Body Temperature", "體溫", "約 36–37.5°C，依量測部位而異"],
    ["SpO2", "Peripheral Oxygen Saturation", "血氧飽和度", "一般約 95% 以上"],
    ["BMI", "Body Mass Index", "身體質量指數", "體重(kg) ÷ 身高(m)²"],
    ["BS", "Blood Sugar", "血糖", "空腹正常值低於 100 mg/dL"],
    ["HbA1c", "Glycated Hemoglobin", "糖化血色素", "反映近 2–3 個月血糖；正常低於 5.7%"],
    ["TG", "Triglyceride", "三酸甘油酯", "空腹建議低於 150 mg/dL"],
    ["LDL-C", "Low-Density Lipoprotein Cholesterol", "低密度脂蛋白膽固醇", "目標值依心血管風險而定"],
    ["ECG", "Electrocardiogram", "心電圖", "記錄心臟電氣活動，亦稱 EKG"],
    ["CBC", "Complete Blood Count", "全血球計數", "檢查紅血球、白血球、血小板"],
    ["NPO", "Nil Per Os", "禁食", "依醫囑不得由口進食或飲水"],
    ["PRN", "Pro Re Nata", "需要時給予", "依醫囑條件使用"],
    ["BID", "Bis In Die", "每日兩次", "用藥頻次"],
    ["TID", "Ter In Die", "每日三次", "用藥頻次"],
    ["QID", "Quater In Die", "每日四次", "用藥頻次"],
    ["ER", "Emergency Room", "急診室", "緊急傷病處置單位"],
    ["ICU", "Intensive Care Unit", "加護病房", "重症病人照護單位"],
    ["EMR", "Electronic Medical Record", "電子病歷", "含敏感個資，存取須符合職務需要"]];
const $ = id => document.getElementById(id);
function render() {
    const k = $("q").value.trim().toLowerCase();
    const r = T.filter(x => x.join(" ").toLowerCase().includes(k));
    $("list").innerHTML = r.length ? r.map(x => `<div class="term"><dt>${x[0]}</dt><dd><b>${x[2]}</b><small>${x[1]}</small>${x[3]}</dd></div>`).join("") : "<p>查無結果，請改用縮寫或其他中文關鍵字。</p>";
}
$("q").oninput = render; render();
document.querySelectorAll("[role=tab]").forEach(b => b.onclick = () => document.querySelectorAll("[role=tab]").forEach(o => { o.setAttribute("aria-selected", o === b); $(o.dataset.t).hidden = o !== b }));
function show(el, text, c) { el.textContent = text; el.style.color = c ? `var(--${c})` : "" }
$("h").oninput = $("w").oninput = () => {
    const h = +$("h").value, w = +$("w").value;
    if (h < 100 || h > 250 || w < 20 || w > 400) return show($("bmi"), "請輸入合理的身高（100–250）與體重（20–400）。");
    const v = +(w / (h / 100) ** 2).toFixed(1);
    const [n, c] = v < 18.5 ? ["過輕", "warn"] : v < 24 ? ["健康體重", "ok"] : v < 27 ? ["過重", "warn"] : ["肥胖", "bad"];
    show($("bmi"), `BMI ${v}，${n}`, c);
};
$("s").oninput = $("d").oninput = () => {
    const s = +$("s").value, d = +$("d").value;
    if (s < 50 || s > 300 || d < 30 || d > 200 || d >= s) return show($("bp"), "請輸入合理數值，收縮壓須大於舒張壓。");
    const [n, c] = s >= 180 || d >= 120 ? ["血壓非常高：休息 5 分鐘後重量，仍高請儘速就醫；有不適症狀請撥 119", "bad"] : s >= 140 || d >= 90 ? ["第二期高血壓範圍，建議就醫", "bad"] : s >= 130 || d >= 80 ? ["第一期高血壓範圍，建議追蹤並諮詢醫師", "warn"] : s < 90 || d < 60 ? ["偏低，若頭暈或不適請就醫", "warn"] : s >= 120 ? ["血壓偏高，留意生活型態", "warn"] : ["正常範圍", "ok"];
    show($("bp"), n, c);
};
$("pw").oninput = () => {
    const p = $("pw").value, m = [];
    if (!p) return show($("pwr"), "");
    if ([...p].length < 15) m.push("長度不足 15 字元");
    if (/password|1234|qwerty|abcd|admin|hospital/i.test(p)) m.push("含常見字串");
    if (/(.)\1{3,}/.test(p)) m.push("連續重複字元過多");
    show($("pwr"), m.length ? "需改善：" + m.join("、") : "通過基本檢查", m.length ? "bad" : "ok");
};
