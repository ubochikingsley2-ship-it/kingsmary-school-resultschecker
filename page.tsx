'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Search, Loader2, BookOpen, User, Calendar, Award } from 'lucide-react';

export default function ResultCheckerPage() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const { data, error: supabaseError } = await supabase
        .from('results')
        .select('*')
        .eq('code', code.trim().toUpperCase())
        .single();
      if (supabaseError) {
        setError('Invalid code. Please check and try again.');
      } else {
        setResult(data);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-blue-50">
      <div className="bg-blue-900 text-white p-12 text-center">
        <h1 className="text-5xl font-bold">KINGSMARY SCHOOLS</h1>
        <p className="text-xl mt-2">Student Result Checker Portal</p>
      </div>
      <div className="max-w-xl mx-auto -mt-8 p-6 bg-white rounded-xl shadow-lg">
        <form onSubmit={handleSearch} className="flex gap-2">
          <input 
            type="text" 
            placeholder="ENTER CODE (KM-XXXX)" 
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            className="flex-1 border p-3 rounded"
          />
          <button className="bg-blue-600 text-white px-6 py-2 rounded font-bold">CHECK</button>
        </form>
        {loading && <p className="text-center mt-4">Loading...</p>}
        {error && <p className="text-red-500 mt-4 text-center font-bold">{error}</p>}
      </div>
      {result && (
        <div className="max-w-2xl mx-auto mt-8 bg-white p-8 rounded-xl shadow-lg border-t-8 border-blue-900">
           <h2 className="text-3xl font-bold text-blue-900 border-b pb-4 uppercase">{result.student_name}</h2>
           <p className="text-gray-600 mt-2 font-bold uppercase">{result.term} - Result</p>
           <div className="grid grid-cols-2 gap-4 mt-6">
              {result.subjects.map((s: any, i: number) => (
                <div key={i} className="flex justify-between p-3 bg-gray-50 rounded">
                  <span className="font-bold uppercase">{s.subject}</span>
                  <span className="text-blue-700 font-black">{s.score}</span>
                </div>
              ))}
           </div>
           <div className="mt-8 pt-6 border-t flex justify-between items-center">
              <span className="text-xl font-bold text-gray-700 uppercase">Total Percentage:</span>
              <span className="text-4xl font-black text-blue-600">{result.percentage}</span>
           </div>
        </div>
      )}
    </div>
  );
}