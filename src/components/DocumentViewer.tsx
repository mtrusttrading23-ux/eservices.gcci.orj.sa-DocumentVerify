/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QRCodeSVG } from 'qrcode.react';
import { DocumentData } from '../constants';
import { CheckCircle2 } from 'lucide-react';

interface Props {
  data: DocumentData;
}

export default function DocumentViewer({ data }: Props) {
  return (
    <div id="document-content" className="bg-white text-black p-8 shadow-2xl mx-auto max-w-[800px] font-sans border border-gray-200" dir="rtl">
      {/* Header with blue bar */}
      <div className="flex justify-between items-start border-b-2 border-blue-100 pb-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center">
            <CheckCircle2 className="text-white w-5 h-5" />
          </div>
          <div>
            <h2 className="text-blue-900 font-bold text-lg leading-none">الخدمات الإلكترونية للمشتركين</h2>
            <p className="text-blue-600 text-xs mt-1">E-Services for Subscribers</p>
          </div>
        </div>
        <div className="text-left" dir="ltr">
          <h1 className="font-bold text-xl text-gray-800">{data.companyNameAr}</h1>
          <p className="text-gray-600 font-medium">{data.companySubtitleAr}</p>
        </div>
      </div>

      {/* Main Stats and QR Section */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">رقم المنشأة :</span>
            <span>{data.unifiedNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">السجل التجاري :</span>
            <span>{data.crNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">هاتف :</span>
            <span>{data.tel}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">فاكس :</span>
            <span>{data.fax}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">تاريخ الطلب :</span>
            <span>{data.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">الرقم المرجعي :</span>
            <span>{data.refNumber}</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-white p-2 border border-gray-100 shadow-sm rounded-lg mb-2">
            <QRCodeSVG value={data.qrUrl} size={100} />
          </div>
          <p className="text-[10px] text-center text-blue-700 underline break-all max-w-[150px]">
             {data.qrUrl}
          </p>
        </div>

        <div className="space-y-1 text-xs" dir="ltr">
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">Unified Number :</span>
            <span>{data.unifiedNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">CR Number :</span>
            <span>{data.crNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">Tel :</span>
            <span>{data.tel}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">Fax :</span>
            <span>{data.fax}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">Date :</span>
            <span>{data.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-bold text-gray-500">Ref Number :</span>
            <span>{data.refNumber}</span>
          </div>
        </div>
      </div>

      {/* Middle Text */}
      <div className="text-center mb-10">
        <p className="text-sm font-medium text-gray-600">إلى من يهمه الأمر</p>
        <h3 className="text-2xl font-black mt-2 border-b-2 border-gray-900 inline-block pb-1">{data.contractTitleAr}</h3>
      </div>

      {/* Contract Content */}
      <div className="text-sm leading-relaxed text-right space-y-4 whitespace-pre-wrap">
        <div className="font-bold mb-4">{data.partiesAr}</div>
        <div>
          {data.contractBodyAr.split('\n').map((line, idx) => (
             <p key={idx} className="mb-2">{line}</p>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className="mt-12 border-t pt-6 flex justify-between items-end gap-4">
        <div className="text-[9px] text-gray-500 leading-tight w-1/3" dir="ltr">
          {data.footerCreatedByEn.split('\n').map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <div className="text-[10px] text-gray-600 font-bold space-y-1 w-1/3 text-center">
          {data.footerNotesAr.map((note, idx) => (
            <p key={idx}>{note}</p>
          ))}
        </div>

        <div className="w-1/3 flex flex-col items-center">
           <div className="w-24 opacity-80 mb-2">
              <svg viewBox="0 0 100 40" className="w-full h-auto fill-blue-900">
                <path d="M10,20 Q30,5 50,20 T90,20" fill="none" stroke="currentColor" strokeWidth="2" />
                <text x="10" y="35" className="text-[8px] font-bold fill-blue-900" style={{ fontFamily: 'sans-serif' }}>JEDDAH CHAMBER</text>
              </svg>
           </div>
           <div className="bg-blue-600 text-white px-3 py-1 rounded text-[10px] font-bold">1 / 1</div>
        </div>
      </div>
    </div>
  );
}
