import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import CodePreview from './components/CodePreview';

function App() {
    const [generatedCode, setGeneratedCode] = useState('');
    const [explanation, setExplanation] = useState('');

    const handleResponse = (data) => {
        setGeneratedCode(data.code);
        setExplanation(data.explanation);
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row">
            {/* Left Panel: Chat Interface */}
            <div className="w-full md:w-1/3 bg-white border-r border-gray-200">
                <ChatInterface onResponse={handleResponse} />
            </div>

            {/* Right Panel: Code Preview */}
            <div className="w-full md:w-2/3 bg-gray-900 text-white overflow-hidden flex flex-col">
                <header className="p-4 bg-gray-800 border-b border-gray-700 font-semibold flex justify-between items-center">
                    <span>Generated Code</span>
                    {generatedCode && (
                        <span className="text-xs bg-green-600 px-2 py-1 rounded text-white">Success</span>
                    )}
                </header>
                <div className="flex-1 overflow-auto p-4">
                    {generatedCode ? (
                        <CodePreview code={generatedCode} explanation={explanation} />
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-500">
                            <p>Generated code will appear here...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
