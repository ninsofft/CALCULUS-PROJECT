
import React from 'react';
import { CalculusFunction, Point } from '../types';

interface ControlPanelProps {
    functions: CalculusFunction[];
    selectedFunctionId: string;
    onFunctionChange: (id: string) => void;
    point: Point;
    onPointChange: (point: Point) => void;
    domain: { x: [number, number]; y: [number, number] };
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    functions,
    selectedFunctionId,
    onFunctionChange,
    point,
    onPointChange,
    domain
}) => {

    const handleSliderChange = (axis: 'x' | 'y', value: string) => {
        onPointChange({ ...point, [axis]: parseFloat(value) });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">Controls</h2>
            
            <div className="mb-6">
                <label htmlFor="function-select" className="block text-sm font-medium text-gray-600 mb-2">
                    1. Select a Function
                </label>
                <select
                    id="function-select"
                    value={selectedFunctionId}
                    onChange={(e) => onFunctionChange(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                    {functions.map((func) => (
                        <option key={func.id} value={func.id}>
                            {func.name}: {func.equation}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-600 mb-2">
                    2. Choose a Point (x₀, y₀)
                </label>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-gray-700">x₀ = {point.x.toFixed(2)}</span>
                            <span className="text-xs text-gray-500">{domain.x[0]} to {domain.x[1]}</span>
                        </div>
                        <input
                            type="range"
                            min={domain.x[0]}
                            max={domain.x[1]}
                            step="0.05"
                            value={point.x}
                            onChange={(e) => handleSliderChange('x', e.target.value)}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                             <span className="text-gray-700">y₀ = {point.y.toFixed(2)}</span>
                             <span className="text-xs text-gray-500">{domain.y[0]} to {domain.y[1]}</span>
                        </div>
                        <input
                            type="range"
                            min={domain.y[0]}
                            max={domain.y[1]}
                            step="0.05"
                            value={point.y}
                            onChange={(e) => handleSliderChange('y', e.target.value)}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ControlPanel;
