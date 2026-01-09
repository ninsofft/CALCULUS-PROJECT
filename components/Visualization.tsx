import React, { useEffect } from 'react';
import { CalculusFunction, Point, GradientResult } from '../types';

declare const Plotly: any;

interface VisualizationProps {
    functionData: CalculusFunction;
    point: Point;
    results: GradientResult | null;
}

const Visualization: React.FC<VisualizationProps> = ({ functionData, point, results }) => {
    
    useEffect(() => {
        const resolution = 60;
        const { x: domainX, y: domainY } = functionData.domain;
        
        const xValues = Array.from({ length: resolution }, (_, i) => 
            domainX[0] + (i * (domainX[1] - domainX[0])) / (resolution - 1)
        );
        const yValues = Array.from({ length: resolution }, (_, i) => 
            domainY[0] + (i * (domainY[1] - domainY[0])) / (resolution - 1)
        );

        const zValues = yValues.map(y => xValues.map(x => functionData.func(x, y)));

        const surfaceTrace = {
            x: xValues,
            y: yValues,
            z: zValues,
            type: 'surface',
            colorscale: 'Viridis',
            showscale: false,
            contours: {
                z: {
                  show:true,
                  usecolormap: true,
                  highlightcolor:"#42f462",
                  project:{z: true}
                }
              }
        };

        // FIX: Explicitly type `traces` as `any[]` to allow pushing different trace objects
        // (e.g., 'surface' and 'scatter3d') without TypeScript inference errors.
        const traces: any[] = [surfaceTrace];

        if (results) {
            const zPoint = results.z;
            const gradientScale = 0.5;

            const gradientTrace = {
                x: [point.x, point.x + results.gradient.x * gradientScale],
                y: [point.y, point.y + results.gradient.y * gradientScale],
                z: [zPoint, zPoint + (results.gradient.x*results.gradient.x + results.gradient.y*results.gradient.y)*gradientScale],
                type: 'scatter3d',
                mode: 'lines+markers',
                line: {
                    width: 8,
                    color: '#e63946',
                },
                marker: {
                    size: [5, 0],
                    color: '#e63946'
                },
                name: 'Gradient Vector'
            };
            
            const pointTrace = {
                 x: [point.x],
                 y: [point.y],
                 z: [zPoint],
                 mode: 'markers',
                 type: 'scatter3d',
                 marker: {
                     color: '#fca311',
                     size: 6,
                     symbol: 'circle'
                 },
                 name: 'Point (x₀, y₀)'
            };

            traces.push(gradientTrace, pointTrace);
        }

        const layout = {
            title: `Surface Plot of: ${functionData.name}`,
            autosize: true,
            margin: { l: 0, r: 0, b: 20, t: 40 },
            scene: {
                xaxis: { title: 'X-axis' },
                yaxis: { title: 'Y-axis' },
                zaxis: { title: 'Z-axis (f(x,y))' },
                 camera: {
                    eye: {x: 1.8, y: 1.8, z: 1.2}
                }
            },
            showlegend: false,
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: {
                family: "sans-serif",
                color: "#4a5568"
            }
        };

        Plotly.react('plotly-graph', traces, layout, {responsive: true});

    }, [functionData, point, results]);

    return (
        <div className="bg-white p-2 rounded-lg shadow-md w-full h-[500px] lg:h-full">
            <div id="plotly-graph" className="w-full h-full"></div>
        </div>
    );
};

export default Visualization;