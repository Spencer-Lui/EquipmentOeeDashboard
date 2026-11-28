
export interface WphInput {
    wafersPerFoup: number;
    intervals: number[];
}

export interface WphResult {
    totalFoups: number;
    totalWafers: number;
    totalSeconds: number;
    averageSeconds: number;
    wph: number;
}
