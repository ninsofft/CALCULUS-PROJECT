
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { CalculusFunction, Point, GradientResult } from './types';
import { FUNCTIONS } from './constants';
import ControlPanel from './components/ControlPanel';
import Visualization from './components/Visualization';
import ResultsDisplay from './components/ResultsDisplay';
import Explanation from './components/Explanation';
import GeminiInterpreter from './components/GeminiInterpreter';

const App: React.FC = () => {
    const [selectedFunctionId, setSelectedFunctionId] = useState<string>(FUNCTIONS[0].id);
    const [point, setPoint] = useState<Point>({ x: 1, y: 1 });
    const [results, setResults] = useState<GradientResult | null>(null);

    const selectedFunction = useMemo(() => {
        return FUNCTIONS.find(f => f.id === selectedFunctionId) || FUNCTIONS[0];
    }, [selectedFunctionId]);

    const calculateGradient = useCallback((func: CalculusFunction, p: Point): GradientResult => {
        const fx = func.dfx(p.x, p.y);
        const fy = func.dfy(p.x, p.y);
        const magnitude = Math.sqrt(fx * fx + fy * fy);
        const unitVector = magnitude > 0 ? { x: fx / magnitude, y: fy / magnitude } : { x: 0, y: 0 };
        const z = func.func(p.x, p.y);

        return {
            fx,
            fy,
            gradient: { x: fx, y: fy },
            magnitude,
            unitVector,
            z
        };
    }, []);

    useEffect(() => {
        const newResults = calculateGradient(selectedFunction, point);
        setResults(newResults);
    }, [selectedFunction, point, calculateGradient]);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <header className="bg-white shadow-md">
                <div className="container mx-auto px-4 py-4">
                    <h1 className="text-3xl font-bold text-gray-700">Interactive Multivariable Calculus Assistant</h1>
                    <p className="text-gray-500 mt-1">Visualize gradients and surfaces in 3D</p>
                </div>
            </header>

            <main className="container mx-auto p-4 mt-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 flex flex-col gap-6">
                        <ControlPanel
                            functions={FUNCTIONS}
                            selectedFunctionId={selectedFunctionId}
                            onFunctionChange={setSelectedFunctionId}
                            point={point}
                            onPointChange={setPoint}
                            domain={selectedFunction.domain}
                        />
                        {results && <ResultsDisplay results={results} />}
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-6">
                       <Visualization
                            key={selectedFunctionId} 
                            functionData={selectedFunction}
                            point={point}
                            results={results}
                        />
                    </div>
                </div>
                 <div className="mt-6">
                    <Explanation functionData={selectedFunction} />
                    {results && (
                        <GeminiInterpreter 
                            functionData={selectedFunction} 
                            point={point} 
                            results={results}
                        />
                    )}
                </div>
            </main>
             <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
                <p>Built with React, TypeScript, Tailwind CSS, Plotly, and Gemini API</p>
            </footer>
        </div>
    );
};

export default App;
