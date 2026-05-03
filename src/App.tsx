/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { DEFAULT_DOC_DATA, DocumentData } from './constants';
import DocumentViewer from './components/DocumentViewer';
import Editor from './components/Editor';
import VerificationPage from './pages/VerificationPage';
import { LayoutDashboard, FileCheck, Eye, Download, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function Dashboard() {
  const [data, setData] = useState<DocumentData>(DEFAULT_DOC_DATA);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl shadow-inner">
            <FileCheck className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black text-gray-900 leading-tight">بوابة التوثيق الإلكتروني</h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">E-Verify Management</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-4">
             <Link to="/" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">معاينة صفحة التصديق</Link>
             <span className="text-gray-200">|</span>
             <a href="#" className="text-sm font-bold text-gray-500 hover:text-blue-600 transition-colors">الدعم الفني</a>
          </div>
          <button className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold border border-blue-100 hover:bg-blue-100 transition-all flex items-center gap-2">
            <Download className="w-4 h-4" />
            حفظ المستند
          </button>
        </div>
      </nav>

      <main className="flex-1 overflow-hidden h-[calc(100vh-73px)]">
        <div className="flex h-full">
          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-4 md:p-10 flex flex-col items-center">
            {/* Mobile Tab Toggle */}
            <div className="md:hidden flex bg-white p-1 rounded-xl mb-6 shadow-sm border border-gray-100 w-full max-w-sm">
               <button 
                onClick={() => setActiveTab('edit')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'edit' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500'}`}
               >
                 <LayoutDashboard className="w-4 h-4" />
                 تعديل
               </button>
               <button 
                onClick={() => setActiveTab('preview')}
                className={`flex-1 py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'preview' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-500'}`}
               >
                 <Eye className="w-4 h-4" />
                 معاينة
               </button>
            </div>

            <div className="w-full h-full flex flex-col md:flex-row gap-8">
               {/* Controls - Always visible on desktop, tabbed on mobile */}
               <div className={`w-full md:w-[400px] h-full ${activeTab === 'edit' ? 'block' : 'hidden md:block'}`}>
                  <Editor data={data} onChange={setData} />
               </div>

               {/* Preview */}
               <div className={`flex-1 flex justify-center py-4 px-2 ${activeTab === 'preview' ? 'block' : 'hidden md:block'}`}>
                  <motion.div 
                    key="doc-preview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-full overflow-x-auto"
                  >
                    <DocumentViewer data={data} />
                    
                    <div className="max-w-[800px] mx-auto mt-8 bg-blue-50 border border-blue-100 p-4 rounded-2xl flex gap-4 items-start shadow-sm">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Info className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-blue-800 font-bold text-sm">معلومة تهمك</h4>
                        <p className="text-blue-600 text-xs mt-1 leading-relaxed">
                          عند تغيير "رابط الكيو ار" في القائمة الجانبية، سيتم تحديث الكود في أعلى الصفحة تلقائياً. تأكد من أن الرابط يشير إلى صفحة التصديق الرسمية لضمان عمل نظام الحماية بشكل صحيح.
                        </p>
                      </div>
                    </div>
                  </motion.div>
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<VerificationPage />} />
        <Route path="/editor" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

