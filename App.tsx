
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';
import { removeMaskFromImage } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (file: File) => {
    setOriginalImage(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setProcessedImageUrl(null);
    setError(null);
  };

  const handleRemoveMask = useCallback(async () => {
    if (!originalImage) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setProcessedImageUrl(null);

    try {
      const resultBase64 = await removeMaskFromImage(originalImage);
      setProcessedImageUrl(`data:image/png;base64,${resultBase64}`);
    } catch (e) {
      console.error(e);
      setError('Failed to process image. Please try another one.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-5xl mx-auto flex flex-col items-center gap-8 mt-8">
        <p className="text-center text-slate-400 max-w-2xl">
          Upload an image of a person wearing a face mask. Our AI will work its magic to reveal the face underneath.
        </p>
        <ImageUploader onImageChange={handleImageChange} imageUrl={originalImageUrl} />

        {originalImage && (
          <button
            onClick={handleRemoveMask}
            disabled={isLoading}
            className="flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-lg hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300"
          >
            {isLoading ? (
              <>
                <Spinner />
                Processing...
              </>
            ) : (
              'Remove Mask'
            )}
          </button>
        )}

        {error && <div className="mt-4 p-4 bg-red-900/50 text-red-300 border border-red-500 rounded-lg">{error}</div>}
        
        <ResultDisplay originalImageUrl={originalImageUrl} processedImageUrl={processedImageUrl} />
      </main>
      <footer className="w-full text-center p-4 mt-auto">
        <p className="text-slate-500 text-sm">Powered by Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;
