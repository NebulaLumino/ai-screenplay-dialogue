'use client';
import { useState } from 'react';

export default function Home() {
const [SceneContext, setSceneContext] = useState('');
const [Character1Profile, setCharacter1Profile] = useState('');
const [Character2Profile, setCharacter2Profile] = useState('');
const [TensionLevel, setTensionLevel] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scene_context, character1_profile, character2_profile, tension_level }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response');
    } catch(e: any) { setOutput('Error: ' + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Screenplay Dialogue Writer</h1>
          <p className="text-gray-400 mb-8">Generate dialogue scenes with subtext and emotional beats.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Scene Context</label><input value={SceneContext} onChange={e=>setSceneContext(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter scene context..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Character1 Profile</label><input value={Character1Profile} onChange={e=>setCharacter1Profile(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter character1 profile..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Character2 Profile</label><input value={Character2Profile} onChange={e=>setCharacter2Profile(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter character2 profile..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Tension Level</label><input value={TensionLevel} onChange={e=>setTensionLevel(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter tension level..." /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50 transition-opacity"
              style={backgroundColor: 'hsl(145,60%,50%)'}>
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}