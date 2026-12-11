/* eslint-disable */
// Khai báo kiểu tối thiểu cho pixelfx (JS, MIT) — xem LICENSE/NOTICE.md cùng thư mục.
export declare const createFrame: (w: number, h: number, ox?: number, oy?: number) => {w: number; h: number; ox: number; oy: number; color: Uint32Array; light: Uint32Array};
export declare const clearFrame: (f: any) => any;
export declare const createFx: (mod: any, o?: Record<string, unknown>) => {meta: any; options: any; t: number; update(dt: number): void; draw(frame: any, layer?: 'back' | 'front'): void; stop(): void; done(): boolean};
export declare const composite: (f: any, out: Uint8ClampedArray, bg?: number | null | Uint32Array, lightK?: number) => Uint8ClampedArray;
export declare const hex: (h: string) => number;
