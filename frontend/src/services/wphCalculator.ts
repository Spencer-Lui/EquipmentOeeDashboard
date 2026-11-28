
import type { WphInput, WphResult } from '../types/wph.js';

// 計算 WPH
export function calculateWph(input: WphInput): WphResult {

    if (!Number.isInteger(input.wafersPerFoup) ||
        input.wafersPerFoup < 1 ||
        input.wafersPerFoup > 25 ||
        input.intervals.length === 0 ||
        input.intervals.some(t => !Number.isFinite(t) || t <= 0)) {
        throw new Error('Invalid input');
    }

    const totalSeconds = input.intervals.reduce(
        (sum, seconds) => sum + seconds,
        0
    );

    const totalFoups = input.intervals.length;
    const totalWafers = totalFoups * input.wafersPerFoup;

    return {
        totalFoups,
        totalWafers,
        totalSeconds,
        averageSeconds: totalSeconds / totalFoups,
        wph: totalWafers * 3600 / totalSeconds
    };
}
