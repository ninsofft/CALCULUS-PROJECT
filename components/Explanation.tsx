
import React from 'react';
import { CalculusFunction } from '../types';

interface ExplanationProps {
    functionData: CalculusFunction;
}

const Explanation: React.FC<ExplanationProps> = ({ functionData }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Conceptual Breakdown</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-lg font-semibold text-indigo-600 mb-2">The Gradient's Meaning</h3>
                    <p className="text-gray-600 leading-relaxed">
                        The gradient vector <span className="font-mono">∇f = {'<'}fₓ, fᵧ{'>'}</span> is a cornerstone of multivariable calculus. At any point on the surface, it points in the direction of the steepest ascent or the "uphill" direction. The length (magnitude) of the vector, <span className="font-mono">||∇f||</span>, tells you the rate of change in that direction. A larger magnitude means a steeper slope. The partial derivatives, <span className="font-mono">fₓ</span> and <span className="font-mono">fᵧ</span>, represent the slope of the surface along the x and y axes, respectively.
                    </p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-indigo-600 mb-2">Real-World Applications of {functionData.name}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        {functionData.applications}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Explanation;
