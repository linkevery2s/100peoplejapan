import { renderPopulation } from "./population.js";
import { renderLabor } from "./labor.js";
import { renderHealth } from "./health.js";
import { renderMedical } from "./medical.js";
import { renderLife } from "./life.js";
import { renderOther } from "./other.js";

// ピクトグラムの登場アニメーション
let animatePictograms = () => {

    let container = document.getElementById("pictogram-grid");

    if (!container) return;

    let pictograms = container.children;

    Array.from(pictograms).forEach((pictogram, index) => {

        pictogram.classList.remove("pictogram-pop");

        pictogram.style.animationDelay = `${index * 20}ms`;

        // アニメーションを再実行
        void pictogram.offsetWidth;

        pictogram.classList.add("pictogram-pop");

    });

};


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
            animatePictograms();
        }

        else if (category === "労働") {
            renderLabor();
            animatePictograms();
        }

        else if (category === "健康") {
            renderHealth();
            animatePictograms();
        }

        else if (category === "医療") {
            renderMedical();
            animatePictograms();
        }

        else if (category === "生活") {
            renderLife();
            animatePictograms();
        }

        else if (category === "その他") {
            renderOther();
        }

        else{}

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
animatePictograms();



// モーダルを開く
let modalOpenButtons = document.querySelectorAll("[data-modal-open]");

modalOpenButtons.forEach((button) => {

    button.addEventListener("click", () => {

        let modalId = button.dataset.modalOpen;
        let modal = document.getElementById(modalId);

        if (!modal) return;

        modal.classList.remove("hidden");
        modal.classList.add("flex");

    });

});

// モーダルを閉じる
let modalCloseButtons = document.querySelectorAll("[data-modal-close]");

modalCloseButtons.forEach((button) => {

    button.addEventListener("click", () => {

        let modal = button.closest('[role="dialog"]');

        if (!modal) return;

        modal.classList.add("hidden");
        modal.classList.remove("flex");

    });

});

// 背景部分をクリックして閉じる
let modals = document.querySelectorAll('[role="dialog"]');

modals.forEach((modal) => {

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        }

    });

});

// Escキーで閉じる
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modals.forEach((modal) => {
            modal.classList.add("hidden");
            modal.classList.remove("flex");
        });

    }

});
