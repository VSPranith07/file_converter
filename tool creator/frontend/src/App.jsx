import { useState } from 'react'
import axios from 'axios'
import { Upload, FileText, Link, FileType, Play, CheckCircle, Loader2, Download } from 'lucide-react'

// Use environment variable for API URL (Vite standard)
// Fallback to localhost for local development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

function App() {
    const [inputType, setInputType] = useState('text'); // text, file, url
    const [outputFormat, setOutputFormat] = useState('md');
    const [textInput, setTextInput] = useState('');
    const [urlInput, setUrlInput] = useState('');
    const [file, setFile] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleConvert = async () => {
        setIsLoading(true);
        setError(null);
        setResult(null);

        const formData = new FormData();
        formData.append('input_type', inputType);
        formData.append('output_format', outputFormat);

        if (inputType === 'text') {
            if (!textInput) {
                setError('Please enter some text.');
                setIsLoading(false);
                return;
            }
            formData.append('text_input', textInput);
        } else if (inputType === 'url') {
            if (!urlInput) {
                setError('Please enter a URL.');
                setIsLoading(false);
                return;
            }
            formData.append('url_input', urlInput);
        } else if (inputType === 'file') {
            if (!file) {
                setError('Please upload a file.');
                setIsLoading(false);
                return;
            }
            formData.append('file', file);
        }

        try {
            const response = await axios.post(`${API_URL}/convert`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResult(response.data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || 'An error occurred during conversion.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 p-8 flex flex-col items-center">
            <div className="max-w-3xl w-full bg-slate-900 rounded-2xl shadow-2xl p-8 border border-slate-800">
                <header className="mb-8 text-center">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                        Universal AI Doc Converter
                    </h1>
                    <p className="text-slate-400">Transform any content into your desired document format</p>
                </header>

                {/* Input Type Selection */}
                <div className="flex justify-center space-x-4 mb-8">
                    <button
                        onClick={() => setInputType('text')}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${inputType === 'text' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 hover:bg-slate-700'
                            }`}
                    >
                        <FileText size={20} />
                        <span>Text</span>
                    </button>
                    <button
                        onClick={() => setInputType('file')}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${inputType === 'file' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 hover:bg-slate-700'
                            }`}
                    >
                        <Upload size={20} />
                        <span>File</span>
                    </button>
                    <button
                        onClick={() => setInputType('url')}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${inputType === 'url' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 hover:bg-slate-700'
                            }`}
                    >
                        <Link size={20} />
                        <span>URL</span>
                    </button>
                </div>

                {/* Input Area */}
                <div className="mb-8 min-h-[200px] flex flex-col justify-center">
                    {inputType === 'text' && (
                        <textarea
                            className="w-full h-48 bg-slate-800 rounded-xl p-4 border border-slate-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder-slate-500"
                            placeholder="Paste your content here..."
                            value={textInput}
                            onChange={(e) => setTextInput(e.target.value)}
                        />
                    )}

                    {inputType === 'file' && (
                        <div className="relative border-2 border-dashed border-slate-700 rounded-xl p-12 text-center hover:border-blue-500 transition-colors bg-slate-800/50">
                            <input
                                type="file"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={(e) => setFile(e.target.files[0])}
                            />
                            <div className="flex flex-col items-center">
                                <Upload className="mb-4 text-blue-500" size={48} />
                                <p className="text-lg font-medium mb-1">
                                    {file ? file.name : "Drag & drop or click to upload"}
                                </p>
                                <p className="text-sm text-slate-500">PDF, DOCX, TXT, Images, Audio</p>
                            </div>
                        </div>
                    )}

                    {inputType === 'url' && (
                        <input
                            type="text"
                            className="w-full bg-slate-800 rounded-xl p-4 border border-slate-700 focus:border-blue-500 outline-none"
                            placeholder="https://example.com/article"
                            value={urlInput}
                            onChange={(e) => setUrlInput(e.target.value)}
                        />
                    )}
                </div>

                {/* Output Format */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-400 mb-3">Target Format</label>
                    <div className="grid grid-cols-5 gap-3">
                        {['pdf', 'docx', 'pptx', 'md', 'html'].map((fmt) => (
                            <button
                                key={fmt}
                                onClick={() => setOutputFormat(fmt)}
                                className={`py-2 px-4 rounded-lg border text-sm font-medium transition-all uppercase ${outputFormat === fmt
                                    ? 'bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/30'
                                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                                    }`}
                            >
                                {fmt}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Convert Button */}
                <button
                    onClick={handleConvert}
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-purple-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="animate-spin" />
                            <span>Processing with AI...</span>
                        </>
                    ) : (
                        <>
                            <Play fill="currentColor" />
                            <span>Convert Document</span>
                        </>
                    )}
                </button>

                {/* Error Message */}
                {error && (
                    <div className="mt-6 p-4 bg-red-900/50 border border-red-800 text-red-200 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}

                {/* Success Result */}
                {result && (
                    <div className="mt-8 p-6 bg-green-900/20 border border-green-800 rounded-xl flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-green-900/50 rounded-full">
                                <CheckCircle className="text-green-500" size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-green-100">Conversion Complete</h3>
                                <p className="text-green-400/80 text-sm">Your document is ready</p>
                            </div>
                        </div>

                        <a
                            href={result.download_url}
                            className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-green-900/50"
                            download
                        >
                            <Download size={18} />
                            <span>Download</span>
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}

export default App
