
export interface Point {
    x: number;
    y: number;
}

export interface Vector {
    x: number;
    y: number;
}

export interface GradientResult {
    fx: number;
    fy: number;
    gradient: Vector;
    magnitude: number;
    unitVector: Vector;
    z: number;
}

export interface CalculusFunction {
    id: string;
    name: string;
    equation: string;
    func: (x: number, y: number) => number;
    dfx: (x: number, y: number) => number;
    dfy: (x: number, y: number) => number;
    domain: {
        x: [number, number];
        y: [number, number];
    };
    explanation: string;
    applications: string;
}
