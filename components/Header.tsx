
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="w-full p-4 text-center bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 border-b border-gray-700/50">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
                AI 배경화면 생성기
            </h1>
        </header>
    );
};

export default Header;
