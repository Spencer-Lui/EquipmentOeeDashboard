
import './style.css';
import type { WphInput } from './types/wph';
import { calculateWph } from './services/wphCalculator';

// // 定義 WPH 計算的輸入資料
// interface WphInput {
//     wafersPerFoup: number;
//     intervals: number[];
// }

// // 計算結果的資料結構
// interface WphResult {
//     totalFoups: number;
//     totalWafers: number;
//     totalSeconds: number;
//     averageSeconds: number;
//     wph: number;
// }

// 初始模擬資料
let foupTimes: number[] = [490, 492, 474, 478, 464];

// 取得 HTML 元素
const form = document.querySelector<HTMLFormElement>('#wphForm')!;
const container = document.querySelector<HTMLDivElement>('#foupContainer')!;
const addButton = document.querySelector<HTMLButtonElement>('#addFoup')!;

// 計算 WPH
// function calculateWph(input: WphInput): WphResult {

//     if (!Number.isInteger(input.wafersPerFoup) ||
//         input.wafersPerFoup < 1 ||
//         input.wafersPerFoup > 25 ||
//         input.intervals.length === 0 ||
//         input.intervals.some(t => !Number.isFinite(t) || t <= 0)) {
//         throw new Error('Invalid input');
//     }

//     const totalSeconds = input.intervals.reduce(
//         (sum, seconds) => sum + seconds,
//         0
//     );

//     const totalFoups = input.intervals.length;
//     const totalWafers = totalFoups * input.wafersPerFoup;

//     return {
//         totalFoups,
//         totalWafers,
//         totalSeconds,
//         averageSeconds: totalSeconds / totalFoups,
//         wph: totalWafers * 3600 / totalSeconds
//     };
// }

// 產生 FOUP 輸入欄位
function renderFoups(): void {

    container.innerHTML = '';

    foupTimes.forEach((time, index) => {

        const row = document.createElement('div');
        row.className = 'foup-row';

        const label = document.createElement('label');
        label.textContent = `FOUP ${index + 1}`;

        const input = document.createElement('input');
        input.type = 'number';
        input.min = '0.01';
        input.step = 'any';
        input.value = String(time);
        input.className = 'foup-time';

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove-btn';

        input.addEventListener('input', () => {
            foupTimes[index] = input.value.trim() === ''
                ? NaN
                : Number(input.value);
        });

        removeButton.addEventListener('click', () => {
            if (foupTimes.length <= 1) return;

            foupTimes.splice(index, 1);
            renderFoups();
        });

        row.append(label, input, removeButton);
        container.appendChild(row);
    });
}

// 新增 FOUP
addButton.addEventListener('click', () => {
    foupTimes.push(480);
    renderFoups();
});

// 計算按鈕
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const wafersInput =
        document.querySelector<HTMLInputElement>('#wafers')!;

    const error =
        document.querySelector<HTMLParagraphElement>('#error')!;

    try {
        const input: WphInput = {
            wafersPerFoup: wafersInput.value.trim() === ''
                ? NaN
                : Number(wafersInput.value),
            intervals: foupTimes
        };

        const result = calculateWph(input);

        document.querySelector('#totalFoups')!.textContent =
            String(result.totalFoups);

        document.querySelector('#totalWafers')!.textContent =
            String(result.totalWafers);

        document.querySelector('#totalTime')!.textContent =
            `${result.totalSeconds.toFixed(1)} sec`;

        document.querySelector('#averageTime')!.textContent =
            `${result.averageSeconds.toFixed(1)} sec`;

        document.querySelector('#result')!.textContent =
            `WPH: ${result.wph.toFixed(2)}`;

        error.textContent = '';

    } catch {
        error.textContent = 'Please enter valid values.';
    }
});

// 初始化畫面
renderFoups();
