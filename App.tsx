
import React, { useState, useCallback } from 'react';
import { generateMemeImage } from './services/geminiService';
import { MagicWandIcon, DownloadIcon, LoadingSpinnerIcon, ErrorIcon } from './components/icons';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateMeme = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt for your meme.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const generatedImageUrl = await generateMemeImage(prompt);
      setImageUrl(generatedImageUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate meme. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col items-center p-4 sm:p-6 font-sans">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-brand-purple to-brand-pink text-transparent bg-clip-text mb-2">
            AI Meme Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Turn your witty ideas into viral memes instantly.
          </p>
        </header>

        <main>
          <div className="bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700">
            <div className="flex flex-col gap-4">
              <label htmlFor="meme-prompt" className="font-semibold text-gray-300">
                Enter your meme idea, joke, or caption:
              </label>
              <textarea
                id="meme-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A cat wearing sunglasses typing on a laptop with the caption 'Hacking the mainframe'"
                className="w-full h-28 p-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-purple focus:outline-none transition duration-200 resize-none"
                disabled={isLoading}
              />
              <button
                onClick={handleGenerateMeme}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <LoadingSpinnerIcon />
                    Generating...
                  </>
                ) : (
                  <>
                    <MagicWandIcon />
                    Generate Meme
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8">
            {error && (
              <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg flex items-center gap-3">
                <ErrorIcon />
                <span>{error}</span>
              </div>
            )}
            
            {!isLoading && !imageUrl && !error && (
                 <div className="text-center text-gray-500 py-10 border-2 border-dashed border-gray-700 rounded-lg">
                    <p>Your generated meme will appear here.</p>
                 </div>
            )}
            
            {isLoading && (
              <div className="w-full bg-gray-800 p-6 rounded-xl shadow-2xl border border-gray-700 flex flex-col items-center justify-center min-h-[300px]">
                 <LoadingSpinnerIcon className="w-12 h-12 mb-4" />
                 <p className="text-gray-400">Brewing up a fresh meme...</p>
              </div>
            )}

            {imageUrl && (
              <div className="bg-gray-800 p-4 rounded-xl shadow-2xl border border-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-center">Your Meme is Ready!</h2>
                <img
                  src={imageUrl}
                  alt="Generated meme"
                  className="w-full h-auto object-contain rounded-lg mb-4 max-h-[60vh]"
                />
                <a
                  href={imageUrl}
                  download="ai-meme.png"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  <DownloadIcon />
                  Download Meme
                </a>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
