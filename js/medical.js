
import { createPerson, createFractionPerson } from "./pictogram.js";

// 医療データ
let medicalData = {
    outpatient: 40.9,
    notOutpatient: 59.1,
    colors: {
        text: {
            outpatient: "#2878A8",
            notOutpatient: "#777777"
        },
        pictogram: {
            outpatient: "#579BC2",
            notOutpatient: "#D9D9D9"
        }
    }
};

// 医療の描画
export let renderMedical = () => {

    const title = document.getElementById("viz-title");
    const subtitle = document.getElementById("viz-subtitle");
    const summary = document.getElementById("viz-summary");
    const container = document.getElementById("pictogram-grid");
    const note = document.getElementById("viz-note");

    if (!container) return;

    // タイトル
    title.textContent = "日本の医療状況";
    subtitle.textContent = "通院している人の割合";

    // 数値
    summary.innerHTML = `
    <div>
        <p class="text-sm font-medium" style="color:${medicalData.colors.text.outpatient}">
            通院している人
        </p>
        <p class="text-2xl font-bold" style="color:${medicalData.colors.text.outpatient}">
            ${medicalData.outpatient}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${medicalData.outpatient}%</p>
    </div>

    <div class="text-right">
        <p class="text-sm font-medium" style="color:${medicalData.colors.text.notOutpatient}">
            それ以外
        </p>
        <p class="text-2xl font-bold" style="color:${medicalData.colors.text.notOutpatient}">
            ${medicalData.notOutpatient}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${medicalData.notOutpatient}%</p>
    </div>
`;

    // ピクトグラム
    let html = [];

    // 通院している人：整数部分
    for (let i = 0; i < Math.floor(medicalData.outpatient); i++) {
        html.push(createPerson(medicalData.colors.pictogram.outpatient));
    }

    // 端数部分
    let fraction = medicalData.outpatient % 1;

    if (fraction > 0) {
        html.push(
            createFractionPerson(
                fraction,
                medicalData.colors.pictogram.outpatient,
                medicalData.colors.pictogram.notOutpatient
            )
        );
    }

    // それ以外：整数部分
    for (let i = 0; i < Math.floor(medicalData.notOutpatient); i++) {
        html.push(createPerson(medicalData.colors.pictogram.notOutpatient));
    }

    container.innerHTML = html.join("");

    container.setAttribute(
        "aria-label",
        "100人のピクトグラム。通院している人40.9人、それ以外59.1人"
    );

    note.textContent = "※ 100人に換算した構成比を表しています。";
};
