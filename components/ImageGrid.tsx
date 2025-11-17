import React from 'react';

interface ImageGridProps {
    images: string[];
    onImageSelect: (imageUrl: string) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageSelect }) => {
    return (
        <div className="grid grid-cols-2 gap-4 mt-4 animate-fade-in">
            {images.map((imgSrc, index) => (
                <div 
                    key={index} 
                    className="aspect-[9/16] bg-gray-700 rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300 group"
                    onClick={() => onImageSelect(imgSrc)}
                >
                    <img 
                        src={imgSrc} 
                        alt={`생성된 배경화면 ${index + 1}`} 
                        className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <p className="text-white font-bold">크게 보기</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

// FIX: Add default export to make the component available for import in other files.
export default ImageGrid;
