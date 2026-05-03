/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DocumentData } from '../constants';
import { Settings, QrCode, FileText, Calendar, Building2 } from 'lucide-react';

interface Props {
  data: DocumentData;
  onChange: (data: DocumentData) => void;
}

export default function Editor({ data, onChange }: Props) {
  const handleChange = (field: keyof DocumentData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full overflow-y-auto custom-scrollbar" dir="rtl">
      <div className="flex items-center gap-2 mb-6 border-b pb-4">
        <Settings className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-bold text-gray-800">تعديل بيانات المستند</h2>
      </div>

      <div className="space-y-6">
        <section>
          <div className="flex items-center gap-2 mb-3 text-blue-700">
            <QrCode className="w-4 h-4" />
            <h3 className="text-sm font-bold">رابط الكيو ار (QR Code)</h3>
          </div>
          <input
            type="text"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm transition-all"
            value={data.qrUrl}
            onChange={(e) => handleChange('qrUrl', e.target.value)}
            placeholder="أدخل رابط التوثيق هنا..."
          />
          <p className="text-[10px] text-gray-400 mt-1 mr-1">سيتم تحديث الكيو ار الموجود في أعلى المستند تلقائياً</p>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3 text-blue-700">
            <Building2 className="w-4 h-4" />
            <h3 className="text-sm font-bold">معلومات المنشأة</h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
             <div className="space-y-1">
               <label className="text-xs text-gray-500 mr-2">اسم المؤسسة</label>
               <input
                type="text"
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={data.companyNameAr}
                onChange={(e) => handleChange('companyNameAr', e.target.value)}
              />
             </div>
             <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 mr-2">رقم المنشأة</label>
                  <input
                    type="text"
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                    value={data.unifiedNumber}
                    onChange={(e) => handleChange('unifiedNumber', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-500 mr-2">السجل التجاري</label>
                  <input
                    type="text"
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                    value={data.crNumber}
                    onChange={(e) => handleChange('crNumber', e.target.value)}
                  />
                </div>
             </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3 text-blue-700">
            <Calendar className="w-4 h-4" />
            <h3 className="text-sm font-bold">التاريخ والتواصل</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
             <div className="space-y-1">
               <label className="text-xs text-gray-500 mr-2">الهاتف</label>
               <input
                type="text"
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={data.tel}
                onChange={(e) => handleChange('tel', e.target.value)}
              />
             </div>
             <div className="space-y-1">
               <label className="text-xs text-gray-500 mr-2">التاريخ</label>
               <input
                type="text"
                className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                value={data.date}
                onChange={(e) => handleChange('date', e.target.value)}
              />
             </div>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3 text-blue-700">
            <FileText className="w-4 h-4" />
            <h3 className="text-sm font-bold">محتوى العقد</h3>
          </div>
          <div className="space-y-3">
             <div className="space-y-1">
                <label className="text-xs text-gray-500 mr-2">أطراف العقد</label>
                <textarea
                  className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm h-24"
                  value={data.partiesAr}
                  onChange={(e) => handleChange('partiesAr', e.target.value)}
                />
             </div>
             <div className="space-y-1">
                <label className="text-xs text-gray-500 mr-2">نص العقد</label>
                <textarea
                  className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-sm h-64"
                  value={data.contractBodyAr}
                  onChange={(e) => handleChange('contractBodyAr', e.target.value)}
                />
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}
