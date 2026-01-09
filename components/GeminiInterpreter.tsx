
import React, { useState } from 'react';
import { getGraphInterpretation } from '../services/geminiService';
import { CalculusFunction, Point, GradientResult } from '../types';

interface GeminiInterpreterProps {
    functionData: CalculusFunction;
    point: Point;
    results: GradientResult;
}

const GeminiInterpreter: React.FC<GeminiInterpreterProps> = ({ functionData, point, results }) => {
    const [interpretation, setInterpretation] = useState<string>('');
    const [isInterpreting, setIsInterpreting] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const handleInterpret = async () => {
        setIsInterpreting(true);
        setError('');
        setInterpretation('');
        try {
            const response = await getGraphInterpretation(functionData, point, results);
            setInterpretation(response);
        } catch (err) {
            setError('Failed to get interpretation from AI. Please try again.');
            console.error(err);
        } finally {
            setIsInterpreting(false);
        }
    };

    return (
        <div className="mt-6 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">AI-Powered Graph Interpretation</h2>
            <p className="text-gray-600 mb-4">
                Click the button below to ask an AI calculus instructor for an explanation of the graph's behavior at the selected point.
            </p>
            <button
                onClick={handleInterpret}
                disabled={isInterpreting}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors"
            >
                {isInterpreting && (
                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                )}
                {isInterpreting ? 'Analyzing...' : 'Interpret Graph'}
            </button>
            
            {error && <p className="mt-4 text-red-600">{error}</p>}

            {interpretation && (
                <div className="mt-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                    <h3 className="text-lg font-semibold text-indigo-800 mb-2">AI Instructor's Insight:</h3>
                    <p className="text-gray-700 whitespace-pre-wrap">{interpretation}</p>
                </div>
            )}
        </div>
    );
};

export default GeminiInterpreter;
