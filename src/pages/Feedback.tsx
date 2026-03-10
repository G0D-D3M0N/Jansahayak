import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Headphones,
  Building2,
  Globe,
  CheckCircle,
  Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Feedback = () => {
  const { language } = useLanguage();
  const [feedbackType, setFeedbackType] = useState('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would send to backend
    console.log({ feedbackType, name, email, phone, message, rating });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setRating(0);
    }, 3000);
  };

  const feedbackTypes = [
    { id: 'general', label: language === 'hi' ? 'सामान्य प्रतिक्रिया' : 'General Feedback' },
    { id: 'complaint', label: language === 'hi' ? 'शिकायत' : 'Complaint' },
    { id: 'suggestion', label: language === 'hi' ? 'सुझाव' : 'Suggestion' },
    { id: 'appreciation', label: language === 'hi' ? 'प्रशंसा' : 'Appreciation' },
    { id: 'technical', label: language === 'hi' ? 'तकनीकी समस्या' : 'Technical Issue' },
  ];

  const contactCards = [
    {
      icon: Phone,
      title: language === 'hi' ? 'हेल्पलाइन नंबर' : 'Helpline Number',
      primary: '1800-XXX-XXXX',
      secondary: language === 'hi' ? 'टोल फ्री (24x7)' : 'Toll Free (24x7)',
      color: 'from-[#FF9933] to-orange-400',
    },
    {
      icon: Mail,
      title: language === 'hi' ? 'ईमेल सहायता' : 'Email Support',
      primary: 'help@jansahayak.in',
      secondary: language === 'hi' ? '24-48 घंटे में जवाब' : 'Response in 24-48 hours',
      color: 'from-[#138808] to-green-400',
    },
    {
      icon: Headphones,
      title: language === 'hi' ? 'लाइव चैट' : 'Live Chat',
      primary: language === 'hi' ? 'अभी चैट करें' : 'Chat Now',
      secondary: language === 'hi' ? 'सुबह 9 बजे - रात 9 बजे' : '9 AM - 9 PM',
      color: 'from-[#000080] to-blue-500',
    },
  ];

  const helpDesks = [
    {
      name: language === 'hi' ? 'केंद्रीय हेल्पडेस्क' : 'Central Helpdesk',
      address: language === 'hi' ? 'नई दिल्ली, भारत' : 'New Delhi, India',
      phone: '011-XXXX-XXXX',
      email: 'central@jansahayak.in',
      timing: language === 'hi' ? 'सोम-शनि: 9:00 AM - 6:00 PM' : 'Mon-Sat: 9:00 AM - 6:00 PM',
    },
    {
      name: language === 'hi' ? 'राज्य हेल्पडेस्क - उत्तर प्रदेश' : 'State Helpdesk - Uttar Pradesh',
      address: language === 'hi' ? 'लखनऊ, उत्तर प्रदेश' : 'Lucknow, Uttar Pradesh',
      phone: '0522-XXXX-XXXX',
      email: 'up@jansahayak.in',
      timing: language === 'hi' ? 'सोम-शनि: 10:00 AM - 5:00 PM' : 'Mon-Sat: 10:00 AM - 5:00 PM',
    },
    {
      name: language === 'hi' ? 'राज्य हेल्पडेस्क - महाराष्ट्र' : 'State Helpdesk - Maharashtra',
      address: language === 'hi' ? 'मुंबई, महाराष्ट्र' : 'Mumbai, Maharashtra',
      phone: '022-XXXX-XXXX',
      email: 'mh@jansahayak.in',
      timing: language === 'hi' ? 'सोम-शनि: 10:00 AM - 5:00 PM' : 'Mon-Sat: 10:00 AM - 5:00 PM',
    },
    {
      name: language === 'hi' ? 'राज्य हेल्पडेस्क - कर्नाटक' : 'State Helpdesk - Karnataka',
      address: language === 'hi' ? 'बेंगलुरु, कर्नाटक' : 'Bengaluru, Karnataka',
      phone: '080-XXXX-XXXX',
      email: 'ka@jansahayak.in',
      timing: language === 'hi' ? 'सोम-शनि: 10:00 AM - 5:00 PM' : 'Mon-Sat: 10:00 AM - 5:00 PM',
    },
  ];

  const faqs = [
    {
      question: language === 'hi' ? 'JANSAHAYAK क्या है?' : 'What is JANSAHAYAK?',
      answer: language === 'hi' 
        ? 'JANSAHAYAK एक नागरिक सेवा मंच है जो नागरिकों को सरकारी योजनाओं को खोजने, समझने और आवेदन करने में मदद करता है।'
        : 'JANSAHAYAK is a citizen services platform that helps citizens discover, understand, and apply for government schemes.',
    },
    {
      question: language === 'hi' ? 'मैं योजनाओं के लिए कैसे आवेदन करूं?' : 'How do I apply for schemes?',
      answer: language === 'hi'
        ? 'आप हमारी वेबसाइट पर योजना खोज सकते हैं, पात्रता जांच सकते हैं, और सीधे आधिकारिक पोर्टल पर आवेदन कर सकते हैं।'
        : 'You can search for schemes on our website, check eligibility, and apply directly on the official portal.',
    },
    {
      question: language === 'hi' ? 'क्या यह सेवा मुफ्त है?' : 'Is this service free?',
      answer: language === 'hi'
        ? 'हां, JANSAHAYAK पूरी तरह से मुफ्त है। हम किसी भी सेवा के लिए कोई शुल्क नहीं लेते।'
        : 'Yes, JANSAHAYAK is completely free. We do not charge any fees for any service.',
    },
    {
      question: language === 'hi' ? 'मेरी शिकायत का समाधान कितने दिनों में होगा?' : 'How long does it take to resolve a complaint?',
      answer: language === 'hi'
        ? 'सामान्य शिकायतों का समाधान 7-15 कार्य दिवसों में किया जाता है। जटिल मामलों में 30 दिन तक लग सकते हैं।'
        : 'General complaints are resolved within 7-15 working days. Complex cases may take up to 30 days.',
    },
    {
      question: language === 'hi' ? 'मैं अपने आवेदन की स्थिति कैसे जांचूं?' : 'How do I check my application status?',
      answer: language === 'hi'
        ? 'आप अपने आवेदन संदर्भ नंबर का उपयोग करके संबंधित योजना के आधिकारिक पोर्टल पर स्थिति जांच सकते हैं।'
        : 'You can check the status on the official portal of the respective scheme using your application reference number.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-green-50">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-[#FF9933]/10 via-white to-[#138808]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#000080] mb-4">
              {language === 'hi' ? 'सहायता एवं प्रतिक्रिया' : 'Help & Feedback'}
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {language === 'hi' 
                ? 'हम आपकी सहायता के लिए यहां हैं। अपना सवाल पूछें या प्रतिक्रिया दें।'
                : 'We are here to help you. Ask your question or share your feedback.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              >
                <div className={`h-2 bg-gradient-to-r ${card.color}`} />
                <div className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${card.color} flex items-center justify-center`}>
                    <card.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{card.title}</h3>
                  <p className="text-xl font-bold text-[#000080] mb-1">{card.primary}</p>
                  <p className="text-sm text-gray-500">{card.secondary}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content - Feedback Form & Helpdesks */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Feedback Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 sm:p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#138808] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#000080]">
                  {language === 'hi' ? 'प्रतिक्रिया फॉर्म' : 'Feedback Form'}
                </h2>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {language === 'hi' ? 'धन्यवाद!' : 'Thank You!'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'hi' 
                      ? 'आपकी प्रतिक्रिया सफलतापूर्वक प्राप्त हुई।'
                      : 'Your feedback has been received successfully.'}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Feedback Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'hi' ? 'प्रतिक्रिया का प्रकार' : 'Feedback Type'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {feedbackTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setFeedbackType(type.id)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            feedbackType === type.id
                              ? 'bg-[#000080] text-white'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {language === 'hi' ? 'आपका नाम' : 'Your Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                      placeholder={language === 'hi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {language === 'hi' ? 'ईमेल' : 'Email'} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                        placeholder={language === 'hi' ? 'ईमेल दर्ज करें' : 'Enter email'}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {language === 'hi' ? 'फोन नंबर' : 'Phone Number'}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent"
                        placeholder={language === 'hi' ? 'फोन नंबर दर्ज करें' : 'Enter phone'}
                      />
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'hi' ? 'आपका अनुभव कैसा रहा?' : 'How was your experience?'}
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-8 h-8 ${
                              star <= rating
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {language === 'hi' ? 'आपका संदेश' : 'Your Message'} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#FF9933] focus:border-transparent resize-none"
                      placeholder={language === 'hi' ? 'अपना संदेश यहां लिखें...' : 'Write your message here...'}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-[#FF9933] via-white to-[#138808] text-[#000080] font-bold rounded-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    {language === 'hi' ? 'प्रतिक्रिया भेजें' : 'Submit Feedback'}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Helpdesks */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#000080] to-blue-500 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[#000080]">
                  {language === 'hi' ? 'हेल्पडेस्क' : 'Helpdesks'}
                </h2>
              </div>

              <div className="space-y-4">
                {helpDesks.map((desk, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-semibold text-[#000080] mb-3">{desk.name}</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#FF9933]" />
                        <span>{desk.address}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-[#138808]" />
                        <span>{desk.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-[#000080]" />
                        <span>{desk.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span>{desk.timing}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#FF9933] to-[#138808] flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#000080]">
              {language === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently Asked Questions'}
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gray-50 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
                >
                  <span className="font-medium text-gray-800">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-[#000080]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-gray-600">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-[#FF9933]/10 to-orange-100 rounded-2xl p-6 text-center"
            >
              <Globe className="w-12 h-12 mx-auto mb-4 text-[#FF9933]" />
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'hi' ? 'बहुभाषी सहायता' : 'Multilingual Support'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'hi' 
                  ? '13+ भारतीय भाषाओं में सहायता उपलब्ध'
                  : 'Support available in 13+ Indian languages'}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-white to-gray-100 rounded-2xl p-6 text-center border-2 border-gray-200"
            >
              <Clock className="w-12 h-12 mx-auto mb-4 text-[#000080]" />
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'hi' ? '24/7 उपलब्ध' : '24/7 Available'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'hi' 
                  ? 'हमारा पोर्टल हमेशा उपलब्ध है'
                  : 'Our portal is always accessible'}
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-[#138808]/10 to-green-100 rounded-2xl p-6 text-center"
            >
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-[#138808]" />
              <h3 className="font-semibold text-gray-800 mb-2">
                {language === 'hi' ? '100% मुफ्त सेवा' : '100% Free Service'}
              </h3>
              <p className="text-sm text-gray-600">
                {language === 'hi' 
                  ? 'सभी सेवाएं बिल्कुल मुफ्त हैं'
                  : 'All services are completely free'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Feedback;
