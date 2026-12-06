
import { createPerson, createFractionPerson } from "./pictogram.js";

// 福祉・年金データ
let lifeData = {
    pension: 28.1,
    notPension: 71.9,
    colors: {
        text: {
            pension: "#28736F",
            notPension: "#777777"
        },
        pictogram: {
            pension: "#368F8B",
            notPension: "#D9D9D9"
        }
    }
};

// 生活の描画
export let renderLife = () => {

    const title = document.getElementById("viz-title");
    const subtitle = document.getElementById("viz-subtitle");
    const summary = document.getElementById("viz-summary");
    const container = document.getElementById("pictogram-grid");
    const note = document.getElementById("viz-note");

    if (!container) return;

    // タイトル
    title.textContent = "福祉・年金";
    subtitle.textContent = "老齢年金を受給している人の割合";

    // 数値
    summary.innerHTML = `
    <div>
        <p class="text-sm font-medium" style="color:${lifeData.colors.text.pension}">
            老齢年金受給者
        </p>
        <p class="text-2xl font-bold" style="color:${lifeData.colors.text.pension}">
            ${lifeData.pension}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${lifeData.pension}%</p>
    </div>

    <div class="text-right">
        <p class="text-sm font-medium" style="color:${lifeData.colors.text.notPension}">
            それ以外
        </p>
        <p class="text-2xl font-bold" style="color:${lifeData.colors.text.notPension}">
            ${lifeData.notPension}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${lifeData.notPension}%</p>
    </div>
`;

    // ピクトグラム
    let html = [];

    // 老齢年金受給者：整数部分
    for (let i = 0; i < Math.floor(lifeData.pension); i++) {
        html.push(createPerson(lifeData.colors.pictogram.pension));
    }

    // 端数部分
    let fraction = lifeData.pension % 1;

    if (fraction > 0) {
        html.push(
            createFractionPerson(
                fraction,
                lifeData.colors.pictogram.pension,
                lifeData.colors.pictogram.notPension
            )
        );
    }

    // それ以外：整数部分
    for (let i = 0; i < Math.floor(lifeData.notPension); i++) {
        html.push(createPerson(lifeData.colors.pictogram.notPension));
    }

    container.innerHTML = html.join("");

    container.setAttribute(
        "aria-label",
        "100人のピクトグラム。老齢年金受給者28.1人、それ以外71.9人"
    );

    note.textContent = "※ 100人に換算した構成比を表しています。";
};
