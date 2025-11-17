
import React from 'react';
import { DownloadIcon, RemixIcon, CloseIcon } from './icons';

interface FullScreenViewProps {
    imageUrl: string;
    onClose: () => void;
    onDownload: () => void;
    onRemix: () => void;
}

const FullScreenView: React.FC<FullScreenViewProps> = ({ imageUrl, onClose, onDownload, onRemix }) => {
    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-fade-in" onClick={onClose}>
            <div className="relative w-full h-full p-4 flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
                
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/75 transition-colors z-10"
                    aria-label="닫기"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>

                <div className="flex-grow flex items-center justify-center max-w-full max-h-[calc(100%-100px)]">
                    <img
                        src={imageUrl}
                        alt="선택된 배경화면"
                        className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
                    />
                </div>

                <div className="flex-shrink-0 w-full max-w-md p-4 flex justify-around items-center gap-4">
                    <button
                        onClick={onDownload}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-all duration-300 transform active:scale-95"
                    >
                        <DownloadIcon className="w-5 h-5" />
                        <span>다운로드</span>
                    </button>
                    <button
                        onClick={onRemix}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-all duration-300 transform active:scale-95"
                    >
                        <RemixIcon className="w-5 h-5" />
                        <span>리믹스</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FullScreenView;
