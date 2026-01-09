import { GoogleGenAI } from "@google/genai";
import { CalculusFunction, Point, GradientResult } from '../types';

// FIX: As per Gemini API guidelines, directly initialize with process.env.API_KEY.
// It's assumed to be available in the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGraphInterpretation = async (
    funcData: CalculusFunction,
    point: Point,
    results: GradientResult
): Promise<string> => {
    
    const prompt = `
You are a friendly and encouraging multivariable calculus instructor. A student is analyzing a 3D surface plot and needs help interpreting the data at a specific point.

Here is the information:
- Function: ${funcData.name}, f(x, y) = ${funcData.equation}
- Selected Point: (x₀, y₀) = (${point.x.toFixed(2)}, ${point.y.toFixed(2)})
- Partial Derivative w.r.t x: fₓ = ${results.fx.toFixed(4)}
- Partial Derivative w.r.t y: fᵧ = ${results.fy.toFixed(4)}
- Gradient Vector: ∇f = <${results.gradient.x.toFixed(3)}, ${results.gradient.y.toFixed(3)}>
- Gradient Magnitude: ||∇f|| = ${results.magnitude.toFixed(4)}

Based on this data, please provide a clear, intuitive explanation for the student. Address these points in simple terms:
1.  Explain what fₓ = ${results.fx.toFixed(4)} means in terms of the slope on the 3D graph if you were to only move in the positive x-direction from the point.
2.  Do the same for fᵧ = ${results.fy.toFixed(4)} in the positive y-direction.
3.  Explain what the gradient vector <${results.gradient.x.toFixed(3)}, ${results.gradient.y.toFixed(3)}> represents. Describe it as the "direction of steepest ascent" on the surface, like the direction a ball would start rolling if placed at that point, but uphill.
4.  Relate the gradient's magnitude ||∇f|| = ${results.magnitude.toFixed(4)} to how steep that "steepest direction" is.

Keep the tone encouraging and focus on building conceptual understanding, not just repeating the numbers.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        // FIX: Use `response.text` property and check for undefined to handle cases
        // where the API might return an empty string, which is a valid response.
        const text = response.text;
        if (text !== undefined) {
            return text;
        } else {
            throw new Error("Received an empty response from the Gemini API.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to communicate with the Gemini API. Please check your API key and network connection.");
    }
};
