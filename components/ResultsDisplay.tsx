
import React from 'react';
import { GradientResult } from '../types';

interface ResultsDisplayProps {
    results: GradientResult;
}

const MathSymbol: React.FC<{ symbol: string, sub?: string, children?: React.ReactNode }> = ({ symbol, sub, children }) => (
    <div className="flex items-center text-lg">
        <span className="font-serif italic text-indigo-700 w-24">{symbol}{sub && <sub>{sub}</sub>}</span>
        <span className="text-gray-500 mx-2">=</span>
        <span className="font-mono text-gray-800 bg-gray-100 px-2 py-1 rounded-md text-base">{children}</span>
    </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Analysis Results</h2>
            <div className="space-y-4">
                <MathSymbol symbol="f" sub="x">
                    {results.fx.toFixed(4)}
                </MathSymbol>
                <MathSymbol symbol="f" sub="y">
                    {results.fy.toFixed(4)}
                </MathSymbol>
                <MathSymbol symbol="∇f">
                   {'<'} {results.gradient.x.toFixed(3)}, {results.gradient.y.toFixed(3)} {'>'}
                </MathSymbol>
                <MathSymbol symbol="||∇f||">
                    {results.magnitude.toFixed(4)}
                </MathSymbol>
                <MathSymbol symbol="u">
                    {'<'} {results.unitVector.x.toFixed(3)}, {results.unitVector.y.toFixed(3)} {'>'}
                </MathSymbol>
            </div>
        </div>
    );
};

export default ResultsDisplay;
