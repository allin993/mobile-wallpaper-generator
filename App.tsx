
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageGrid from './components/ImageGrid';
import FullScreenView from './components/FullScreenView';
import LoadingSpinner from './components/LoadingSpinner';
import { generateWallpapers } from './services/geminiService';
import { SparklesIcon } from './components/icons';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [lastUsedPrompt, setLastUsedPrompt] = useState<string>('');
    const [images, setImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!prompt || isLoading) return;

        setIsLoading(true);
        setError(null);
        setImages([]);
        setLastUsedPrompt(prompt);

        try {
            const generatedImages = await generateWallpapers(prompt);
            setImages(generatedImages);
        } catch (err) {
            console.error('이미지 생성 오류:', err);
            setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다. 다시 시도해 주세요.');
        } finally {
            setIsLoading(false);
        }
    }, [prompt, isLoading]);

    const handleImageSelect = (imageUrl: string) => {
        setSelectedImage(imageUrl);
    };

    const handleCloseFullScreen = () => {
        setSelectedImage(null);
    };

    const handleRemix = () => {
        setPrompt(lastUsedPrompt);
        setSelectedImage(null);
        // Scroll to top to focus on the input
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDownload = () => {
        if (!selectedImage) return;
        const link = document.createElement('a');
        link.href = selectedImage;
        const fileName = `${lastUsedPrompt.slice(0, 20).replace(/\s/g, '_')}_${Date.now()}.jpeg`;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center">
            <Header />
            <main className="w-full max-w-2xl mx-auto p-4 flex-grow flex flex-col">
                <PromptInput
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onGenerate={handleGenerate}
                    isLoading={isLoading}
                />

                {isLoading && <LoadingSpinner />}
                
                {error && <div className="text-center text-red-400 mt-8 bg-red-900/50 p-4 rounded-lg">{error}</div>}

                {images.length > 0 && !isLoading && (
                    <ImageGrid images={images} onImageSelect={handleImageSelect} />
                )}

                {!isLoading && images.length === 0 && (
                    <div className="flex-grow flex flex-col items-center justify-center text-gray-400 text-center">
                        <SparklesIcon className="w-16 h-16 mb-4 text-indigo-400" />
                        <h2 className="text-xl font-semibold">배경화면 생성 시작하기</h2>
                        <p className="mt-2 max-w-sm">상단 입력창에 원하는 분위기를 설명하고 '생성하기' 버튼을 눌러주세요.</p>
                    </div>
                )}
            </main>

            {selectedImage && (
                <FullScreenView
                    imageUrl={selectedImage}
                    onClose={handleCloseFullScreen}
                    onDownload={handleDownload}
                    onRemix={handleRemix}
                />
            )}
        </div>
    );
};

export default App;
