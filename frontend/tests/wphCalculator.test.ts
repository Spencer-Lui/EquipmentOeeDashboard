
import { calculateWph } from '../src/services/wphCalculator.js';

// 簡單的測試驗證函式
function assertEqual(
    actual: number,
    expected: number,
    testName: string
): void {
    if (Math.abs(actual - expected) > 0.000001) {
        throw new Error(
            `${testName}: expected ${expected}, got ${actual}`
        );
    }

    console.log(`PASS: ${testName}`);
}

// 測試 1：正常計算
const result = calculateWph({
    wafersPerFoup: 25,
    intervals: [490, 492, 474, 478, 464]
});

assertEqual(result.totalFoups, 5, 'Total FOUPs');
assertEqual(result.totalWafers, 125, 'Total Wafers');
assertEqual(result.totalSeconds, 2398, 'Total Seconds');
assertEqual(result.averageSeconds, 479.6, 'Average Seconds');
assertEqual(
    result.wph,
    125 * 3600 / 2398,
    'WPH calculation'
);

// 測試 2：無效片數
let invalidInputRejected = false;

try {
    calculateWph({
        wafersPerFoup: 26,
        intervals: [490]
    });
} catch {
    invalidInputRejected = true;
}

if (!invalidInputRejected) {
    throw new Error('Invalid wafer count should be rejected');
}

console.log('PASS: Invalid wafer count');

console.log('All WPH tests passed.');
