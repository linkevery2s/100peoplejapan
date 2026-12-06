
import {
    createPerson,
    createFractionPerson
} from "./pictogram.js";

// 健康データ
let healthData = {
    stress: 44.8,
    notStress: 55.2,
    colors: {
        text: {
            stress: "#C06B54",
            notStress: "#777777"
        },
        pictogram: {
            stress: "#B8897B",
            notStress: "#D9D9D9"
        }
    }
};

// 健康の描画
export let renderHealth = () => {

    const title = document.getElementById("viz-title");
    const subtitle = document.getElementById("viz-subtitle");
    const summary = document.getElementById("viz-summary");
    const container = document.getElementById("pictogram-grid");
    const note = document.getElementById("viz-note");

    if (!container) return;

    // タイトル
    title.textContent = "日本の健康状態";
    subtitle.textContent = "日常生活で悩みやストレスを感じている人の割合";

    // 数値
    summary.innerHTML = `
        <div>
            <p class="text-sm font-medium" style="color:${healthData.colors.text.stress}">
                悩みやストレスを感じている人
            </p>
            <p class="text-2xl font-bold" style="color:${healthData.colors.text.stress}">
                ${healthData.stress}<span class="text-sm">人</span>
            </p>
            <p class="text-xs text-gray-500">${healthData.stress}%</p>
        </div>

        <div class="text-right">
            <p class="text-sm font-medium" style="color:${healthData.colors.text.notStress}">
                それ以外
            </p>
            <p class="text-2xl font-bold" style="color:${healthData.colors.text.notStress}">
                ${healthData.notStress}<span class="text-sm">人</span>
            </p>
            <p class="text-xs text-gray-500">${healthData.notStress}%</p>
        </div>
    `;

    // ピクトグラム
    let html = [];

    // 悩みやストレスを感じている人：整数部分
    for (let i = 0; i < Math.floor(healthData.stress); i++) {
        html.push(createPerson(healthData.colors.pictogram.stress));
    }

    // 端数部分：0.8人分
    let fraction = healthData.stress % 1;

    if (fraction > 0) {
        html.push(
            createFractionPerson(
                fraction,
                healthData.colors.pictogram.stress,
                healthData.colors.pictogram.notStress
            )
        );
    }

    // それ以外：整数部分
    for (let i = 0; i < Math.floor(healthData.notStress); i++) {
        html.push(createPerson(healthData.colors.pictogram.notStress));
    }

    container.innerHTML = html.join("");

    container.setAttribute(
        "aria-label",
        "100人のピクトグラム。悩みやストレスを感じている人44.8人、それ以外55.2人"
    );

    note.textContent = "※12歳以上を対象とした割合です。100人に換算した構成比を表しています。";
};
