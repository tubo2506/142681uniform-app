
// src/utils/boot.ts
export async function waitMinDuration(ms: number) {
    await new Promise((r) => setTimeout(r, ms));
}

export function isFirstVisit(): boolean {
    try {
        const key = 'um_first_visit_done';
        const done = localStorage.getItem(key);
        if (done) return false;
        localStorage.setItem(key, '1');
        return true;
    } catch {
        return true;
    }
}