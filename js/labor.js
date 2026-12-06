import {
    createPerson,
    createFractionPerson
} from "./pictogram.js";

// 労働データ
let laborData = {
    working: 55.4,
    notWorking: 44.6,
    colors: {
        text: {
            working: "#7A5195",
            notWorking: "#777777"
        },
        pictogram: {
            working: "#9B78B1",
            notWorking: "#D9D9D9"
        }
    }
};

// 労働の描画
export let renderLabor = () => {

    const title = document.getElementById("viz-title");
    const subtitle = document.getElementById("viz-subtitle");
    const summary = document.getElementById("viz-summary");
    const container = document.getElementById("pictogram-grid");
    const note = document.getElementById("viz-note");

    if (!container) return;

    // タイトル
    title.textContent = "日本の労働状況";
    subtitle.textContent = "仕事についている人の割合";

    // 数値
    summary.innerHTML = `
    <div>
        <p class="text-sm font-medium" style="color:${laborData.colors.text.working}">
            仕事についている人
        </p>
        <p class="text-2xl font-bold" style="color:${laborData.colors.text.working}">
            ${laborData.working}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${laborData.working}%</p>
    </div>

    <div class="text-right">
        <p class="text-sm font-medium" style="color:${laborData.colors.text.notWorking}">
            それ以外
        </p>
        <p class="text-2xl font-bold" style="color:${laborData.colors.text.notWorking}">
            ${laborData.notWorking}<span class="text-sm">人</span>
        </p>
        <p class="text-xs text-gray-500">${laborData.notWorking}%</p>
    </div>
`;


    // ピクトグラム
    let html = [];

    // 仕事についている人：整数部分
    for (let i = 0; i < Math.floor(laborData.working); i++) {
        html.push(createPerson(laborData.colors.pictogram.working));
    }

    // 端数部分
    let fraction = laborData.working % 1;

    if (fraction > 0) {
        html.push(
            createFractionPerson(
                fraction,
                laborData.colors.pictogram.working,
                laborData.colors.pictogram.notWorking
            )
        );
    }

    // それ以外：整数部分
    for (let i = 0; i < Math.floor(laborData.notWorking); i++) {
        html.push(createPerson(laborData.colors.pictogram.notWorking));
    }

    container.innerHTML = html.join("");

    container.setAttribute(
        "aria-label",
        "100人のピクトグラム。仕事についている人55.4人、それ以外44.6人"
    );

    note.textContent = "※ 100人に換算した構成比を表しています。";
};
