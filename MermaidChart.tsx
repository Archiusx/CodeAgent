
import React, { useEffect, useRef } from 'react';

// Declaration for global mermaid
declare const mermaid: any;

interface MermaidChartProps {
  chart: string;
}

const MermaidChart: React.FC<MermaidChartProps> = ({ chart }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current && chart) {
      try {
        // Clean the chart code to ensure it starts with graph/flowchart
        const cleanChart = chart.trim();
        ref.current.removeAttribute('data-processed');
        ref.current.innerHTML = cleanChart;
        
        mermaid.initialize({ 
          startOnLoad: false, 
          theme: 'neutral',
          securityLevel: 'loose',
          fontFamily: 'Inter',
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'basis'
          }
        });
        
        mermaid.contentLoaded();
        mermaid.init(undefined, ref.current);
      } catch (err) {
        console.error("Mermaid parsing error:", err);
        if (ref.current) {
          ref.current.innerHTML = `<div class="p-4 bg-red-50 text-red-500 rounded border border-red-200">Failed to render flowchart. Please check the logic.</div>`;
        }
      }
    }
  }, [chart]);

  return (
    <div className="flex justify-center w-full overflow-x-auto p-4 bg-white rounded-xl shadow-inner min-h-[300px]">
      <div ref={ref} className="mermaid w-full flex justify-center"></div>
    </div>
  );
};

export default MermaidChart;
