/* SchemeDetails Page */
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, FileText, ExternalLink } from 'lucide-react';
import { schemes, getSchemeInLanguage, getCategoryInLanguage } from '../data/schemes';
import { useLanguage } from '../context/LanguageContext';

export default function SchemeDetails() {
  const { t, language } = useLanguage();
  const { id } = useParams();
  const scheme = schemes.find(s => s.id === id);

  if (!scheme) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">{t('schemeDetails.schemeNotFound')}</h2>
          <Link to="/schemes" className="text-[#000080] hover:underline mt-4 inline-block">{t('schemeDetails.backToSchemes')}</Link>
        </div>
      </div>
    );
  }

  const schemeData = getSchemeInLanguage(scheme, language);

  return (
    <div className="bg-white min-h-screen pb-12">
      {/* Header */}
      <div className="bg-[#000080] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/schemes" className="text-blue-200 hover:text-white flex items-center mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> {t('schemeDetails.backToSchemes')}
          </Link>
          <div className="flex items-start justify-between flex-col md:flex-row gap-4">
            <div>
              <span className="bg-[#FF9933] text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                {getCategoryInLanguage(scheme.category, language)}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-2">{schemeData.title}</h1>
            </div>
            <button className="bg-white text-[#000080] px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              {t('schemeDetails.applyNow')}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
          
          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">{t('schemeDetails.overview')}</h2>
            <p className="text-gray-700 text-lg leading-relaxed">{schemeData.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-1 bg-green-100 rounded text-green-700"><CheckCircle size={20} /></span>
                {t('schemeDetails.benefits')}
              </h2>
              <ul className="space-y-3">
                {schemeData.benefits.map((benefit: string, index: number) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-[#138808] rounded-full flex-shrink-0"></span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="p-1 bg-blue-100 rounded text-blue-700"><CheckCircle size={20} /></span>
                {t('schemeDetails.eligibility')}
              </h2>
              <ul className="space-y-3">
                {schemeData.eligibility.map((item: string, index: number) => (
                  <li key={index} className="flex items-start text-gray-700">
                    <span className="mr-2 mt-1.5 w-1.5 h-1.5 bg-[#000080] rounded-full flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="p-1 bg-orange-100 rounded text-orange-700"><FileText size={20} /></span>
              {t('schemeDetails.documentsRequired')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {schemeData.documents.map((doc: string, index: number) => (
                <div key={index} className="bg-gray-50 border border-gray-200 p-3 rounded-lg flex items-center text-gray-700">
                  <FileText className="w-4 h-4 mr-2 text-gray-400" />
                  {doc}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">{t('schemeDetails.howToApply')}</h2>
            <div className="space-y-6">
              {schemeData.applicationProcess.map((step: string, index: number) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0 mr-4">
                    <div className="w-8 h-8 rounded-full bg-[#000080] text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="pt-1">
                    <p className="text-gray-800 font-medium">{step}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-6 border-t flex justify-end">
               <button className="flex items-center gap-2 bg-[#138808] text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors shadow-lg">
                 {t('schemeDetails.proceedToApply')} <ExternalLink size={18} />
               </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
