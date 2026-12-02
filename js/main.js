import { renderPopulation } from "./population.js";
import { renderLabor } from "./labor.js";

// カテゴリボタン
let categoryCards = document.querySelectorAll(".category-card");

// カテゴリ切り替え
categoryCards.forEach((card) => {

    card.addEventListener("click", () => {

        let category = card.dataset.category;

        // 選択状態をリセット
        categoryCards.forEach((item) => {
            item.classList.remove(
                "ring-4",
                "ring-offset-2",
                "ring-teal-500"
            );
        });

        // 選択したカテゴリを強調
        card.classList.add(
            "ring-4",
            "ring-offset-2",
            "ring-teal-500"
        );

        // カテゴリごとの描画
        if (category === "人口") {
            renderPopulation();
        }

        if (category === "労働") {
            renderLabor();
        }

    });

});

// 初期表示：人口
let populationCard = document.querySelector('[data-category="人口"]');

populationCard?.classList.add(
    "ring-4",
    "ring-offset-2",
    "ring-teal-500"
);

renderPopulation();
