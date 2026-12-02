import {
    createPerson,
    createMixedPerson
} from "./pictogram.js";

// 人口データ
let populationData = {
    male: 48.7,
    female: 51.3,
    colors: {
        male: "#3986C8",
        female: "#D66A85"
    }
};

// 人口の描画
export let renderPopulation = () => {

    let title = document.getElementById("viz-title");
    let subtitle = document.getElementById("viz-subtitle");
    let summary = document.getElementById("viz-summary");
    let container = document.getElementById("pictogram-grid");
    let note = document.getElementById("viz-note");

    if (!container) return;

    // タイトル
    title.textContent = "日本の人口構成";
    subtitle.textContent = "男女別の割合";

    // 数値
    summary.innerHTML = `
        <div>
            <p class="text-sm text-blue-600 font-medium">男性</p>
            <p class="text-2xl font-bold text-blue-600">
                ${populationData.male}<span class="text-sm">人</span>
            </p>
            <p class="text-xs text-gray-500">${populationData.male}%</p>
        </div>

        <div class="text-right">
            <p class="text-sm text-pink-600 font-medium">女性</p>
            <p class="text-2xl font-bold text-pink-600">
                ${populationData.female}<span class="text-sm">人</span>
            </p>
            <p class="text-xs text-gray-500">${populationData.female}%</p>
        </div>
    `;

    // ピクトグラム
    let html = [];

    for (let i = 0; i < Math.floor(populationData.male); i++) {
        html.push(createPerson(populationData.colors.male));
    }

    html.push(
        createMixedPerson(
            populationData.colors.male,
            populationData.colors.female
        )
    );
    for (let i = 0; i < Math.floor(populationData.female); i++) {
        html.push(createPerson(populationData.colors.female));
    }

    container.innerHTML = html.join("");

    container.setAttribute(
        "aria-label",
        "100人のピクトグラム。男性48.7人、女性51.3人"
    );

    note.textContent = "※ 100人に換算した構成比を表しています。";
};