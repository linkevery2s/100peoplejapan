// 人型ピクトグラム
export const createPerson = (color) => {
    return `
        <svg
            viewBox="0 0 40 48"
            class="w-full h-auto"
            aria-hidden="true"
            focusable="false"
        >
            <circle
                cx="20"
                cy="9"
                r="7"
                fill="${color}"
            />

            <path
                d="M7 46
                   L7 32
                   C7 23 12 19 20 19
                   C28 19 33 23 33 32
                   L33 46 Z"
                fill="${color}"
            />
        </svg>
    `;
};

// 2色で割合を表現するピクトグラム
export const createMixedPerson = (maleColor, femaleColor) => {
    return `
        <svg
            viewBox="0 0 40 48"
            class="w-full h-auto"
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <linearGradient
                    id="mixed-person"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                >
                    <stop offset="70%" stop-color="${maleColor}" />
                    <stop offset="70%" stop-color="${femaleColor}" />
                    <stop offset="100%" stop-color="${femaleColor}" />
                </linearGradient>
            </defs>

            <circle
                cx="20"
                cy="9"
                r="7"
                fill="url(#mixed-person)"
            />

            <path
                d="M7 46
                   L7 32
                   C7 23 12 19 20 19
                   C28 19 33 23 33 32
                   L33 46 Z"
                fill="url(#mixed-person)"
            />
        </svg>
    `;
};


// 2色で割合を表現する人型ピクトグラム
export const createFractionPerson = (fraction, color1, color2) => {
    const gradientId = `fraction-gradient-${Math.random().toString(36).slice(2)}`;

    return `
        <svg
            viewBox="0 0 40 48"
            class="w-full h-auto"
            aria-hidden="true"
            focusable="false"
        >
            <defs>
                <linearGradient
                    id="${gradientId}"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                >
                    <stop offset="${fraction * 100}%" stop-color="${color1}" />
                    <stop offset="${fraction * 100}%" stop-color="${color2}" />
                    <stop offset="100%" stop-color="${color2}" />
                </linearGradient>
            </defs>

            <circle
                cx="20"
                cy="9"
                r="7"
                fill="url(#${gradientId})"
            />

            <path
                d="M7 46
                   L7 32
                   C7 23 12 19 20 19
                   C28 19 33 23 33 32
                   L33 46 Z"
                fill="url(#${gradientId})"
            />
        </svg>
    `;
};

