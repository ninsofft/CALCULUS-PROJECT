
import { CalculusFunction } from './types';

export const FUNCTIONS: CalculusFunction[] = [
    {
        id: 'ellipticParaboloid',
        name: 'Elliptic Paraboloid',
        equation: 'f(x,y) = x² + y²',
        func: (x, y) => x * x + y * y,
        dfx: (x, y) => 2 * x,
        dfy: (x, y) => 2 * y,
        domain: { x: [-3, 3], y: [-3, 3] },
        explanation: 'The gradient ∇f = <2x, 2y> points directly away from the origin. Its magnitude increases with distance from the origin, indicating the surface gets steeper as you move away from the minimum at (0,0).',
        applications: 'Used in modeling satellite dishes and optical mirrors due to its property of focusing parallel rays to a single point.'
    },
    {
        id: 'gaussianWave',
        name: 'Gaussian Wave',
        equation: 'f(x,y) = (x+y) * e^-(x²+y²)',
        func: (x, y) => (x + y) * Math.exp(-(x * x + y * y)),
        dfx: (x, y) => Math.exp(-(x * x + y * y)) * (1 - 2 * x * (x + y)),
        dfy: (x, y) => Math.exp(-(x * x + y * y)) * (1 - 2 * y * (x + y)),
        domain: { x: [-2.5, 2.5], y: [-2.5, 2.5] },
        explanation: 'This function shows a wave with a peak and a trough. The gradient points towards the peak and away from the trough, changing direction rapidly in between. Where the gradient is zero, we find critical points (local max/min).',
        applications: 'Represents probability distributions in statistics (Gaussian distribution), and models wave packets in quantum mechanics and signal processing.'
    },
    {
        id: 'monkeySaddle',
        name: 'Monkey Saddle',
        equation: 'f(x,y) = x³ - 3xy²',
        func: (x, y) => x * x * x - 3 * x * y * y,
        dfx: (x, y) => 3 * x * x - 3 * y * y,
        dfy: (x, y) => -6 * x * y,
        domain: { x: [-2, 2], y: [-2, 2] },
        explanation: 'A classic example of a saddle point at the origin. The gradient is zero at (0,0), but it\'s neither a local maximum nor minimum. The surface rises in some directions and falls in others, like a saddle with a third "leg" for a monkey\'s tail.',
        applications: 'Used in physics and engineering to study stability points and potential fields. It\'s a key example in optimization theory for illustrating saddle points.'
    },
    {
        id: 'sineCosineWave',
        name: 'Sine-Cosine Wave',
        equation: 'f(x,y) = sin(x)cos(y)',
        func: (x, y) => Math.sin(x) * Math.cos(y),
        dfx: (x, y) => Math.cos(x) * Math.cos(y),
        dfy: (x, y) => -Math.sin(x) * Math.sin(y),
        domain: { x: [-5, 5], y: [-5, 5] },
        explanation: 'This function creates a repeating pattern of hills and valleys. The gradient vector is always perpendicular to the level curves (contours) of the surface and points "uphill" towards the nearest peak.',
        applications: 'Models wave phenomena like interference patterns in optics, vibrations on a membrane (like a drumhead), and tidal patterns.'
    }
];
