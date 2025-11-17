
import React from 'react';

const LoadingSpinner: React.FC = () => {
    const messages = [
        "AI가 붓을 들었습니다...",
        "색상을 조합하고 있습니다...",
        "상상력을 현실로 바꾸는 중...",
        "거의 다 되었습니다...",
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prev => {
                const currentIndex = messages.indexOf(prev);
                return messages[(currentIndex + 1) % messages.length];
            });
        }, 3000);

        return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center mt-8 text-gray-300">
            <div className="w-12 h-12 border-4 border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-lg font-semibold transition-opacity duration-500">{message}</p>
        </div>
    );
};

export default LoadingSpinner;
