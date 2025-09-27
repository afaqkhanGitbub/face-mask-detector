
import React from 'react';

interface ResultDisplayProps {
  originalImageUrl: string | null;
  processedImageUrl: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImageUrl, processedImageUrl }) => {
  if (!originalImageUrl) {
    return null;
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mt-8">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-semibold mb-4 text-slate-300">Original</h2>
        <div className="w-full aspect-square bg-slate-800 rounded-lg overflow-hidden shadow-lg">
          <img src={originalImageUrl} alt="Original with mask" className="w-full h-full object-contain" />
        </div>
      </div>
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-semibold mb-4 text-slate-300">Result</h2>
        <div className="w-full aspect-square bg-slate-800 rounded-lg overflow-hidden shadow-lg flex items-center justify-center">
          {processedImageUrl ? (
            <img src={processedImageUrl} alt="Processed without mask" className="w-full h-full object-contain" />
          ) : (
            <div className="text-slate-500">AI result will appear here</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
