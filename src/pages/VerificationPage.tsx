/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CheckCircle, ShieldCheck, XCircle, FileCheck, Calendar, Hash, Building } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export default function VerificationPage() {
  const [searchParams] = useSearchParams();
  const ref = searchParams.get('ref') || '3870821';
  const isValid = true; // Simulating a check

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center py-12 px-4 font-sans" dir="rtl">
      {/* Header Branding */}
      <div className="mb-10 text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg">
                <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tight">نظام تصديق</h1>
        </div>
        <p className="text-slate-500 font-medium tracking-wide">الخدمات الإلكترونية - بوابة التصديق الإلكتروني</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
      >
        {/* Status Banner */}
        <div className={`p-8 text-center ${isValid ? 'bg-emerald-50' : 'bg-rose-50'}`}>
          {isValid ? (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-emerald-200">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-emerald-800">مستند مصدق ومعتمد</h2>
              <p className="text-emerald-600 mt-1 font-medium">هذا المستند تم التحقق منه وهو ساري المفعول</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-rose-200">
                <XCircle className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-rose-800">تعذر التحقق من المستند</h2>
              <p className="text-rose-600 mt-1 font-medium">الرقم المرجعي غير موجود أو منتهي الصلاحية</p>
            </div>
          )}
        </div>

        {/* Document Details Table */}
        <div className="p-8">
          <h3 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-600" />
            تفاصيل المستند
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DetailItem icon={<Building className="w-4 h-4" />} label="اسم المنشأة" value="مؤسسة نيلوفر الفجر" />
            <DetailItem icon={<Hash className="w-4 h-4" />} label="الرقم المرجعي" value={ref} />
            <DetailItem icon={<Calendar className="w-4 h-4" />} label="تاريخ الإصدار" value="03-05-2026" />
            <DetailItem icon={<FileCheck className="w-4 h-4" />} label="نوع المستند" value="عقد عمل" />
          </div>

          <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100 italic text-slate-500 text-sm leading-relaxed text-center">
            "هذا التصديق إلكتروني بالكامل ولا يحتاج إلى ختم أو توقيع يدوي. تم إصداره بناءً على طلب المشترك ويعتبر مرجعياً للجهات الرسمية عند الطلب."
          </div>
        </div>

        {/* Footer info */}
        <div className="p-6 bg-slate-900 flex justify-between items-center text-white/70 text-xs">
           <p>© 2026 جميع الحقوق محفوظة لغرفة جدة</p>
           <p>نظام التوثيق الآمن - الإصدار 4.2</p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="mt-8 flex gap-4">
        <button 
          onClick={() => window.open('/3870821.pdf', '_blank')}
          className="px-6 py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-2"
        >
          تحميل نسخة PDF
        </button>
        <button 
          onClick={() => window.location.href = 'https://www.jcci.org.sa/'}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          بوابة المشتركين
        </button>
      </div>
    </div>
  );
}

function DetailItem({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 bg-white border border-slate-100 rounded-xl hover:border-blue-200 transition-all group">
      <div className="flex items-center gap-2 text-slate-400 mb-1 group-hover:text-blue-500 transition-colors">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-slate-800 font-bold">{value}</div>
    </div>
  );
}
