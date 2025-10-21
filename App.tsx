
import React, { useState, useCallback, useEffect } from 'react';

const PasswordGenerator: React.FC = () => {
    const [password, setPassword] = useState<string>('');
    const [length, setLength] = useState<number>(16);
    const [includeUppercase, setIncludeUppercase] = useState<boolean>(true);
    const [includeLowercase, setIncludeLowercase] = useState<boolean>(true);
    const [includeNumbers, setIncludeNumbers] = useState<boolean>(true);
    const [includeSymbols, setIncludeSymbols] = useState<boolean>(false);
    const [copied, setCopied] = useState<boolean>(false);
    const [strength, setStrength] = useState<string>('ضعیف');
    const [strengthColor, setStrengthColor] = useState<string>('bg-red-500');

    const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
    const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const NUMBER_CHARS = '0123456789';
    const SYMBOL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    const calculateStrength = useCallback(() => {
        let score = 0;
        if (length >= 8) score++;
        if (length >= 12) score++;
        if (length >= 16) score++;
        if (includeUppercase) score++;
        if (includeLowercase) score++;
        if (includeNumbers) score++;
        if (includeSymbols) score++;

        if (score <= 2) {
            setStrength('بسیار ضعیف');
            setStrengthColor('bg-red-500');
        } else if (score <= 4) {
            setStrength('ضعیف');
            setStrengthColor('bg-orange-500');
        } else if (score <= 6) {
            setStrength('متوسط');
            setStrengthColor('bg-yellow-500');
        } else {
            setStrength('قوی');
            setStrengthColor('bg-green-500');
        }
    }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

    const generatePassword = useCallback(() => {
        calculateStrength();
        let charPool = '';
        let generatedPassword = '';
        const selectedTypes = [];

        if (includeUppercase) {
            charPool += UPPERCASE_CHARS;
            selectedTypes.push(UPPERCASE_CHARS);
        }
        if (includeLowercase) {
            charPool += LOWERCASE_CHARS;
            selectedTypes.push(LOWERCASE_CHARS);
        }
        if (includeNumbers) {
            charPool += NUMBER_CHARS;
            selectedTypes.push(NUMBER_CHARS);
        }
        if (includeSymbols) {
            charPool += SYMBOL_CHARS;
            selectedTypes.push(SYMBOL_CHARS);
        }

        if (charPool === '') {
            setPassword('');
            return;
        }

        // Ensure at least one character from each selected type is included
        for (const type of selectedTypes) {
            generatedPassword += type[Math.floor(Math.random() * type.length)];
        }

        // Fill the rest of the password length
        for (let i = generatedPassword.length; i < length; i++) {
            generatedPassword += charPool[Math.floor(Math.random() * charPool.length)];
        }

        // Shuffle the password to make it more random
        const shuffledPassword = generatedPassword.split('').sort(() => 0.5 - Math.random()).join('');
        setPassword(shuffledPassword);
        setCopied(false);

    }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, calculateStrength]);

    useEffect(() => {
        generatePassword();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

    const copyToClipboard = () => {
        if (password) {
            navigator.clipboard.writeText(password);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    const Checkbox = ({ id, label, checked, onChange }: { id: string, label: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
        <label htmlFor={id} className="flex items-center space-x-3 space-x-reverse cursor-pointer select-none">
            <div className="relative">
                <input id={id} type="checkbox" className="sr-only" checked={checked} onChange={onChange} />
                <div className={`w-10 h-5 ${checked ? 'bg-sky-500' : 'bg-slate-600'} rounded-full shadow-inner transition-colors duration-200`}></div>
                <div className={`absolute top-0.5 ${checked ? 'right-5' : 'right-0.5'} w-4 h-4 bg-white rounded-full shadow transform transition-transform duration-200`}></div>
            </div>
            <span className="text-slate-200">{label}</span>
        </label>
    );

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 bg-gradient-to-br from-gray-900 via-slate-900 to-blue-900 text-white font-[Vazirmatn]">
            <div className="w-full max-w-md mx-auto">
                <h1 className="text-3xl font-bold text-center mb-6 text-slate-100">تولید کننده رمز عبور</h1>

                <div className="bg-slate-800 rounded-lg p-4 mb-6 relative">
                    <span className="font-mono text-2xl text-slate-100 tracking-wider break-all">{password || 'لطفا یک گزینه را انتخاب کنید'}</span>
                    <button 
                        onClick={copyToClipboard} 
                        className="absolute top-1/2 -translate-y-1/2 left-4 text-slate-400 hover:text-sky-400 transition-colors"
                        aria-label="کپی کردن رمز عبور"
                    >
                       {copied ? (
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                           </svg>
                       ) : (
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                           </svg>
                       )}
                    </button>
                    {copied && <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm py-1 px-3 rounded-md">کپی شد!</div>}
                </div>

                <div className="bg-slate-800/70 backdrop-blur-sm rounded-lg p-6 space-y-6">
                    <div className="space-y-3">
                        <label htmlFor="length" className="flex justify-between text-slate-200">
                            <span>طول رمز عبور</span>
                            <span className="font-bold text-sky-400">{length}</span>
                        </label>
                        <input
                            type="range"
                            id="length"
                            min="6"
                            max="32"
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500"
                        />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Checkbox id="uppercase" label="حروف بزرگ" checked={includeUppercase} onChange={() => setIncludeUppercase(prev => !prev)} />
                        <Checkbox id="lowercase" label="حروف کوچک" checked={includeLowercase} onChange={() => setIncludeLowercase(prev => !prev)} />
                        <Checkbox id="numbers" label="اعداد" checked={includeNumbers} onChange={() => setIncludeNumbers(prev => !prev)} />
                        <Checkbox id="symbols" label="نمادها" checked={includeSymbols} onChange={() => setIncludeSymbols(prev => !prev)} />
                    </div>

                    <div className="bg-slate-900 p-3 rounded-lg flex items-center justify-between">
                        <span className="text-slate-400">قدرت رمز</span>
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100">{strength}</span>
                            <div className={`w-12 h-4 rounded-full ${strengthColor} transition-colors`}></div>
                        </div>
                    </div>

                    <button
                        onClick={generatePassword}
                        className="w-full bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105 active:scale-100"
                    >
                       تولید رمز جدید
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PasswordGenerator;

