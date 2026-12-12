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
    ["EMR", "Electronic Medical Record", "電子病歷", "含敏感個資，存取須符合職務需要"],
    ["GCS", "Glasgow Coma Scale", "格拉斯哥昏迷指數", "總分 3–15 分，分數越低意識狀態越差"],
    ["HDL-C", "High-Density Lipoprotein Cholesterol", "高密度脂蛋白膽固醇", "建議男性高於 40、女性高於 50 mg/dL"],
    ["eGFR", "Estimated Glomerular Filtration Rate", "估算腎絲球過濾率", "低於 60 持續 3 個月以上需留意慢性腎臟病"],
    ["CXR", "Chest X-ray", "胸部 X 光", "檢查肺部、心臟大小等"],
    ["CT", "Computed Tomography", "電腦斷層掃描", "以 X 光取得身體橫切面影像"],
    ["MRI", "Magnetic Resonance Imaging", "磁振造影", "利用磁場與無線電波成像，無游離輻射"],
    ["QD", "Quaque Die", "每日一次", "易與 QID 混淆，建議直接寫「每日一次」"],
    ["AC", "Ante Cibum", "飯前", "用藥或檢驗時機"],
    ["PC", "Post Cibum", "飯後", "用藥或檢驗時機"],
    ["HS", "Hora Somni", "睡前", "用藥時機；容易誤讀，建議寫明「睡前」"],
    ["STAT", "Statim", "立即", "需馬上執行的醫囑"],
    ["PO", "Per Os", "口服", "經由口腔給藥"],
    ["IV", "Intravenous", "靜脈注射", "藥物或輸液直接進入靜脈"],
    ["OPD", "Outpatient Department", "門診", "不需住院的看診單位"],
    ["OR", "Operating Room", "手術室", "執行手術的單位"],
    ["BH", "Body Height", "身高", "單位常用公分 cm"],
    ["BW", "Body Weight", "體重", "單位常用公斤 kg"],
    ["AST", "Aspartate Aminotransferase", "天門冬胺酸轉胺酶", "常見參考值約 40 U/L 以下，依實驗室而異"],
    ["ALT", "Alanine Aminotransferase", "丙胺酸轉胺酶", "常見參考值約 40 U/L 以下，依實驗室而異"],
    ["BUN", "Blood Urea Nitrogen", "血中尿素氮", "常見約 7–20 mg/dL，依實驗室而異"],
    ["Cr", "Creatinine", "肌酸酐", "參考值依性別、肌肉量與實驗室而異"],
    ["TC", "Total Cholesterol", "總膽固醇", "理想值低於 200 mg/dL"],
    ["CRP", "C-Reactive Protein", "C 反應蛋白", "發炎或感染時上升"],
    ["WBC", "White Blood Cell", "白血球", "常見約 4,000–10,000 /µL"],
    ["Hb", "Hemoglobin", "血紅素", "男約 13–17、女約 12–16 g/dL"],
    ["PLT", "Platelet", "血小板", "常見約 15–45 萬 /µL"],
    ["IM", "Intramuscular", "肌肉注射", "藥物注入肌肉組織"],
    ["SC", "Subcutaneous", "皮下注射", "藥物注入皮下組織；建議寫明「皮下」"],
    ["DNR", "Do Not Resuscitate", "不施行心肺復甦術", "依法定程序簽署意願書或同意書"],
    ["NICU", "Neonatal Intensive Care Unit", "新生兒加護病房", "照護早產兒與重症新生兒"]];
const HOT = ["BP", "SpO2", "HbA1c", "ECG", "CBC", "NPO", "EMR", "血糖", "用藥"];
const CATS = {
    "全部": null,
    "生命徵象": ["BP", "HR", "RR", "BT", "SpO2", "GCS"],
    "檢驗與指標": ["BMI", "BS", "HbA1c", "TG", "LDL-C", "ECG", "CBC", "HDL-C", "eGFR", "CXR", "CT", "MRI", "BH", "BW", "AST", "ALT", "BUN", "Cr", "TC", "CRP", "WBC", "Hb", "PLT"],
    "用藥與醫囑": ["NPO", "PRN", "BID", "TID", "QID", "QD", "AC", "PC", "HS", "STAT", "PO", "IV", "IM", "SC"],
    "單位與紀錄": ["ER", "ICU", "EMR", "OPD", "OR", "DNR", "NICU"]
};
let cat = "全部";
const DETAILS = {
    BP: {
        intro: "血壓（Blood Pressure）指血液在血管內流動時對血管壁造成的側壓力，通常以「收縮壓 / 舒張壓」表示，單位為毫米汞柱（mmHg）。收縮壓代表心臟收縮將血液打入動脈時的最高壓力，舒張壓則是心臟舒張回充時動脈內的最低壓力。",
        points: [
            "正常血壓：低於 120/80 mmHg。",
            "血壓偏高：收縮壓 120–129 且舒張壓低於 80 mmHg。",
            "第一期高血壓（依台灣 2022 年高血壓指引門檻）：130–139 / 80–89 mmHg。",
            "第二期高血壓：140/90 mmHg 以上；偏低血壓一般參考低於 90/60 mmHg。"
        ],
        tips: [
            "遵循居家量測 722 原則：連續 7 天、早晚各 1 個時段（起床後與睡前）、每次量 2 遍間隔 1 分鐘取平均。",
            "量測前靜坐休息 5 分鐘，雙腳平放地面、手臂與心臟同高，避免剛喝咖啡、茶或抽菸後立即量測。",
            "單次血壓偏高不代表確診高血壓，應記錄多日趨勢供醫師評估。"
        ],
        alert: "若收縮壓達 180 或舒張壓達 120 mmHg 以上，請休息 5 分鐘後重測；若仍偏高或伴隨胸痛、呼吸困難、劇烈頭痛、單側無力或說話不清，請立即就醫或撥打 119。",
        related: ["HR", "BMI", "ECG", "LDL-C"],
        tool: { tab: "health", focus: "s", label: "開啟血壓判讀工具" }
    },
    HR: {
        intro: "心率（Heart Rate）指心臟每分鐘跳動的次數（bpm，beats per minute），常用來評估心臟節律、循環狀態與身體對運動、發燒、壓力或疼痛的反應。",
        points: [
            "成人安靜狀態：正常約每分鐘 60–100 次。",
            "心搏過緩（Bradycardia）：安靜時低於 60 次/分（長期耐力運動員有時可低於 60 次）。",
            "心搏過速（Tachycardia）：安靜時高於 100 次/分。"
        ],
        tips: [
            "可在手腕內側橈動脈輕觸計數 30 秒乘以 2；若感覺跳動不規律，建議數滿 60 秒。",
            "發燒、脫水、焦慮、咖啡因、疼痛或部分藥物都可能使心率暫時上升。",
            "除了次數快慢，也要留意節律是否規則、有無漏拍或心悸感。"
        ],
        alert: "若安靜心率持續過快或過慢，並出現頭暈、昏厥、胸悶、呼吸困難或冒冷汗，應儘速就醫評估心電圖。",
        related: ["BP", "RR", "ECG", "SpO2"]
    },
    RR: {
        intro: "呼吸速率（Respiratory Rate）指每分鐘呼吸的次數，是四大基礎生命徵象之一，能敏銳反映肺部氣體交換、酸鹼平衡與中樞神經調節狀態。",
        points: [
            "成人安靜狀態：正常約每分鐘 12–20 次。",
            "呼吸過快（Tachypnea）：成人常指超過 20 次/分。",
            "呼吸過慢（Bradypnea）：成人低於 12 次/分。"
        ],
        tips: [
            "量測時觀察胸部或腹部起伏，1 次吸氣加吐氣算 1 次，建議計算完整 60 秒。",
            "意識到正在被數呼吸時人常會不自覺改變節奏，實務上常在測脈搏時順便觀察。",
            "發燒、疼痛、焦慮、肺部感染或貧血常會引起呼吸變快；鎮靜或鴉片類藥物可能使呼吸變慢。"
        ],
        alert: "若呼吸急促（如超過 24–30 次/分）、明顯費力、鼻翼搧動、嘴唇發紫或意識不清，需立即就醫處置。",
        related: ["SpO2", "HR", "BT", "ER"]
    },
    BT: {
        intro: "體溫（Body Temperature）反映人體產熱與散熱的平衡，也是判斷感染、發炎或環境暴露（如中暑、低體溫）的重要指標。",
        points: [
            "正常範圍：約 36.0–37.5°C，依量測部位與早晚晝夜節律略有差異。",
            "發燒常見定義：中心體溫或耳溫達 38.0°C 以上。",
            "低體溫警訊：核心體溫低於 35.0°C。"
        ],
        tips: [
            "量耳溫時，成人應將耳朵輕輕「向後上方」拉直耳道再放入探頭；雙耳溫度有差異時通常採較高側或固定同一側追蹤。",
            "量口溫前 15–30 分鐘避免喝熱水、冰水或剛運動完。",
            "額溫槍易受室溫、流汗或吹風影響，數值異常時建議以耳溫或口溫複測。"
        ],
        alert: "高燒不退、伴隨意識改變、抽搐、呼吸困難、頸部僵硬或免疫低下者發燒，請儘速就醫；嬰幼兒發燒（尤其 3 個月以下）應立即由醫師評估。",
        related: ["HR", "RR", "CBC", "ER"]
    },
    SpO2: {
        intro: "血氧飽和度（Peripheral Oxygen Saturation）代表周邊動脈血紅素攜帶氧氣的百分比，通常以夾在手指的脈搏血氧機（Pulse Oximeter）非侵入式測得。",
        points: [
            "一般成人正常值：95%–100%。",
            "偏低警訊：94% 以下建議進一步評估；90% 以下屬明顯低血氧風險。",
            "部分慢性阻塞性肺病（COPD）患者醫師可能會設定個別目標範圍（例如 88%–92%）。"
        ],
        tips: [
            "深色指甲油、光療指甲、手指冰冷末梢循環差、強光直射或手指晃動，都可能導致讀數偏低或失真。",
            "測得偏低時可先搓暖雙手、更換手指再量，並同時對照呼吸是否費力與嘴唇膚色。"
        ],
        alert: "血氧持續低於 94% 或較平時基準顯著下降，且伴隨喘、胸悶、意識模糊或發紺（嘴唇發紫），請立即就醫或撥打 119。",
        related: ["RR", "HR", "ICU", "ER"]
    },
    BMI: {
        intro: "身體質量指數（Body Mass Index）以體重（公斤）除以身高（公尺）的平方，是篩檢成人體位過輕、健康、過重與肥胖最常用的指標，與心血管及代謝疾病風險相關。",
        points: [
            "計算公式：體重 (kg) ÷ 身高 (m)²。",
            "國健署成人標準：小於 18.5 為過輕；18.5 至未滿 24 為健康體位。",
            "24 至未滿 27 為過重；27 以上為肥胖。"
        ],
        tips: [
            "BMI 無法區分肌肉與脂肪比例，運動員或肌少症族群需搭配體脂率與腰圍評估。",
            "成人腰圍建議：男性小於 90 公分、女性小於 80 公分。",
            "兒童、青少年與孕婦不直接套用成人 BMI 切點，應使用專屬生長曲線或產檢建議。"
        ],
        alert: "若 BMI 過高合併血壓、血糖或血脂異常，建議透過均衡飲食、規律運動與醫療諮詢逐步調整；體重短期內無故大幅下降也應就醫檢查。",
        related: ["BP", "BS", "TG", "LDL-C"],
        tool: { tab: "health", focus: "h", label: "開啟 BMI 試算工具" }
    },
    BS: {
        intro: "血糖（Blood Sugar / Blood Glucose）指血液中的葡萄糖濃度，是身體與大腦最主要的能量來源，常用於篩檢與追蹤糖尿病及低血糖事件。",
        points: [
            "空腹血糖（至少禁食 8 小時）：正常低於 100 mg/dL。",
            "空腹血糖偏高（糖尿病前期）：100–125 mg/dL。",
            "糖尿病診斷門檻：空腹 126 mg/dL 以上，或隨機血糖 200 mg/dL 以上合併典型症狀。",
            "低血糖警訊：一般指低於 70 mg/dL。"
        ],
        tips: [
            "指尖採血（血糖機）適合日常追蹤趨勢，靜脈抽血則用於正式診斷與檢驗比對。",
            "餐後 2 小時血糖建議從「吃下第一口食物」開始計時，一般人通常低於 140 mg/dL。",
            "抽空腹血糖前可少量飲用白開水，但勿喝含糖飲料、牛奶或咖啡。"
        ],
        alert: "若出現低血糖症狀（冒冷汗、手抖、心悸、頭暈、飢餓感），意識清楚時可立即補充約 15 克快速吸收糖分（如 120–150 mL 含糖果汁或 3 顆葡萄糖錠）並於 15 分鐘後複測；若意識不清切勿強行餵食，應立即撥打 119。",
        related: ["HbA1c", "BMI", "NPO", "TID"]
    },
    HbA1c: {
        intro: "糖化血色素（Glycated Hemoglobin，亦寫作 A1C）是指葡萄糖與紅血球中血色素結合的比例。由於紅血球平均壽命約 120 天，HbA1c 可反映抽血前約 2–3 個月的平均血糖控制情形。",
        points: [
            "正常參考值：低於 5.7%。",
            "糖尿病前期風險：5.7%–6.4%。",
            "糖尿病診斷門檻：6.5% 以上；多數成人糖友控制目標常設於小於 7.0%（仍依年齡與共病由醫師個別化調整）。"
        ],
        tips: [
            "檢測 HbA1c 不需要空腹，也不會因抽血前一兩餐吃得較甜而劇烈波動。",
            "HbA1c 反映的是平均值，仍須搭配日常空腹與餐後血糖，才能看出是否常有高低起伏。",
            "嚴重貧血、近期輸血、懷孕或慢性腎臟病等影響紅血球壽命的狀況，可能影響結果判讀。"
        ],
        alert: "若 HbA1c 持續上升或長期偏高，會增加視網膜、腎臟、神經與心血管併發症風險，應與醫療團隊討論飲食與用藥調整。",
        related: ["BS", "CBC", "TG", "BMI"]
    },
    TG: {
        intro: "三酸甘油酯（Triglyceride）是血液中主要的脂質之一，負責儲存與運送多餘熱量；過高的三酸甘油酯常與飲食精緻糖分、飲酒、肥胖及胰島素阻抗有關。",
        points: [
            "空腹正常值：低於 150 mg/dL。",
            "邊緣偏高：150–199 mg/dL。",
            "偏高：200–499 mg/dL；極高（500 mg/dL 以上）會顯著增加急性胰臟炎風險。"
        ],
        tips: [
            "三酸甘油酯受近期進食與飲酒影響很大，檢驗前通常需空腹 9–12 小時。",
            "減少含糖飲料、果汁、精製澱粉、油炸食物與酒精，並維持規律有氧運動，對降低 TG 特別有效。"
        ],
        alert: "若 TG 超過 500 mg/dL 並出現劇烈上腹痛（可能延伸至背部）、噁心嘔吐，需警覺急性胰臟炎並立即就醫。",
        related: ["LDL-C", "BMI", "BS", "NPO"]
    },
    "LDL-C": {
        intro: "低密度脂蛋白膽固醇（Low-Density Lipoprotein Cholesterol）常被稱為「壞膽固醇」，負責將膽固醇運送至周邊組織；血中濃度過高時容易沉積在動脈管壁形成斑塊，增加心肌梗塞與腦中風風險。",
        points: [
            "一般成人參考目標：低於 130 mg/dL。",
            "若有糖尿病、慢性腎臟病、冠心病或曾發生中風／心肌梗塞，醫師通常會設定更嚴格的目標（如低於 100、70 甚至 55 mg/dL）。"
        ],
        tips: [
            "檢驗血脂時常同時評估總膽固醇（TC）、高密度脂蛋白（HDL-C）與三酸甘油酯（TG）。",
            "減少飽和脂肪（如肥肉、豬油、奶油）與反式脂肪攝取，增加蔬菜、全穀與膳食纖維有助控制。",
            "若醫師評估需服用降血脂藥物（如 Statin），切勿因數值正常就自行停藥。"
        ],
        alert: "高血脂本身通常沒有症狀，須靠定期抽血追蹤；若已合併胸痛、活動易喘等症狀應儘速就醫。",
        related: ["TG", "BP", "BMI", "ECG"]
    },
    ECG: {
        intro: "心電圖（Electrocardiogram，德文縮寫亦常見 EKG）是透過貼在胸口與四肢皮膚的電極片，記錄心臟每一次跳動所產生的電位變化，為非侵入性、無痛且快速的心臟基礎檢查。",
        points: [
            "常見用途：評估心律不整、心肌缺血或急性心肌梗塞、傳導阻滯與電解質異常影響。",
            "標準 12 導程心電圖檢查時間通常僅需數分鐘，過程無電擊感。"
        ],
        tips: [
            "檢查前避免塗抹過多乳液於胸口，並依人員指示取下金屬手錶、項鍊或口袋內手機。",
            "記錄時請保持平躺放鬆、呼吸平穩且不要移動或說話，以免肌肉訊號干擾波形。"
        ],
        alert: "若出現壓迫性胸痛、痛感延伸至左肩/下巴/背部、呼吸困難或冒冷汗，應立即就醫做心電圖排除急性冠心症。",
        related: ["HR", "BP", "ER", "ICU"]
    },
    CBC: {
        intro: "全血球計數（Complete Blood Count）是臨床最基礎且常見的抽血檢驗之一，用來評估血液中紅血球、白血球與血小板的數量及相關指標。",
        points: [
            "紅血球與血紅素（RBC / Hb）：評估是否貧血或脫水、紅血球增多。",
            "白血球（WBC）與分類：協助判斷體內是否有感染、發炎或血液疾病線索。",
            "血小板（Platelet / PLT）：反映凝血止血初步能力，過低易瘀青或出血。"
        ],
        tips: [
            "單純抽檢 CBC 通常不需空腹，但若同時檢驗血糖或血脂則須依醫囑禁食。",
            "不同性別與年齡的參考區間不同，數值需由醫師配合臨床症狀綜合判讀。"
        ],
        alert: "若檢驗顯示血紅素極低、白血球異常高或低合併發燒，或血小板過低伴隨不明瘀斑、牙齦/鼻腔出血不止，應儘速回診。",
        related: ["HbA1c", "BT", "ER"]
    },
    NPO: {
        intro: "NPO 源自拉丁文 Nil Per Os，意思是「經口禁食」，代表依醫囑暫時不能經由嘴巴吃任何食物、飲水或口服物，常見於手術麻醉前、內視鏡檢查前或吞嚥安全疑慮時。",
        points: [
            "常見原因：降低全身麻醉或鎮靜時胃內容物逆流吸入肺部（吸入性肺炎）的風險。",
            "部分腹部超音波、胃鏡或特定抽血檢查也需要一定時間的空腹準備。"
        ],
        tips: [
            "務必向醫護人員確認「幾點開始禁食、能否喝少量白開水」，以及慢性病藥物（如降血壓藥、血糖藥）當天該照常服用還是暫停。",
            "尤其有使用口服降血糖藥或胰島素者，禁食期間必須特別確認調整方式，避免發生低血糖。"
        ],
        alert: "若在規定禁食時間內誤食或喝水，請務必誠實告知醫護團隊，切勿隱瞞，以免麻醉或檢查時發生嗆咳窒息危險。",
        related: ["BS", "TG", "PRN"]
    },
    PRN: {
        intro: "PRN 源自拉丁文 Pro Re Nata，意指「需要時給予」或「症狀發作時使用」，而不是固定時間每天必吃的常規用藥，常見於止痛藥、退燒藥、止吐藥或急救用藥。",
        points: [
            "給藥前提：僅在出現指定症狀（如發燒、疼痛、失眠、氣喘發作）時使用。",
            "重要限制：必須同時確認每次劑量、兩次之間的最短間隔時間（例如至少間隔 4–6 小時）與每日最高上限。"
        ],
        tips: [
            "領藥時確認藥袋標示的適用症狀與使用限制，避免同時服用成分重複的成藥導致過量。",
            "若需要頻繁使用 PRN 藥物才能壓住症狀，應回診告知醫師評估原本治療是否需調整。"
        ],
        alert: "切勿因症狀未立即緩解就自行加倍劑量或縮短間隔；若出現皮疹、呼吸困難等過敏徵象請立即停藥就醫。",
        related: ["BID", "TID", "QID", "NPO"]
    },
    BID: {
        intro: "BID 源自拉丁文 Bis In Die，代表「每日兩次」的用藥頻次，通常安排在早晚各一次（約間隔 12 小時），或依藥品特性配合早、晚餐前後服用。",
        points: [
            "常見給藥時機：約早上與晚上各 1 次。",
            "實際應飯前、飯後或隨餐服用，需依藥袋指示與藥品性質而定。"
        ],
        tips: [
            "建立固定時間提醒（如刷牙後或早晚餐時）有助穩定體內藥物濃度。",
            "若忘記服藥，切勿在下次直接服用雙倍劑量；應依藥師衛教或接近下次服藥時間原則處理。"
        ],
        alert: "某些長效劑型或心血管、抗凝血藥物對間隔時間較敏感，重複補吃可能造成低血壓或出血風險，有疑問請諮詢藥師。",
        related: ["TID", "QID", "PRN"]
    },
    TID: {
        intro: "TID 源自拉丁文 Ter In Die，代表「每日三次」的用藥頻次，一般常配合早、中、晚三餐時段使用；部分抗生素或特定藥物則可能要求約每 8 小時服用一次。",
        points: [
            "常見給藥時機：早上、中午、晚上各 1 次。",
            "請確認是否需隨餐或飯後服用，以減少腸胃刺激或幫助吸收。"
        ],
        tips: [
            "若生活作息沒有吃早餐習慣，領藥時應主動詢問藥師該如何調整，尤其是隨餐服用的降血糖藥物。",
            "使用抗生素時請依療程按時服完，不要症狀好轉就自行停藥。"
        ],
        alert: "若不吃東西卻照常服用特定餐前/隨餐降血糖藥，容易誘發低血糖，務必確認用藥與進食配合方式。",
        related: ["BID", "QID", "PRN", "BS"]
    },
    QID: {
        intro: "QID 源自拉丁文 Quater In Die，代表「每日四次」的用藥頻次，常見安排為三餐加上睡前，或依醫囑約每 6 小時服用一次。",
        points: [
            "常見給藥時機：早、中、晚及睡前各 1 次。",
            "與每 6 小時一次（Q6H）類似但略有區別：QID 多配合清醒時段四次，Q6H 則可能需要半夜按時服用。"
        ],
        tips: [
            "每日四次用藥較容易漏服中午或睡前那次，可使用分裝藥盒或手機鬧鐘協助記憶。",
            "外用藥膏、眼藥水也常見 QID 標示，每次點藥水若有兩種以上應間隔約 5 分鐘。"
        ],
        alert: "不可將四次劑量合併一次或兩次服用；若因作息難以配合一日四次，可請醫師或藥師評估是否有替代頻次藥物。",
        related: ["BID", "TID", "PRN"]
    },
    ER: {
        intro: "ER（Emergency Room，亦常稱為 ED, Emergency Department）即醫院的急診室／急診部，提供全天候 24 小時的緊急傷病搶救與急性醫療處置。",
        points: [
            "檢傷分類制度：台灣急診依「台灣急診五級檢傷分類標準（TTAS）」評估生命徵象與危急程度，優先搶救最危急病人，而非單純依掛號順序。",
            "第一級為復甦急救、第二級危急、第三級緊急、第四級次緊急、第五級非緊急。"
        ],
        tips: [
            "就醫時若能攜帶健保卡、目前用藥清單、過敏史與近期病歷摘要，有助醫療團隊快速判斷。",
            "非緊急輕症可優先考慮門診或基層診所，將急診資源留給重症傷患。"
        ],
        alert: "遇到胸痛、嚴重呼吸困難、疑似中風症狀（臉歪、單側手腳無力、口齒不清）、大量出血、意識改變或重大外傷，請立即撥打 119 送醫。",
        related: ["ICU", "SpO2", "ECG", "BP"]
    },
    ICU: {
        intro: "ICU（Intensive Care Unit）即加護病房，是專門照護生命徵象不穩定、重大手術後或重症病人的高度監護單位，配置密集的生理監視器與維生設備（如呼吸器、洗腎機等）。",
        points: [
            "照護特色：護病比高、24 小時連續監測心電圖、血壓、血氧與各項器官功能。",
            "常見收治狀況：嚴重敗血症、急性呼吸衰竭、心肌梗塞、腦出血或重大創傷後。"
        ],
        tips: [
            "ICU 病人免疫力較弱且需充分休息，會客通常有固定時段與人數限制，探視前請確實洗手、戴口罩並配合防護規定。",
            "若自身有發燒、感冒或腸胃道感染症狀，應避免進入加護病房探視。"
        ],
        alert: "家屬在病房區留意病人隱私，不隨意拍攝其他床位病人、螢幕數值或醫療人員工作畫面。",
        related: ["ER", "SpO2", "ECG", "EMR"]
    },
    EMR: {
        intro: "EMR（Electronic Medical Record）即電子病歷，將病人的基本資料、診斷、用藥醫囑、檢驗報告、影像與護理紀錄數位化儲存與跨科室調閱，以提升照護效率與用藥安全。",
        points: [
            "法規保護：依台灣《個人資料保護法》第 6 條，病歷、醫療、基因及健康檢查資料屬於「特種個資」，原則上不得任意蒐集、處理或利用。",
            "最小權限原則：僅能基於職務治療與照護需要存取本人負責之病歷，系統通常會留存完整調閱稽核軌跡（Audit Log）。"
        ],
        tips: [
            "離開電腦或工作車前務必鎖定螢幕（如 Windows 鍵 + L），不與他人共用帳號密碼。",
            "嚴禁因好奇查詢親友、同事或公眾人物病歷，也不可將螢幕上的病人資料拍照透過私人通訊軟體傳送。",
            "遇可疑登入提醒或釣魚郵件索取院內帳密時，立即向資訊室查證通報。"
        ],
        alert: "醫療資料外洩不僅侵害病人隱私與信任，更涉及法律責任與院內懲處；守護病歷安全就是守護病人權益。",
        related: ["ICU", "ER"],
        tool: { tab: "sec", label: "前往資安衛教專區" }
    }
};
// 新增名詞的詳細說明（只有簡介）
DETAILS["GCS"] = { intro: "由睜眼、語言與運動三項反應評分，用來評估並追蹤意識狀態。" };
DETAILS["HDL-C"] = { intro: "常稱為「好的膽固醇」，可協助將周邊膽固醇運回肝臟代謝。" };
DETAILS["eGFR"] = { intro: "依肌酸酐、年齡與性別等估算腎臟過濾功能，單位為 mL/min/1.73m²。" };
DETAILS["CXR"] = { intro: "以少量游離輻射取得胸腔影像。懷孕或可能懷孕者應事先告知。" };
DETAILS["CT"] = { intro: "掃描速度快，常用於急症評估。部分檢查需注射顯影劑，應告知過敏史與腎功能狀況。" };
DETAILS["MRI"] = { intro: "軟組織解析度佳。體內有心律調節器或金屬植入物者必須事先告知。" };
DETAILS["QD"] = { intro: "許多用藥安全單位將 QD 列為不建議使用的縮寫，以避免給藥錯誤。" };
DETAILS["AC"] = { intro: "表示於進餐前執行，實際間隔時間依醫囑或藥袋指示。" };
DETAILS["PC"] = { intro: "表示於進餐後執行，實際間隔時間依醫囑或藥袋指示。" };
DETAILS["HS"] = { intro: "HS 可能與其他寫法混淆，書寫醫囑時以中文寫明較安全。" };
DETAILS["STAT"] = { intro: "用於緊急情況的檢查、給藥或處置。" };
DETAILS["PO"] = { intro: "藥品由口服用；能否磨粉或剝半應先詢問藥師。" };
DETAILS["IV"] = { intro: "作用快，須由醫事人員執行，並觀察注射部位與過敏反應。" };
DETAILS["OPD"] = { intro: "提供初診、複診與追蹤等服務。" };
DETAILS["OR"] = { intro: "需嚴格無菌管制，術前會多次核對病人身分、部位與術式。" };
// 第二批新增名詞的詳細說明
DETAILS["BH"] = { intro: "用於計算 BMI 與部分藥物劑量。" };
DETAILS["BW"] = { intro: "用於計算 BMI、藥物劑量與監測體液變化。" };
DETAILS["AST"] = { intro: "又稱 GOT。肝臟、心肌與肌肉受損時可能上升。" };
DETAILS["ALT"] = { intro: "又稱 GPT。主要用於評估肝細胞是否受損。" };
DETAILS["BUN"] = { intro: "評估腎功能的指標之一，也受脫水與蛋白質攝取影響。" };
DETAILS["Cr"] = { intro: "肌肉代謝產物，由腎臟排出，是評估腎功能的常用指標。" };
DETAILS["TC"] = { intro: "血液中各類膽固醇的總量，需與 LDL-C、HDL-C 一併判讀。" };
DETAILS["CRP"] = { intro: "由肝臟製造的急性期蛋白，參考值依檢驗方法而異。" };
DETAILS["WBC"] = { intro: "免疫細胞，數值異常可能與感染、發炎或血液疾病有關。" };
DETAILS["Hb"] = { intro: "紅血球中攜帶氧氣的蛋白質，偏低表示可能貧血。" };
DETAILS["PLT"] = { intro: "參與止血與凝血，過低時出血風險增加。" };
DETAILS["IM"] = { intro: "常見部位包括上臂三角肌與臀部，須由醫事人員執行。" };
DETAILS["SC"] = { intro: "常用於胰島素等藥物。SC 容易被誤讀，許多用藥安全單位建議直接寫明途徑。" };
DETAILS["DNR"] = { intro: "病人臨終時不進行急救的決定，不代表停止一般照護。" };
DETAILS["NICU"] = { intro: "提供持續監測與呼吸、營養等支持。" };
const $ = id => document.getElementById(id);
let activeTab = "terms";
let pendingFocus = null;
function getCat(id) {
    return Object.keys(CATS).find(c => CATS[c] && CATS[c].includes(id)) || "醫療詞彙";
}
function renderCats() {
    $("cats").innerHTML = Object.keys(CATS).map(c => `<button type="button" class="cat" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
}
$("cats").onclick = e => {
    const btn = e.target.closest(".cat");
    if (!btn) return;
    cat = btn.dataset.cat;
    $("cats").querySelectorAll(".cat").forEach(b => b.setAttribute("aria-pressed", b === btn));
    render();
};
function renderHot() {
    $("hot-list").innerHTML = HOT.map((w, i) => `<button type="button" class="chip" data-hot="${w}" aria-pressed="false" style="--i:${i}">${w}</button>`).join("");
    $("hot-list").onclick = e => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        const word = btn.dataset.hot;
        const q = $("q");
        q.value = q.value.trim().toLowerCase() === word.toLowerCase() ? "" : word;
        cat = "全部";
        renderCats();
        render();
        q.focus();
    };
}
function syncHot(k) {
    $("hot-list").querySelectorAll(".chip").forEach(btn => {
        btn.setAttribute("aria-pressed", k !== "" && btn.dataset.hot.toLowerCase() === k);
    });
}
function render() {
    const k = $("q").value.trim().toLowerCase();
    syncHot(k);
    const r = T.filter(x => (!CATS[cat] || CATS[cat].includes(x[0])) && x.join(" ").toLowerCase().includes(k));
    $("list").innerHTML = r.length ? r.map((x, i) => `<a class="term" href="#term/${encodeURIComponent(x[0])}" style="--i:${Math.min(i, 12)}"><span class="abbr">${x[0]}</span><span class="term-body"><b>${x[2]}</b><small>${x[1]}</small><span class="term-summary">${x[3]}</span></span><span class="term-arrow" aria-hidden="true">›</span></a>`).join("") : `<p class="empty">查無結果，請改用其他關鍵字，或切換到「全部」分類。</p>`;
}
function switchTab(tabId) {
    activeTab = tabId;
    $("detail").hidden = true;
    document.querySelectorAll("[role=tab]").forEach(o => {
        const match = o.dataset.t === tabId;
        o.setAttribute("aria-selected", match);
        $(o.dataset.t).hidden = !match;
    });
}
function renderDetail(id) {
    const idx = T.findIndex(x => x[0].toLowerCase() === id.toLowerCase());
    if (idx === -1) {
        $("detail").innerHTML = `
            <div class="detail-top">
                <button type="button" class="back-btn" id="back-list">← 返回名詞列表</button>
            </div>
            <div class="box">
                <h2>找不到此名詞</h2>
                <p class="detail-text">您查詢的名詞不存在或連結已失效，請返回名詞列表重新搜尋。</p>
            </div>`;
        $("back-list").onclick = () => {
            activeTab = "terms";
            location.hash = "";
        };
        return;
    }
    const item = T[idx];
    const [abbr, en, zh, summary] = item;
    const d = DETAILS[abbr];
    const prev = idx > 0 ? T[idx - 1] : null;
    const next = idx < T.length - 1 ? T[idx + 1] : null;
    const relHtml = (d.related || []).map(rid => {
        const rt = T.find(x => x[0] === rid);
        return rt ? `<a class="related-chip" href="#term/${encodeURIComponent(rt[0])}"><b>${rt[0]}</b> ${rt[2]}</a>` : "";
    }).join("");
    const toolHtml = d.tool ? `<div class="detail-tool"><button type="button" class="detail-tool-btn" id="detail-tool-btn">${d.tool.label} →</button></div>` : "";
    $("detail").innerHTML = `
        <div class="detail-top">
            <button type="button" class="back-btn" id="back-list">← 返回名詞列表</button>
            <span class="detail-cat">${getCat(abbr)}</span>
        </div>
        <div class="box detail-hero">
            <span class="detail-abbr">${abbr}</span>
            <h2 id="detail-title" tabindex="-1">${zh}</h2>
            <p class="detail-en">${en}</p>
            <p class="detail-lead">${summary}</p>
            ${toolHtml}
        </div>
        <div class="box">
            <h2>名詞說明</h2>
            <p class="detail-text">${d.intro}</p>
        </div>
        ${d.points ? `<div class="box">
            <h2>參考數值與重點</h2>
            <ul>${d.points.map(p => `<li>${p}</li>`).join("")}</ul>
        </div>` : ""}
        ${d.tips ? `<div class="box">
            <h2>量測與實務提醒</h2>
            <ul>${d.tips.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>` : ""}
        ${d.alert ? `<div class="box detail-alert">
            <h2>何時需特別留意</h2>
            <p class="detail-text">${d.alert}</p>
        </div>` : ""}
        ${relHtml ? `<div class="box"><h2>相關名詞</h2><div class="related-list">${relHtml}</div></div>` : ""}
        <nav class="detail-nav" aria-label="前後名詞切換">
            ${prev ? `<a class="nav-prev" href="#term/${encodeURIComponent(prev[0])}"><small>← 上一個名詞</small><strong>${prev[0]}</strong> ${prev[2]}</a>` : ""}
            ${next ? `<a class="nav-next" href="#term/${encodeURIComponent(next[0])}"><small>下一個名詞 →</small><strong>${next[0]}</strong> ${next[2]}</a>` : ""}
        </nav>
        <small>內容僅供衛教與臨床溝通參考，實際診斷、用藥調整與治療請遵循醫師與醫療團隊指示。</small>`;
    $("back-list").onclick = () => {
        activeTab = "terms";
        location.hash = "";
    };
    if (d.tool) {
        $("detail-tool-btn").onclick = () => {
            activeTab = d.tool.tab;
            pendingFocus = d.tool.focus || null;
            location.hash = "";
        };
    }
    document.title = `${abbr} ${zh}｜醫療名詞與資安衛教小幫手`;
}
function openRoute() {
    const m = location.hash.match(/^#term\/(.+)$/i);
    if (m) {
        const id = decodeURIComponent(m[1]);
        document.querySelectorAll("[role=tab]").forEach(o => {
            const isTerms = o.dataset.t === "terms";
            o.setAttribute("aria-selected", isTerms);
            $(o.dataset.t).hidden = true;
        });
        $("detail").hidden = true;
        renderDetail(id);
        void $("detail").offsetWidth;
        $("detail").hidden = false;
        window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    } else {
        document.title = "醫療名詞與資安衛教小幫手";
        switchTab(activeTab);
        if (pendingFocus && $(pendingFocus)) {
            $(pendingFocus).focus();
            pendingFocus = null;
        }
    }
}
renderHot();
renderCats();
$("q").oninput = render; render();
document.querySelectorAll("[role=tab]").forEach(b => b.onclick = () => {
    activeTab = b.dataset.t;
    if (/^#term\//i.test(location.hash)) {
        location.hash = "";
    } else {
        switchTab(activeTab);
    }
});
window.addEventListener("hashchange", openRoute);
openRoute();
function show(el, text, c) {
    const changed = el.textContent !== text;
    el.textContent = text;
    el.style.color = c ? `var(--${c})` : "";
    if (changed && text) {
        el.classList.remove("pop");
        void el.offsetWidth;
        el.classList.add("pop");
    }
}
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

const root = document.documentElement;
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { }
function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : darkQuery.matches;
}
function labelTheme() {
    const dark = isDark();
    $("theme").classList.toggle("is-dark", dark);
    $("theme").setAttribute("aria-label", dark ? "切換成淺色模式" : "切換成深色模式");
}
if (saved === "dark" || saved === "light") root.dataset.theme = saved;
labelTheme();
darkQuery.addEventListener("change", labelTheme);
$("theme").onclick = () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { }
    labelTheme();
};
// 釣魚信辨識練習
function updateMail(note) {
    const n = $("mail").querySelectorAll(".found").length;
    show($("mail-result"), `已找到 ${n} / 4${note ? "。" + note : ""}${n === 4 ? " 全部找到了！" : ""}`, n === 4 ? "ok" : "");
}
$("mail").onclick = e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    btn.classList.add(btn.dataset.bad ? "found" : "safe");
    updateMail(btn.dataset.bad || btn.dataset.ok);
};
$("mail-reset").onclick = () => {
    $("mail").querySelectorAll("button").forEach(b => b.classList.remove("found", "safe"));
    updateMail("");
};