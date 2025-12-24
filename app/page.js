'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showReport, setShowReport] = useState(false);

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('brainDumpsterEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save entries to localStorage whenever they change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem('brainDumpsterEntries', JSON.stringify(entries));
    }
  }, [entries]);

  // Get today's entries
  const getTodayEntries = () => {
    const today = new Date().toDateString();
    return entries.filter(entry => new Date(entry.timestamp).toDateString() === today);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim() === '') return;

    const newEntry = {
      id: Date.now(),
      text: inputText,
      timestamp: new Date().toISOString(),
    };

    setEntries([...entries, newEntry]);
    setInputText('');
  };

  const handleDelete = (id) => {
    setEntries(entries.filter(entry => entry.id !== id));
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
  };

  const handleGenerateReport = () => {
    setShowReport(true);
  };

  const handleCloseReport = () => {
    setShowReport(false);
  };

  const todayEntries = getTodayEntries();

  // Report view
  if (showReport) {
    return (
      <div className="min-h-screen bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-slate-100">오늘의 리포트</h1>
            <button
              onClick={handleCloseReport}
              className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors"
            >
              닫기
            </button>
          </div>

          <div className="space-y-6">
            {/* Section 1: 오늘의 요약 */}
            <section className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-indigo-400 mb-4">1. 오늘의 요약</h2>
              <p className="text-slate-300 leading-relaxed">
                오늘 당신의 생각은 주로 일상의 작은 고민과 해야 할 일들에 머물렀습니다.
                여러 생각이 떠올랐지만, 그 안에서 조금씩 자신을 돌아보고 있는 것 같습니다.
              </p>
            </section>

            {/* Section 2: 엔트리별 정리 */}
            <section className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-indigo-400 mb-4">2. 엔트리별 정리</h2>
              <div className="space-y-4">
                {todayEntries.map((entry) => (
                  <div key={entry.id} className="border-l-4 border-indigo-500 pl-4 py-2">
                    <div className="text-sm text-slate-500 mb-2">
                      {formatTime(entry.timestamp)}
                    </div>
                    <p className="text-slate-300 mb-2 whitespace-pre-wrap">{entry.text}</p>
                    <p className="text-sm text-indigo-300 italic">
                      핵심: {entry.text.length > 50 ? entry.text.substring(0, 50) + '...' : entry.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: 카테고리 분류 */}
            <section className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-indigo-400 mb-4">3. 카테고리 분류</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-700 rounded-lg p-4">
                  <div className="text-2xl mb-2">📋</div>
                  <div className="text-slate-300">업무/할일</div>
                  <div className="text-2xl font-bold text-indigo-400">{Math.ceil(todayEntries.length * 0.4)}개</div>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <div className="text-2xl mb-2">💭</div>
                  <div className="text-slate-300">감정/스트레스</div>
                  <div className="text-2xl font-bold text-indigo-400">{Math.ceil(todayEntries.length * 0.3)}개</div>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <div className="text-2xl mb-2">💡</div>
                  <div className="text-slate-300">아이디어</div>
                  <div className="text-2xl font-bold text-indigo-400">{Math.ceil(todayEntries.length * 0.2)}개</div>
                </div>
                <div className="bg-slate-700 rounded-lg p-4">
                  <div className="text-2xl mb-2">🤔</div>
                  <div className="text-slate-300">미래걱정</div>
                  <div className="text-2xl font-bold text-indigo-400">{Math.ceil(todayEntries.length * 0.1)}개</div>
                </div>
              </div>
            </section>

            {/* Section 4: 성찰 질문 */}
            <section className="bg-slate-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-indigo-400 mb-4">4. 성찰 질문</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-indigo-400 font-bold mt-1">•</span>
                  <p className="text-slate-300">
                    오늘 떠오른 생각들 중에서, 어떤 감정이 가장 자주 느껴졌나요?
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-indigo-400 font-bold mt-1">•</span>
                  <p className="text-slate-300">
                    이 중에서 5분 안에 해결할 수 있는 작은 일이 있을까요?
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-indigo-400 font-bold mt-1">•</span>
                  <p className="text-slate-300">
                    오늘 스스로에게 '해야 한다'는 말을 많이 하진 않았나요?
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: 마무리 격려 */}
            <section className="bg-gradient-to-r from-indigo-900 to-slate-800 rounded-lg p-6 text-center">
              <p className="text-slate-200 text-lg leading-relaxed">
                오늘 하루도 수고했어요. 생각이 많은 날이었지만,<br />
                이렇게 들여다보는 것만으로도 충분히 잘하고 있는 거예요.<br />
                푹 쉬세요. 🌙
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // Main view
  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Brain Dumpster</h1>
          <p className="text-slate-400">하루 동안 떠오르는 생각을 자유롭게 기록하세요</p>
        </header>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="mb-8">
          <div className="bg-slate-800 rounded-lg shadow-lg p-4">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="지금 떠오르는 생각을 자유롭게 적어보세요..."
              className="w-full min-h-[100px] p-3 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-slate-100 placeholder-slate-400"
              autoFocus
            />
            <div className="flex justify-between items-center mt-3">
              <span className="text-sm text-slate-400">
                오늘 {todayEntries.length}개의 생각
              </span>
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                기록하기
              </button>
            </div>
          </div>
        </form>

        {/* Entries List */}
        <div className="space-y-3">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-slate-100">오늘의 생각들</h2>
            {todayEntries.length > 0 && (
              <button
                onClick={handleGenerateReport}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
              >
                리포트 생성
              </button>
            )}
          </div>

          {todayEntries.length === 0 ? (
            <div className="bg-slate-800 rounded-lg shadow-lg p-8 text-center text-slate-400">
              아직 기록된 생각이 없습니다. 첫 생각을 기록해보세요!
            </div>
          ) : (
            todayEntries.map((entry) => (
              <div
                key={entry.id}
                className="bg-slate-800 rounded-lg shadow-lg p-4 hover:bg-slate-750 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="text-sm text-slate-500 mb-2">
                      {formatTime(entry.timestamp)}
                    </div>
                    <p className="text-slate-200 whitespace-pre-wrap">{entry.text}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="ml-4 text-slate-500 hover:text-red-400 transition-colors"
                    aria-label="삭제"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
