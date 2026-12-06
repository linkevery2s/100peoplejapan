
export const renderOther = () => {

    // タイトル
    document.getElementById("viz-title").textContent = "日本の1日";

    // サブタイトル
    document.getElementById("viz-subtitle").textContent =
        "数字で見る、日本で起きていること。";

    // 数値表示
    const summary = document.getElementById("viz-summary");

    summary.className = "mb-4";

    summary.innerHTML = `
        <div class="grid grid-cols-2 gap-3">

            <div class="rounded-xl bg-sky-50 p-4">
                <p class="text-sm font-medium text-sky-700">出生</p>
                <p class="mt-1 text-2xl font-bold text-sky-800 whitespace-nowrap">
                    1,839<span class="text-sm ml-1">人</span>
                </p>
                <p class="mt-1 text-xs text-gray-500">1日あたり</p>
            </div>

            <div class="rounded-xl bg-rose-50 p-4">
                <p class="text-sm font-medium text-rose-700">死亡</p>
                <p class="mt-1 text-2xl font-bold text-rose-800 whitespace-nowrap">
                    4,355<span class="text-sm ml-1">人</span>
                </p>
                <p class="mt-1 text-xs text-gray-500">1日あたり</p>
            </div>

            <div class="rounded-xl bg-emerald-50 p-4">
                <p class="text-sm font-medium text-emerald-700">結婚</p>
                <p class="mt-1 text-2xl font-bold text-emerald-800 whitespace-nowrap">
                    1,340<span class="text-sm ml-1">組</span>
                </p>
                <p class="mt-1 text-xs text-gray-500">1日あたり</p>
            </div>

            <div class="rounded-xl bg-violet-50 p-4">
                <p class="text-sm font-medium text-violet-700">離婚</p>
                <p class="mt-1 text-2xl font-bold text-violet-800 whitespace-nowrap">
                    491<span class="text-sm ml-1">組</span>
                </p>
                <p class="mt-1 text-xs text-gray-500">1日あたり</p>
            </div>

        </div>
    `;

    // ピクトグラムを非表示
    document.getElementById("pictogram-grid").innerHTML = "";

    // 注釈
    document.getElementById("viz-note").textContent =
        "※ 厚生労働省資料に掲載された統計値。各項目の対象年は異なります。";

};
