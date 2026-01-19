import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

SyntaxHighlighter.registerLanguage('jsx', jsx);

const CodePreview = ({ code, explanation }) => {
    return (
        <div className="space-y-6">
            <div className="bg-gray-800 rounded-md overflow-hidden border border-gray-700">
                <div className="flex justify-between items-center px-4 py-2 bg-gray-900 border-b border-gray-700">
                    <span className="text-xs text-gray-400 font-mono">Component.jsx</span>
                    <button
                        onClick={() => navigator.clipboard.writeText(code)}
                        className="text-xs text-gray-400 hover:text-white transition-colors"
                    >
                        Copy
                    </button>
                </div>
                <SyntaxHighlighter
                    language="jsx"
                    style={vscDarkPlus}
                    customStyle={{ margin: 0, padding: '1.5rem', fontSize: '0.875rem' }}
                >
                    {code}
                </SyntaxHighlighter>
            </div>

            {explanation && (
                <div className="bg-gray-800 p-4 rounded-md border border-gray-700">
                    <h3 className="text-sm font-semibold text-gray-300 mb-2">Agent Explanation</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        {explanation}
                    </p>
                </div>
            )}
        </div>
    );
};

export default CodePreview;
