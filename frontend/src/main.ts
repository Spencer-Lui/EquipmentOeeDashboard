import './style.css';

interface WphInput {
    wafersPerFoup: number;
    intervals: number[];
}

function calculateWph(input: WphInput): number {

    if (!Number.isInteger(input.wafersPerFoup) ||
        input.wafersPerFoup <= 0 ||
        input.intervals.length === 0 ||
        input.intervals.some(t => !Number.isFinite(t) || t <= 0)) {
        throw new Error('Invalid input');
    }

    const totalSeconds = input.intervals.reduce(
        (sum, seconds) => sum + seconds,
        0
    );

    const totalWafers =
        input.wafersPerFoup * input.intervals.length;

    return totalWafers * 3600 / totalSeconds;
}

const form = document.querySelector<HTMLFormElement>(
    '#wphForm'
)!;

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const wafersInput =
        document.querySelector<HTMLInputElement>('#wafers')!;

    const timesInput =
        document.querySelector<HTMLTextAreaElement>('#times')!;

    const result =
        document.querySelector<HTMLParagraphElement>('#result')!;

    const error =
        document.querySelector<HTMLParagraphElement>('#error')!;

    try {
        const rawTimes = timesInput.value.trim();

        const intervals = rawTimes
            ? rawTimes.split(/[\s,]+/).map(Number)
            : [];

        const input: WphInput = {
            wafersPerFoup: Number(wafersInput.value),
            intervals
        };

        const wph = calculateWph(input);

        result.textContent = `WPH: ${wph.toFixed(2)}`;
        error.textContent = '';
    } catch {
        result.textContent = 'WPH: --';
        error.textContent = 'Please enter valid values.';
    }
});