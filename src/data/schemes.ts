export interface SchemeTranslation {
  title: string;
  description: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  applicationProcess: string[];
}

export interface Scheme {
  id: string;
  category: string;
  tags: string[];
  status: 'active' | 'upcoming' | 'expired';
  thumbnail: string;
  applyLink: string;
  translations: {
    en: SchemeTranslation;
    hi: SchemeTranslation;
    [key: string]: SchemeTranslation;
  };
}

export const categoryTranslations: { [key: string]: { [lang: string]: string } } = {
  'All': { en: 'All', hi: 'सभी' },
  'Housing': { en: 'Housing', hi: 'आवास' },
  'Health': { en: 'Health', hi: 'स्वास्थ्य' },
  'Agriculture': { en: 'Agriculture', hi: 'कृषि' },
  'Education': { en: 'Education', hi: 'शिक्षा' },
  'Pension': { en: 'Pension', hi: 'पेंशन' },
  'Women & Child': { en: 'Women & Child', hi: 'महिला एवं बाल' },
  'Employment': { en: 'Employment', hi: 'रोज़गार' },
  'Financial': { en: 'Financial', hi: 'वित्तीय' },
  'Rural': { en: 'Rural', hi: 'ग्रामीण' },
  'Urban': { en: 'Urban', hi: 'शहरी' }
};

export const tagTranslations: { [key: string]: { [lang: string]: string } } = {
  'Housing': { en: 'Housing', hi: 'आवास' },
  'Central Government': { en: 'Central Government', hi: 'केंद्र सरकार' },
  'Subsidy': { en: 'Subsidy', hi: 'सब्सिडी' },
  'Health': { en: 'Health', hi: 'स्वास्थ्य' },
  'Insurance': { en: 'Insurance', hi: 'बीमा' },
  'BPL': { en: 'BPL', hi: 'बीपीएल' },
  'Agriculture': { en: 'Agriculture', hi: 'कृषि' },
  'Farmers': { en: 'Farmers', hi: 'किसान' },
  'Financial Aid': { en: 'Financial Aid', hi: 'वित्तीय सहायता' },
  'Education': { en: 'Education', hi: 'शिक्षा' },
  'Students': { en: 'Students', hi: 'छात्र' },
  'Scholarship': { en: 'Scholarship', hi: 'छात्रवृत्ति' },
  'Women': { en: 'Women', hi: 'महिला' },
  'Employment': { en: 'Employment', hi: 'रोज़गार' },
  'Youth': { en: 'Youth', hi: 'युवा' },
  'Senior Citizens': { en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक' },
  'Rural': { en: 'Rural', hi: 'ग्रामीण' },
  'Urban': { en: 'Urban', hi: 'शहरी' }
};

export const schemes: Scheme[] = [
  // HOUSING SCHEMES (5)
  {
    id: '1',
    category: 'Housing',
    tags: ['Housing', 'Central Government', 'Subsidy'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=300&fit=crop',
    applyLink: 'https://pmaymis.gov.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri Awas Yojana (PMAY)',
        description: 'A flagship scheme providing affordable housing to the urban and rural poor with a vision of "Housing for All".',
        benefits: ['Financial assistance up to ₹2.67 Lakh', 'Interest subsidy on home loans', 'Priority for women ownership'],
        eligibility: ['Annual family income up to ₹18 Lakhs', 'No pucca house in any part of India', 'Indian citizen'],
        documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Details', 'Land Documents'],
        applicationProcess: ['Visit pmaymis.gov.in', 'Select Citizen Assessment', 'Fill Aadhaar details', 'Submit application']
      },
      hi: {
        title: 'प्रधानमंत्री आवास योजना (PMAY)',
        description: '"सभी के लिए आवास" के दृष्टिकोण के साथ शहरी और ग्रामीण गरीबों को किफायती आवास प्रदान करने की प्रमुख योजना।',
        benefits: ['₹2.67 लाख तक वित्तीय सहायता', 'होम लोन पर ब्याज सब्सिडी', 'महिला स्वामित्व को प्राथमिकता'],
        eligibility: ['वार्षिक पारिवारिक आय ₹18 लाख तक', 'भारत में कहीं भी पक्का मकान नहीं', 'भारतीय नागरिक'],
        documents: ['आधार कार्ड', 'आय प्रमाण पत्र', 'बैंक खाता विवरण', 'भूमि दस्तावेज'],
        applicationProcess: ['pmaymis.gov.in पर जाएं', 'नागरिक मूल्यांकन चुनें', 'आधार विवरण भरें', 'आवेदन जमा करें']
      }
    }
  },
  {
    id: '2',
    category: 'Housing',
    tags: ['Housing', 'Rural', 'BPL'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1595814433015-e6f5ce69614e?w=400&h=300&fit=crop',
    applyLink: 'https://pmayg.nic.in/',
    translations: {
      en: {
        title: 'PMAY Gramin (Rural Housing)',
        description: 'Housing scheme for rural areas providing pucca houses with basic amenities to homeless and those living in kutcha houses.',
        benefits: ['₹1.20 Lakh in plains, ₹1.30 Lakh in hilly areas', 'Toilet construction support', 'MGNREGA wage for 90/95 days'],
        eligibility: ['BPL families in rural areas', 'Homeless or living in kutcha house', 'Listed in SECC 2011'],
        documents: ['Aadhaar Card', 'BPL Card', 'Bank Account', 'Land Documents'],
        applicationProcess: ['Apply through Gram Panchayat', 'Verification by officials', 'Approval and fund release', 'Construction monitoring']
      },
      hi: {
        title: 'पीएमएवाई ग्रामीण (ग्रामीण आवास)',
        description: 'ग्रामीण क्षेत्रों के लिए आवास योजना जो बेघरों और कच्चे मकानों में रहने वालों को बुनियादी सुविधाओं के साथ पक्के मकान प्रदान करती है।',
        benefits: ['मैदानी क्षेत्रों में ₹1.20 लाख, पहाड़ी क्षेत्रों में ₹1.30 लाख', 'शौचालय निर्माण सहायता', 'मनरेगा के तहत 90/95 दिन का वेतन'],
        eligibility: ['ग्रामीण क्षेत्रों में BPL परिवार', 'बेघर या कच्चे मकान में रहने वाले', 'SECC 2011 में सूचीबद्ध'],
        documents: ['आधार कार्ड', 'BPL कार्ड', 'बैंक खाता', 'भूमि दस्तावेज'],
        applicationProcess: ['ग्राम पंचायत के माध्यम से आवेदन करें', 'अधिकारियों द्वारा सत्यापन', 'अनुमोदन और धन जारी', 'निर्माण निगरानी']
      }
    }
  },

  // HEALTH SCHEMES (5)
  {
    id: '3',
    category: 'Health',
    tags: ['Health', 'Insurance', 'BPL'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=300&fit=crop',
    applyLink: 'https://pmjay.gov.in/',
    translations: {
      en: {
        title: 'Ayushman Bharat - PMJAY',
        description: 'World\'s largest health insurance scheme providing ₹5 Lakh coverage per family per year for secondary and tertiary hospitalization.',
        benefits: ['₹5 Lakh health cover per year', 'Cashless treatment at 25,000+ hospitals', 'No age limit or family size restriction'],
        eligibility: ['Families in SECC 2011 database', 'Deprived rural & urban families', 'No existing health insurance'],
        documents: ['Aadhaar Card', 'Ration Card', 'SECC Family ID', 'Mobile Number'],
        applicationProcess: ['Check eligibility at pmjay.gov.in', 'Visit nearest CSC', 'Get Golden Card issued', 'Avail free treatment']
      },
      hi: {
        title: 'आयुष्मान भारत - पीएमजेएवाई',
        description: 'विश्व की सबसे बड़ी स्वास्थ्य बीमा योजना जो प्रति परिवार प्रति वर्ष ₹5 लाख का कवरेज प्रदान करती है।',
        benefits: ['प्रति वर्ष ₹5 लाख स्वास्थ्य कवर', '25,000+ अस्पतालों में कैशलेस उपचार', 'कोई आयु सीमा या परिवार आकार प्रतिबंध नहीं'],
        eligibility: ['SECC 2011 डेटाबेस में परिवार', 'वंचित ग्रामीण और शहरी परिवार', 'कोई मौजूदा स्वास्थ्य बीमा नहीं'],
        documents: ['आधार कार्ड', 'राशन कार्ड', 'SECC परिवार आईडी', 'मोबाइल नंबर'],
        applicationProcess: ['pmjay.gov.in पर पात्रता जांचें', 'निकटतम CSC पर जाएं', 'गोल्डन कार्ड प्राप्त करें', 'मुफ्त उपचार प्राप्त करें']
      }
    }
  },
  {
    id: '4',
    category: 'Health',
    tags: ['Health', 'Central Government'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop',
    applyLink: 'https://abdm.gov.in/',
    translations: {
      en: {
        title: 'Ayushman Bharat Digital Mission',
        description: 'Creating digital health IDs for citizens and digitizing healthcare ecosystem for seamless access to health records.',
        benefits: ['Unique Health ID (ABHA)', 'Digital health records access', 'Easy doctor appointment booking'],
        eligibility: ['All Indian citizens', 'Valid Aadhaar or mobile number', 'No income restrictions'],
        documents: ['Aadhaar Card', 'Mobile Number', 'Email (optional)'],
        applicationProcess: ['Visit abdm.gov.in', 'Create ABHA ID', 'Link health records', 'Access digital services']
      },
      hi: {
        title: 'आयुष्मान भारत डिजिटल मिशन',
        description: 'नागरिकों के लिए डिजिटल स्वास्थ्य आईडी बनाना और स्वास्थ्य रिकॉर्ड तक निर्बाध पहुंच के लिए स्वास्थ्य पारिस्थितिकी तंत्र को डिजिटल बनाना।',
        benefits: ['अद्वितीय स्वास्थ्य आईडी (ABHA)', 'डिजिटल स्वास्थ्य रिकॉर्ड एक्सेस', 'आसान डॉक्टर अपॉइंटमेंट बुकिंग'],
        eligibility: ['सभी भारतीय नागरिक', 'वैध आधार या मोबाइल नंबर', 'कोई आय प्रतिबंध नहीं'],
        documents: ['आधार कार्ड', 'मोबाइल नंबर', 'ईमेल (वैकल्पिक)'],
        applicationProcess: ['abdm.gov.in पर जाएं', 'ABHA आईडी बनाएं', 'स्वास्थ्य रिकॉर्ड लिंक करें', 'डिजिटल सेवाएं एक्सेस करें']
      }
    }
  },
  {
    id: '5',
    category: 'Health',
    tags: ['Health', 'Women'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22?w=400&h=300&fit=crop',
    applyLink: 'https://pmsma.nhp.gov.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri Surakshit Matritva Abhiyan',
        description: 'Free antenatal care for pregnant women on 9th of every month at government health facilities.',
        benefits: ['Free health checkups', 'High-risk pregnancy identification', 'Specialist doctor consultation'],
        eligibility: ['All pregnant women', 'In 2nd or 3rd trimester', 'No income criteria'],
        documents: ['Pregnancy Card', 'Aadhaar Card', 'Any ID proof'],
        applicationProcess: ['Visit nearest PHC/CHC on 9th', 'Register at facility', 'Get free checkup', 'Follow medical advice']
      },
      hi: {
        title: 'प्रधानमंत्री सुरक्षित मातृत्व अभियान',
        description: 'सरकारी स्वास्थ्य सुविधाओं में हर महीने की 9 तारीख को गर्भवती महिलाओं के लिए मुफ्त प्रसवपूर्व देखभाल।',
        benefits: ['मुफ्त स्वास्थ्य जांच', 'उच्च जोखिम गर्भावस्था पहचान', 'विशेषज्ञ डॉक्टर परामर्श'],
        eligibility: ['सभी गर्भवती महिलाएं', 'दूसरी या तीसरी तिमाही में', 'कोई आय मानदंड नहीं'],
        documents: ['गर्भावस्था कार्ड', 'आधार कार्ड', 'कोई पहचान प्रमाण'],
        applicationProcess: ['9 तारीख को निकटतम PHC/CHC जाएं', 'सुविधा पर पंजीकरण करें', 'मुफ्त जांच करवाएं', 'चिकित्सा सलाह का पालन करें']
      }
    }
  },

  // AGRICULTURE SCHEMES (6)
  {
    id: '6',
    category: 'Agriculture',
    tags: ['Agriculture', 'Farmers', 'Financial Aid'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop',
    applyLink: 'https://pmkisan.gov.in/',
    translations: {
      en: {
        title: 'PM Kisan Samman Nidhi',
        description: 'Direct income support of ₹6,000 per year to farmer families in three equal installments.',
        benefits: ['₹6,000 per year (₹2,000 x 3)', 'Direct bank transfer', 'No intermediaries'],
        eligibility: ['All landholding farmers', 'Cultivable land ownership', 'Indian citizenship'],
        documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Mobile Number'],
        applicationProcess: ['Visit pmkisan.gov.in', 'Register with Aadhaar', 'Submit land details', 'Track payment status']
      },
      hi: {
        title: 'पीएम किसान सम्मान निधि',
        description: 'किसान परिवारों को तीन समान किस्तों में प्रति वर्ष ₹6,000 की प्रत्यक्ष आय सहायता।',
        benefits: ['प्रति वर्ष ₹6,000 (₹2,000 x 3)', 'सीधे बैंक ट्रांसफर', 'कोई बिचौलिया नहीं'],
        eligibility: ['सभी भूमिधारक किसान', 'खेती योग्य भूमि स्वामित्व', 'भारतीय नागरिकता'],
        documents: ['आधार कार्ड', 'भूमि रिकॉर्ड', 'बैंक खाता', 'मोबाइल नंबर'],
        applicationProcess: ['pmkisan.gov.in पर जाएं', 'आधार से पंजीकरण करें', 'भूमि विवरण जमा करें', 'भुगतान स्थिति ट्रैक करें']
      }
    }
  },
  {
    id: '7',
    category: 'Agriculture',
    tags: ['Agriculture', 'Insurance', 'Farmers'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&h=300&fit=crop',
    applyLink: 'https://pmfby.gov.in/',
    translations: {
      en: {
        title: 'PM Fasal Bima Yojana',
        description: 'Crop insurance scheme to provide financial support to farmers suffering crop loss due to natural calamities.',
        benefits: ['Low premium: 2% for Kharif, 1.5% for Rabi', 'Full sum insured coverage', 'Quick claim settlement'],
        eligibility: ['All farmers growing notified crops', 'Loanee and non-loanee farmers', 'Sharecroppers and tenant farmers'],
        documents: ['Land Records', 'Aadhaar Card', 'Bank Account', 'Sowing Certificate'],
        applicationProcess: ['Apply at bank or CSC', 'Pay premium amount', 'Get policy document', 'File claim if loss occurs']
      },
      hi: {
        title: 'पीएम फसल बीमा योजना',
        description: 'प्राकृतिक आपदाओं के कारण फसल नुकसान झेलने वाले किसानों को वित्तीय सहायता प्रदान करने वाली फसल बीमा योजना।',
        benefits: ['कम प्रीमियम: खरीफ के लिए 2%, रबी के लिए 1.5%', 'पूर्ण बीमित राशि कवरेज', 'त्वरित दावा निपटान'],
        eligibility: ['अधिसूचित फसलें उगाने वाले सभी किसान', 'ऋणी और गैर-ऋणी किसान', 'बटाईदार और किरायेदार किसान'],
        documents: ['भूमि रिकॉर्ड', 'आधार कार्ड', 'बैंक खाता', 'बुवाई प्रमाण पत्र'],
        applicationProcess: ['बैंक या CSC पर आवेदन करें', 'प्रीमियम राशि का भुगतान करें', 'पॉलिसी दस्तावेज प्राप्त करें', 'नुकसान होने पर दावा दायर करें']
      }
    }
  },
  {
    id: '8',
    category: 'Agriculture',
    tags: ['Agriculture', 'Financial Aid', 'Farmers'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=400&h=300&fit=crop',
    applyLink: 'https://www.india.gov.in/kisan-credit-card',
    translations: {
      en: {
        title: 'Kisan Credit Card (KCC)',
        description: 'Credit facility for farmers to meet agricultural needs, purchase equipment, and manage emergencies.',
        benefits: ['Credit limit up to ₹3 Lakh', 'Low interest rate 4%', 'Interest subvention benefit', 'Crop insurance included'],
        eligibility: ['Owner cultivators', 'Tenant farmers', 'Self-help groups of farmers'],
        documents: ['Land Documents', 'Aadhaar Card', 'PAN Card', 'Passport Photo'],
        applicationProcess: ['Apply at any bank branch', 'Submit land documents', 'Verification by bank', 'KCC card issued']
      },
      hi: {
        title: 'किसान क्रेडिट कार्ड (KCC)',
        description: 'किसानों को कृषि आवश्यकताओं, उपकरण खरीद और आपात स्थितियों के प्रबंधन के लिए ऋण सुविधा।',
        benefits: ['₹3 लाख तक क्रेडिट सीमा', '4% कम ब्याज दर', 'ब्याज छूट लाभ', 'फसल बीमा शामिल'],
        eligibility: ['स्वामी किसान', 'किरायेदार किसान', 'किसानों के स्वयं सहायता समूह'],
        documents: ['भूमि दस्तावेज', 'आधार कार्ड', 'पैन कार्ड', 'पासपोर्ट फोटो'],
        applicationProcess: ['किसी भी बैंक शाखा में आवेदन करें', 'भूमि दस्तावेज जमा करें', 'बैंक द्वारा सत्यापन', 'KCC कार्ड जारी']
      }
    }
  },
  {
    id: '9',
    category: 'Agriculture',
    tags: ['Agriculture', 'Subsidy', 'Farmers'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&h=300&fit=crop',
    applyLink: 'https://pmksy.gov.in/',
    translations: {
      en: {
        title: 'PM Krishi Sinchai Yojana',
        description: 'Irrigation scheme to ensure access to water for every farm (Har Khet Ko Pani) and improve water use efficiency.',
        benefits: ['Subsidy on drip/sprinkler irrigation', 'Micro irrigation support', 'Water storage and conservation'],
        eligibility: ['All farmers', 'Water User Associations', 'Farmer Producer Organizations'],
        documents: ['Land Documents', 'Aadhaar Card', 'Bank Account', 'Irrigation Plan'],
        applicationProcess: ['Apply through state agriculture dept', 'Submit irrigation proposal', 'Technical verification', 'Subsidy release']
      },
      hi: {
        title: 'पीएम कृषि सिंचाई योजना',
        description: 'हर खेत को पानी सुनिश्चित करने और जल उपयोग दक्षता में सुधार करने के लिए सिंचाई योजना।',
        benefits: ['ड्रिप/स्प्रिंकलर सिंचाई पर सब्सिडी', 'सूक्ष्म सिंचाई सहायता', 'जल भंडारण और संरक्षण'],
        eligibility: ['सभी किसान', 'जल उपयोगकर्ता संघ', 'किसान उत्पादक संगठन'],
        documents: ['भूमि दस्तावेज', 'आधार कार्ड', 'बैंक खाता', 'सिंचाई योजना'],
        applicationProcess: ['राज्य कृषि विभाग के माध्यम से आवेदन करें', 'सिंचाई प्रस्ताव जमा करें', 'तकनीकी सत्यापन', 'सब्सिडी जारी']
      }
    }
  },
  {
    id: '10',
    category: 'Agriculture',
    tags: ['Agriculture', 'Financial Aid'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=400&h=300&fit=crop',
    applyLink: 'https://www.e-nam.gov.in/',
    translations: {
      en: {
        title: 'e-NAM (Electronic National Agriculture Market)',
        description: 'Online trading platform for agricultural commodities providing better price discovery and transparent auction.',
        benefits: ['Better prices for produce', 'Transparent bidding system', 'Direct payment to bank account'],
        eligibility: ['All farmers', 'Traders and buyers', 'Commission agents'],
        documents: ['Aadhaar Card', 'Bank Account', 'Mobile Number'],
        applicationProcess: ['Register at e-nam.gov.in', 'Link bank account', 'Bring produce to e-NAM mandi', 'Get best price through auction']
      },
      hi: {
        title: 'ई-नाम (इलेक्ट्रॉनिक राष्ट्रीय कृषि बाजार)',
        description: 'कृषि वस्तुओं के लिए ऑनलाइन व्यापार मंच जो बेहतर मूल्य खोज और पारदर्शी नीलामी प्रदान करता है।',
        benefits: ['उपज के लिए बेहतर मूल्य', 'पारदर्शी बोली प्रणाली', 'बैंक खाते में सीधा भुगतान'],
        eligibility: ['सभी किसान', 'व्यापारी और खरीदार', 'कमीशन एजेंट'],
        documents: ['आधार कार्ड', 'बैंक खाता', 'मोबाइल नंबर'],
        applicationProcess: ['e-nam.gov.in पर पंजीकरण करें', 'बैंक खाता लिंक करें', 'ई-नाम मंडी में उपज लाएं', 'नीलामी से सर्वोत्तम मूल्य प्राप्त करें']
      }
    }
  },

  // EDUCATION SCHEMES (5)
  {
    id: '11',
    category: 'Education',
    tags: ['Education', 'Students', 'Scholarship'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop',
    applyLink: 'https://scholarships.gov.in/',
    translations: {
      en: {
        title: 'National Scholarship Portal (NSP)',
        description: 'One-stop platform for various scholarship schemes by Central and State Governments for students.',
        benefits: ['Multiple scholarship options', 'Direct bank transfer', 'Track application status online'],
        eligibility: ['Students enrolled in recognized institutions', 'Merit and means-based criteria', 'Various categories available'],
        documents: ['Aadhaar Card', 'Mark Sheets', 'Income Certificate', 'Bank Account', 'Institution Verification'],
        applicationProcess: ['Register at scholarships.gov.in', 'Fill application form', 'Upload documents', 'Submit for verification']
      },
      hi: {
        title: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP)',
        description: 'छात्रों के लिए केंद्र और राज्य सरकारों की विभिन्न छात्रवृत्ति योजनाओं के लिए एक-स्टॉप प्लेटफॉर्म।',
        benefits: ['कई छात्रवृत्ति विकल्प', 'सीधे बैंक ट्रांसफर', 'ऑनलाइन आवेदन स्थिति ट्रैक करें'],
        eligibility: ['मान्यता प्राप्त संस्थानों में नामांकित छात्र', 'योग्यता और साधन-आधारित मानदंड', 'विभिन्न श्रेणियां उपलब्ध'],
        documents: ['आधार कार्ड', 'अंक पत्र', 'आय प्रमाण पत्र', 'बैंक खाता', 'संस्थान सत्यापन'],
        applicationProcess: ['scholarships.gov.in पर पंजीकरण करें', 'आवेदन पत्र भरें', 'दस्तावेज अपलोड करें', 'सत्यापन के लिए जमा करें']
      }
    }
  },
  {
    id: '12',
    category: 'Education',
    tags: ['Education', 'Students', 'Central Government'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=300&fit=crop',
    applyLink: 'https://www.education.gov.in/pm-vidyalaxmi',
    translations: {
      en: {
        title: 'PM Vidya Lakshmi (Education Loan)',
        description: 'Portal for students seeking education loans for higher studies in India and abroad.',
        benefits: ['Single platform for multiple bank loans', 'Compare interest rates', 'Track loan application'],
        eligibility: ['Students admitted to recognized courses', 'Indian citizens', 'Co-borrower required for large loans'],
        documents: ['Admission Letter', 'Mark Sheets', 'Aadhaar Card', 'Income Proof', 'Collateral documents'],
        applicationProcess: ['Register at vidyalakshmi.co.in', 'Fill Common Application Form', 'Apply to multiple banks', 'Track status online']
      },
      hi: {
        title: 'पीएम विद्या लक्ष्मी (शिक्षा ऋण)',
        description: 'भारत और विदेश में उच्च अध्ययन के लिए शिक्षा ऋण चाहने वाले छात्रों के लिए पोर्टल।',
        benefits: ['कई बैंक ऋणों के लिए एकल मंच', 'ब्याज दरों की तुलना करें', 'ऋण आवेदन ट्रैक करें'],
        eligibility: ['मान्यता प्राप्त पाठ्यक्रमों में प्रवेशित छात्र', 'भारतीय नागरिक', 'बड़े ऋणों के लिए सह-उधारकर्ता आवश्यक'],
        documents: ['प्रवेश पत्र', 'अंक पत्र', 'आधार कार्ड', 'आय प्रमाण', 'संपार्श्विक दस्तावेज'],
        applicationProcess: ['vidyalakshmi.co.in पर पंजीकरण करें', 'सामान्य आवेदन पत्र भरें', 'कई बैंकों में आवेदन करें', 'ऑनलाइन स्थिति ट्रैक करें']
      }
    }
  },
  {
    id: '13',
    category: 'Education',
    tags: ['Education', 'Students'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=400&h=300&fit=crop',
    applyLink: 'https://diksha.gov.in/',
    translations: {
      en: {
        title: 'DIKSHA - Digital Learning Platform',
        description: 'National platform for school education providing digital content, courses, and resources for teachers and students.',
        benefits: ['Free digital textbooks', 'Interactive learning content', 'Teacher training courses'],
        eligibility: ['All students and teachers', 'No registration required for content', 'Available in multiple languages'],
        documents: ['None required for basic access'],
        applicationProcess: ['Download DIKSHA app', 'Browse courses and content', 'Scan QR codes in textbooks', 'Learn at your own pace']
      },
      hi: {
        title: 'दीक्षा - डिजिटल लर्निंग प्लेटफॉर्म',
        description: 'स्कूली शिक्षा के लिए राष्ट्रीय मंच जो शिक्षकों और छात्रों के लिए डिजिटल सामग्री, पाठ्यक्रम और संसाधन प्रदान करता है।',
        benefits: ['मुफ्त डिजिटल पाठ्यपुस्तकें', 'इंटरैक्टिव लर्निंग सामग्री', 'शिक्षक प्रशिक्षण पाठ्यक्रम'],
        eligibility: ['सभी छात्र और शिक्षक', 'सामग्री के लिए पंजीकरण आवश्यक नहीं', 'कई भाषाओं में उपलब्ध'],
        documents: ['बुनियादी पहुंच के लिए कोई आवश्यक नहीं'],
        applicationProcess: ['दीक्षा ऐप डाउनलोड करें', 'पाठ्यक्रम और सामग्री ब्राउज़ करें', 'पाठ्यपुस्तकों में QR कोड स्कैन करें', 'अपनी गति से सीखें']
      }
    }
  },
  {
    id: '14',
    category: 'Education',
    tags: ['Education', 'Women', 'Scholarship'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
    applyLink: 'https://www.india.gov.in/beti-bachao-beti-padhao',
    translations: {
      en: {
        title: 'Beti Bachao Beti Padhao',
        description: 'Campaign to address declining Child Sex Ratio and empower the girl child through education.',
        benefits: ['Awareness about girl child education', 'Sukanya Samriddhi Yojana linkage', 'Community engagement'],
        eligibility: ['Girl children below 10 years', 'All Indian families', 'No income restrictions'],
        documents: ['Birth Certificate', 'Aadhaar Card', 'Parent ID proof'],
        applicationProcess: ['Visit local Anganwadi', 'Register girl child', 'Open Sukanya Samriddhi account', 'Avail education benefits']
      },
      hi: {
        title: 'बेटी बचाओ बेटी पढ़ाओ',
        description: 'घटते बाल लिंग अनुपात को संबोधित करने और शिक्षा के माध्यम से बालिकाओं को सशक्त बनाने का अभियान।',
        benefits: ['बालिका शिक्षा के बारे में जागरूकता', 'सुकन्या समृद्धि योजना लिंकेज', 'सामुदायिक भागीदारी'],
        eligibility: ['10 वर्ष से कम आयु की बालिकाएं', 'सभी भारतीय परिवार', 'कोई आय प्रतिबंध नहीं'],
        documents: ['जन्म प्रमाण पत्र', 'आधार कार्ड', 'माता-पिता पहचान प्रमाण'],
        applicationProcess: ['स्थानीय आंगनवाड़ी जाएं', 'बालिका का पंजीकरण करें', 'सुकन्या समृद्धि खाता खोलें', 'शिक्षा लाभ प्राप्त करें']
      }
    }
  },

  // WOMEN & CHILD SCHEMES (4)
  {
    id: '15',
    category: 'Women & Child',
    tags: ['Women', 'Financial Aid', 'Central Government'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=400&h=300&fit=crop',
    applyLink: 'https://wcd.nic.in/pmmvy',
    translations: {
      en: {
        title: 'Pradhan Mantri Matru Vandana Yojana',
        description: 'Maternity benefit program providing ₹5,000 to pregnant women and lactating mothers for first live birth.',
        benefits: ['₹5,000 in three installments', 'Nutritional support', 'Wage compensation during pregnancy'],
        eligibility: ['Pregnant women for first child', 'Age 19 years and above', 'Not government employees'],
        documents: ['Aadhaar Card', 'Bank Account', 'MCP Card', 'Pregnancy Registration'],
        applicationProcess: ['Register at Anganwadi Centre', 'Submit required forms', 'Complete ANC checkups', 'Receive benefits in installments']
      },
      hi: {
        title: 'प्रधानमंत्री मातृ वंदना योजना',
        description: 'पहले जीवित जन्म के लिए गर्भवती महिलाओं और स्तनपान कराने वाली माताओं को ₹5,000 प्रदान करने वाला मातृत्व लाभ कार्यक्रम।',
        benefits: ['तीन किस्तों में ₹5,000', 'पोषण सहायता', 'गर्भावस्था के दौरान वेतन मुआवजा'],
        eligibility: ['पहले बच्चे के लिए गर्भवती महिलाएं', '19 वर्ष और उससे अधिक आयु', 'सरकारी कर्मचारी नहीं'],
        documents: ['आधार कार्ड', 'बैंक खाता', 'MCP कार्ड', 'गर्भावस्था पंजीकरण'],
        applicationProcess: ['आंगनवाड़ी केंद्र पर पंजीकरण करें', 'आवश्यक फॉर्म जमा करें', 'ANC जांच पूरी करें', 'किस्तों में लाभ प्राप्त करें']
      }
    }
  },
  {
    id: '16',
    category: 'Women & Child',
    tags: ['Women', 'Financial Aid'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=400&h=300&fit=crop',
    applyLink: 'https://www.nari.nic.in/',
    translations: {
      en: {
        title: 'Sukanya Samriddhi Yojana',
        description: 'Small savings scheme for girl child with high interest rate and tax benefits.',
        benefits: ['High interest rate (~8%)', 'Tax benefits under 80C', 'Partial withdrawal for education at 18'],
        eligibility: ['Girl child below 10 years', 'Only 2 accounts per family', 'Indian resident'],
        documents: ['Birth Certificate of girl', 'Parent Aadhaar Card', 'Address Proof', 'Passport Photo'],
        applicationProcess: ['Visit post office or bank', 'Fill application form', 'Deposit minimum ₹250', 'Get passbook']
      },
      hi: {
        title: 'सुकन्या समृद्धि योजना',
        description: 'उच्च ब्याज दर और कर लाभ के साथ बालिकाओं के लिए छोटी बचत योजना।',
        benefits: ['उच्च ब्याज दर (~8%)', '80C के तहत कर लाभ', '18 पर शिक्षा के लिए आंशिक निकासी'],
        eligibility: ['10 वर्ष से कम आयु की बालिका', 'प्रति परिवार केवल 2 खाते', 'भारतीय निवासी'],
        documents: ['बालिका का जन्म प्रमाण पत्र', 'माता-पिता आधार कार्ड', 'पता प्रमाण', 'पासपोर्ट फोटो'],
        applicationProcess: ['डाकघर या बैंक जाएं', 'आवेदन पत्र भरें', 'न्यूनतम ₹250 जमा करें', 'पासबुक प्राप्त करें']
      }
    }
  },
  {
    id: '17',
    category: 'Women & Child',
    tags: ['Women', 'Employment'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1594608661623-aa0bd3a69d98?w=400&h=300&fit=crop',
    applyLink: 'https://www.nari.nic.in/',
    translations: {
      en: {
        title: 'Mahila E-Haat',
        description: 'Online marketing platform for women entrepreneurs to showcase and sell their products.',
        benefits: ['Direct market access', 'No middlemen', 'Nationwide customer reach'],
        eligibility: ['Women entrepreneurs', 'Self-help groups', 'Women-owned MSMEs'],
        documents: ['Aadhaar Card', 'Business details', 'Bank Account', 'Product photos'],
        applicationProcess: ['Register at mahilaehaat-rmk.gov.in', 'Upload product catalog', 'Set prices', 'Receive orders and payments']
      },
      hi: {
        title: 'महिला ई-हाट',
        description: 'महिला उद्यमियों के लिए अपने उत्पादों को प्रदर्शित और बेचने के लिए ऑनलाइन मार्केटिंग प्लेटफॉर्म।',
        benefits: ['सीधी बाजार पहुंच', 'कोई बिचौलिया नहीं', 'देशव्यापी ग्राहक पहुंच'],
        eligibility: ['महिला उद्यमी', 'स्वयं सहायता समूह', 'महिला-स्वामित्व वाले MSME'],
        documents: ['आधार कार्ड', 'व्यवसाय विवरण', 'बैंक खाता', 'उत्पाद फोटो'],
        applicationProcess: ['mahilaehaat-rmk.gov.in पर पंजीकरण करें', 'उत्पाद कैटलॉग अपलोड करें', 'मूल्य निर्धारित करें', 'ऑर्डर और भुगतान प्राप्त करें']
      }
    }
  },

  // EMPLOYMENT SCHEMES (4)
  {
    id: '18',
    category: 'Employment',
    tags: ['Employment', 'Youth', 'Central Government'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
    applyLink: 'https://www.skillindia.gov.in/',
    translations: {
      en: {
        title: 'Skill India Mission (PMKVY)',
        description: 'Flagship skill training program to enable youth to take up industry-relevant skill training.',
        benefits: ['Free skill training', 'Industry-recognized certification', 'Placement assistance'],
        eligibility: ['Indian citizens', 'Age 15-59 years', 'Class 10 pass (varies by course)'],
        documents: ['Aadhaar Card', 'Educational Certificates', 'Bank Account', 'Passport Photo'],
        applicationProcess: ['Register at pmkvyofficial.org', 'Choose skill course', 'Join training center', 'Get certified and placed']
      },
      hi: {
        title: 'स्किल इंडिया मिशन (PMKVY)',
        description: 'युवाओं को उद्योग-प्रासंगिक कौशल प्रशिक्षण लेने में सक्षम बनाने के लिए प्रमुख कौशल प्रशिक्षण कार्यक्रम।',
        benefits: ['मुफ्त कौशल प्रशिक्षण', 'उद्योग-मान्यता प्राप्त प्रमाणन', 'प्लेसमेंट सहायता'],
        eligibility: ['भारतीय नागरिक', '15-59 वर्ष आयु', 'कक्षा 10 पास (पाठ्यक्रम के अनुसार भिन्न)'],
        documents: ['आधार कार्ड', 'शैक्षिक प्रमाण पत्र', 'बैंक खाता', 'पासपोर्ट फोटो'],
        applicationProcess: ['pmkvyofficial.org पर पंजीकरण करें', 'कौशल पाठ्यक्रम चुनें', 'प्रशिक्षण केंद्र से जुड़ें', 'प्रमाणित हों और नियुक्त हों']
      }
    }
  },
  {
    id: '19',
    category: 'Employment',
    tags: ['Employment', 'Rural', 'Central Government'],
    status: 'active',
    thumbnail: 'https://images.unsplash.com/photo-1574757988498-20e0b12bbaf0?w=400&h=300&fit=crop',
    applyLink: 'https://nrega.nic.in/',
    translations: {
      en: {
        title: 'MGNREGA (Job Guarantee Scheme)',
        description: 'Guarantees 100 days of wage employment per year to rural households for unskilled manual work.',
        benefits: ['100 days guaranteed employment', 'Minimum wage payment', 'Work within 5 km of village'],
        eligibility: ['Rural households', 'Adult members willing to do unskilled work', 'No skill requirement'],
        documents: ['Job Card', 'Aadhaar Card', 'Bank Account'],
        applicationProcess: ['Apply at Gram Panchayat', 'Get Job Card issued', 'Demand work when needed', 'Work and receive wages']
      },
      hi: {
        title: 'मनरेगा (रोजगार गारंटी योजना)',
        description: 'ग्रामीण परिवारों को अकुशल शारीरिक कार्य के लिए प्रति वर्ष 100 दिनों के वेतन रोजगार की गारंटी।',
        benefits: ['100 दिन गारंटीकृत रोजगार', 'न्यूनतम वेतन भुगतान', 'गांव के 5 किमी के भीतर काम'],
        eligibility: ['ग्रामीण परिवार', 'अकुशल काम करने के इच्छुक वयस्क सदस्य', 'कोई कौशल आवश्यकता नहीं'],
        documents: ['जॉब कार्ड', 'आधार कार्ड', 'बैंक खाता'],
        applicationProcess: ['ग्राम पंचायत में आवेदन करें', 'जॉब कार्ड जारी करवाएं', 'जरूरत पड़ने पर काम की मांग करें', 'काम करें और वेतन प्राप्त करें']
      }
    }
  },
  {
    id: '20',
    category: 'Employment',
    tags: ['Employment', 'Youth'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2017/10/31/09/55/dream-job-2904780_640.jpg',
    applyLink: 'https://www.ncs.gov.in/',
    translations: {
      en: {
        title: 'National Career Service (NCS)',
        description: 'Portal connecting job seekers with employers, providing career counseling and skill development opportunities.',
        benefits: ['Free job matching', 'Career counseling', 'Skill courses information'],
        eligibility: ['All job seekers', 'Employers for job posting', 'No age/income restrictions'],
        documents: ['Aadhaar Card', 'Educational Certificates', 'Resume'],
        applicationProcess: ['Register at ncs.gov.in', 'Upload resume', 'Apply for jobs', 'Get interview calls']
      },
      hi: {
        title: 'राष्ट्रीय कैरियर सेवा (NCS)',
        description: 'नौकरी चाहने वालों को नियोक्ताओं से जोड़ने वाला पोर्टल, करियर परामर्श और कौशल विकास अवसर प्रदान करता है।',
        benefits: ['मुफ्त नौकरी मिलान', 'करियर परामर्श', 'कौशल पाठ्यक्रम जानकारी'],
        eligibility: ['सभी नौकरी चाहने वाले', 'नौकरी पोस्ट करने के लिए नियोक्ता', 'कोई आयु/आय प्रतिबंध नहीं'],
        documents: ['आधार कार्ड', 'शैक्षिक प्रमाण पत्र', 'रिज्यूमे'],
        applicationProcess: ['ncs.gov.in पर पंजीकरण करें', 'रिज्यूमे अपलोड करें', 'नौकरियों के लिए आवेदन करें', 'इंटरव्यू कॉल प्राप्त करें']
      }
    }
  },
  {
    id: '21',
    category: 'Employment',
    tags: ['Employment', 'Youth', 'Financial Aid'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2018/03/10/12/00/teamwork-3213924_640.jpg',
    applyLink: 'https://www.startupindia.gov.in/',
    translations: {
      en: {
        title: 'Startup India',
        description: 'Initiative to build a strong ecosystem for nurturing innovation and startups in India.',
        benefits: ['Tax exemption for 3 years', 'Easy compliance', 'Funding support', 'Mentorship programs'],
        eligibility: ['Entity less than 10 years old', 'Annual turnover below ₹100 crore', 'Working on innovation'],
        documents: ['Incorporation Certificate', 'PAN Card', 'Business Plan', 'Director Details'],
        applicationProcess: ['Register at startupindia.gov.in', 'Get DPIIT recognition', 'Apply for tax benefits', 'Access funding and mentors']
      },
      hi: {
        title: 'स्टार्टअप इंडिया',
        description: 'भारत में नवाचार और स्टार्टअप के पोषण के लिए एक मजबूत पारिस्थितिकी तंत्र बनाने की पहल।',
        benefits: ['3 साल के लिए कर छूट', 'आसान अनुपालन', 'फंडिंग सहायता', 'मेंटरशिप कार्यक्रम'],
        eligibility: ['10 साल से कम पुरानी इकाई', 'वार्षिक टर्नओवर ₹100 करोड़ से कम', 'नवाचार पर काम कर रहे'],
        documents: ['निगमन प्रमाण पत्र', 'पैन कार्ड', 'व्यवसाय योजना', 'निदेशक विवरण'],
        applicationProcess: ['startupindia.gov.in पर पंजीकरण करें', 'DPIIT मान्यता प्राप्त करें', 'कर लाभ के लिए आवेदन करें', 'फंडिंग और मेंटर्स तक पहुंच']
      }
    }
  },

  // PENSION SCHEMES (3)
  {
    id: '22',
    category: 'Pension',
    tags: ['Pension', 'Senior Citizens', 'Financial Aid'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2019/07/22/09/12/grandfather-4354333_640.jpg',
    applyLink: 'https://www.npscra.nsdl.co.in/',
    translations: {
      en: {
        title: 'Atal Pension Yojana (APY)',
        description: 'Pension scheme for unorganized sector workers with guaranteed minimum pension of ₹1,000 to ₹5,000 per month.',
        benefits: ['Guaranteed pension after 60', 'Government co-contribution', 'Spouse pension continuation'],
        eligibility: ['Age 18-40 years', 'Bank/post office savings account', 'Not in organized sector pension'],
        documents: ['Aadhaar Card', 'Bank Account', 'Mobile Number'],
        applicationProcess: ['Visit bank branch', 'Fill APY registration form', 'Set up auto-debit', 'Choose pension amount']
      },
      hi: {
        title: 'अटल पेंशन योजना (APY)',
        description: 'असंगठित क्षेत्र के श्रमिकों के लिए ₹1,000 से ₹5,000 प्रति माह की गारंटीकृत न्यूनतम पेंशन वाली पेंशन योजना।',
        benefits: ['60 के बाद गारंटीकृत पेंशन', 'सरकारी सह-अंशदान', 'पति/पत्नी पेंशन जारी'],
        eligibility: ['18-40 वर्ष आयु', 'बैंक/डाकघर बचत खाता', 'संगठित क्षेत्र पेंशन में नहीं'],
        documents: ['आधार कार्ड', 'बैंक खाता', 'मोबाइल नंबर'],
        applicationProcess: ['बैंक शाखा जाएं', 'APY पंजीकरण फॉर्म भरें', 'ऑटो-डेबिट सेट करें', 'पेंशन राशि चुनें']
      }
    }
  },
  {
    id: '23',
    category: 'Pension',
    tags: ['Pension', 'Senior Citizens'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2017/03/19/03/40/old-people-2155562_640.jpg',
    applyLink: 'https://nsap.nic.in/',
    translations: {
      en: {
        title: 'National Social Assistance Programme (NSAP)',
        description: 'Social security for elderly, widows, and disabled persons from BPL families.',
        benefits: ['Monthly pension ₹200-500', 'Death benefit to family', 'Coverage for old age, widow, disability'],
        eligibility: ['BPL families', 'Age 60+ for old age pension', 'Widow/disabled for respective schemes'],
        documents: ['Aadhaar Card', 'BPL Card', 'Age Proof', 'Bank Account'],
        applicationProcess: ['Apply at Gram Panchayat/ULB', 'Submit documents', 'Verification by officials', 'Pension credited monthly']
      },
      hi: {
        title: 'राष्ट्रीय सामाजिक सहायता कार्यक्रम (NSAP)',
        description: 'BPL परिवारों के बुजुर्गों, विधवाओं और विकलांग व्यक्तियों के लिए सामाजिक सुरक्षा।',
        benefits: ['मासिक पेंशन ₹200-500', 'परिवार को मृत्यु लाभ', 'वृद्धावस्था, विधवा, विकलांगता कवरेज'],
        eligibility: ['BPL परिवार', 'वृद्धावस्था पेंशन के लिए 60+ आयु', 'संबंधित योजनाओं के लिए विधवा/विकलांग'],
        documents: ['आधार कार्ड', 'BPL कार्ड', 'आयु प्रमाण', 'बैंक खाता'],
        applicationProcess: ['ग्राम पंचायत/ULB में आवेदन करें', 'दस्तावेज जमा करें', 'अधिकारियों द्वारा सत्यापन', 'मासिक पेंशन क्रेडिट']
      }
    }
  },
  {
    id: '24',
    category: 'Pension',
    tags: ['Pension', 'Farmers'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2016/11/29/04/42/agriculture-1867001_640.jpg',
    applyLink: 'https://maandhan.in/',
    translations: {
      en: {
        title: 'PM Kisan Maan Dhan Yojana',
        description: 'Pension scheme for small and marginal farmers providing ₹3,000 monthly pension after age 60.',
        benefits: ['₹3,000 monthly pension after 60', 'Government matches contribution', 'Spouse pension continuation'],
        eligibility: ['Small/marginal farmers (2 hectares)', 'Age 18-40 years', 'Not in other pension schemes'],
        documents: ['Aadhaar Card', 'Land Records', 'Bank Account', 'Mobile Number'],
        applicationProcess: ['Register at maandhan.in', 'Contribute based on age', 'Receive pension after 60', 'Nominee continues receiving']
      },
      hi: {
        title: 'पीएम किसान मानधन योजना',
        description: 'छोटे और सीमांत किसानों के लिए 60 वर्ष की आयु के बाद ₹3,000 मासिक पेंशन प्रदान करने वाली पेंशन योजना।',
        benefits: ['60 के बाद ₹3,000 मासिक पेंशन', 'सरकार अंशदान मिलाती है', 'पति/पत्नी पेंशन जारी'],
        eligibility: ['छोटे/सीमांत किसान (2 हेक्टेयर)', '18-40 वर्ष आयु', 'अन्य पेंशन योजनाओं में नहीं'],
        documents: ['आधार कार्ड', 'भूमि रिकॉर्ड', 'बैंक खाता', 'मोबाइल नंबर'],
        applicationProcess: ['maandhan.in पर पंजीकरण करें', 'आयु के अनुसार अंशदान करें', '60 के बाद पेंशन प्राप्त करें', 'नामांकित व्यक्ति प्राप्त करता रहता है']
      }
    }
  },

  // FINANCIAL SCHEMES (4)
  {
    id: '25',
    category: 'Financial',
    tags: ['Financial Aid', 'Central Government'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2017/09/07/08/54/money-2724241_640.jpg',
    applyLink: 'https://www.pmjdy.gov.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri Jan Dhan Yojana',
        description: 'Financial inclusion scheme providing universal access to banking services with zero balance accounts.',
        benefits: ['Zero balance bank account', 'RuPay debit card', 'Accident insurance ₹2 Lakh', 'Overdraft facility up to ₹10,000'],
        eligibility: ['All Indian citizens', 'Age 10 years and above', 'No minimum balance required'],
        documents: ['Aadhaar Card or any ID', 'Passport Photo', 'Address Proof'],
        applicationProcess: ['Visit any bank branch', 'Fill account opening form', 'Submit KYC documents', 'Get account and RuPay card']
      },
      hi: {
        title: 'प्रधानमंत्री जन धन योजना',
        description: 'शून्य शेष खातों के साथ बैंकिंग सेवाओं तक सार्वभौमिक पहुंच प्रदान करने वाली वित्तीय समावेशन योजना।',
        benefits: ['शून्य शेष बैंक खाता', 'रुपे डेबिट कार्ड', 'दुर्घटना बीमा ₹2 लाख', '₹10,000 तक ओवरड्राफ्ट'],
        eligibility: ['सभी भारतीय नागरिक', '10 वर्ष और उससे अधिक आयु', 'न्यूनतम शेष आवश्यक नहीं'],
        documents: ['आधार कार्ड या कोई पहचान पत्र', 'पासपोर्ट फोटो', 'पता प्रमाण'],
        applicationProcess: ['किसी भी बैंक शाखा में जाएं', 'खाता खोलने का फॉर्म भरें', 'KYC दस्तावेज जमा करें', 'खाता और रुपे कार्ड प्राप्त करें']
      }
    }
  },
  {
    id: '26',
    category: 'Financial',
    tags: ['Financial Aid', 'Insurance'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2019/02/06/16/32/life-insurance-3979678_640.jpg',
    applyLink: 'https://www.jansuraksha.gov.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri Jeevan Jyoti Bima Yojana',
        description: 'Life insurance scheme providing ₹2 Lakh life cover at premium of just ₹436 per year.',
        benefits: ['₹2 Lakh life cover', 'Premium only ₹436/year', 'Natural and accidental death covered'],
        eligibility: ['Age 18-55 years', 'Bank account with auto-debit', 'Renewal annually'],
        documents: ['Aadhaar Card', 'Bank Account', 'Consent form'],
        applicationProcess: ['Apply through bank', 'Fill consent form', 'Auto-debit premium', 'Get insurance certificate']
      },
      hi: {
        title: 'प्रधानमंत्री जीवन ज्योति बीमा योजना',
        description: 'केवल ₹436 प्रति वर्ष के प्रीमियम पर ₹2 लाख जीवन कवर प्रदान करने वाली जीवन बीमा योजना।',
        benefits: ['₹2 लाख जीवन कवर', 'केवल ₹436/वर्ष प्रीमियम', 'प्राकृतिक और दुर्घटना मृत्यु कवर'],
        eligibility: ['18-55 वर्ष आयु', 'ऑटो-डेबिट वाला बैंक खाता', 'वार्षिक नवीनीकरण'],
        documents: ['आधार कार्ड', 'बैंक खाता', 'सहमति फॉर्म'],
        applicationProcess: ['बैंक के माध्यम से आवेदन करें', 'सहमति फॉर्म भरें', 'ऑटो-डेबिट प्रीमियम', 'बीमा प्रमाण पत्र प्राप्त करें']
      }
    }
  },
  {
    id: '27',
    category: 'Financial',
    tags: ['Financial Aid', 'Insurance'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2015/02/02/11/09/accident-620x330-620330_640.jpg',
    applyLink: 'https://www.jansuraksha.gov.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri Suraksha Bima Yojana',
        description: 'Accident insurance scheme providing ₹2 Lakh cover for accidental death at just ₹20 per year.',
        benefits: ['₹2 Lakh for accidental death', '₹1 Lakh for partial disability', 'Premium only ₹20/year'],
        eligibility: ['Age 18-70 years', 'Bank account holder', 'Aadhaar linked to account'],
        documents: ['Aadhaar Card', 'Bank Account', 'Consent form'],
        applicationProcess: ['Apply through bank', 'Fill consent form', 'Premium auto-debited', 'Get coverage immediately']
      },
      hi: {
        title: 'प्रधानमंत्री सुरक्षा बीमा योजना',
        description: 'केवल ₹20 प्रति वर्ष पर दुर्घटना मृत्यु के लिए ₹2 लाख कवर प्रदान करने वाली दुर्घटना बीमा योजना।',
        benefits: ['दुर्घटना मृत्यु पर ₹2 लाख', 'आंशिक विकलांगता पर ₹1 लाख', 'केवल ₹20/वर्ष प्रीमियम'],
        eligibility: ['18-70 वर्ष आयु', 'बैंक खाताधारक', 'खाते से आधार लिंक'],
        documents: ['आधार कार्ड', 'बैंक खाता', 'सहमति फॉर्म'],
        applicationProcess: ['बैंक के माध्यम से आवेदन करें', 'सहमति फॉर्म भरें', 'प्रीमियम ऑटो-डेबिट', 'तुरंत कवरेज प्राप्त करें']
      }
    }
  },
  {
    id: '28',
    category: 'Financial',
    tags: ['Financial Aid', 'Employment'],
    status: 'active',
    thumbnail: 'https://cdn.pixabay.com/photo/2016/11/19/15/32/business-1839876_640.jpg',
    applyLink: 'https://www.mudra.org.in/',
    translations: {
      en: {
        title: 'Pradhan Mantri MUDRA Yojana',
        description: 'Loans up to ₹10 Lakh for micro and small enterprises without collateral.',
        benefits: ['Shishu: up to ₹50,000', 'Kishore: ₹50,000 to ₹5 Lakh', 'Tarun: ₹5 Lakh to ₹10 Lakh', 'No collateral required'],
        eligibility: ['Indian citizen starting business', 'Non-corporate small business', 'Manufacturing/trading/services'],
        documents: ['Business Plan', 'Aadhaar Card', 'Address Proof', 'Business Registration (if any)'],
        applicationProcess: ['Visit bank or NBFC', 'Submit business plan', 'Complete verification', 'Receive loan amount']
      },
      hi: {
        title: 'प्रधानमंत्री मुद्रा योजना',
        description: 'सूक्ष्म और छोटे उद्यमों के लिए बिना संपार्श्विक के ₹10 लाख तक का ऋण।',
        benefits: ['शिशु: ₹50,000 तक', 'किशोर: ₹50,000 से ₹5 लाख', 'तरुण: ₹5 लाख से ₹10 लाख', 'कोई संपार्श्विक आवश्यक नहीं'],
        eligibility: ['व्यवसाय शुरू करने वाला भारतीय नागरिक', 'गैर-कॉर्पोरेट छोटा व्यवसाय', 'निर्माण/व्यापार/सेवाएं'],
        documents: ['व्यवसाय योजना', 'आधार कार्ड', 'पता प्रमाण', 'व्यवसाय पंजीकरण (यदि कोई हो)'],
        applicationProcess: ['बैंक या NBFC जाएं', 'व्यवसाय योजना जमा करें', 'सत्यापन पूरा करें', 'ऋण राशि प्राप्त करें']
      }
    }
  },

  // EXPIRED/COMPLETED SCHEMES (2)
  {
    id: '29',
    category: 'Financial',
    tags: ['Financial Aid', 'Central Government'],
    status: 'expired',
    thumbnail: 'https://cdn.pixabay.com/photo/2014/02/27/16/10/flowers-276014_640.jpg',
    applyLink: '#',
    translations: {
      en: {
        title: 'PM Garib Kalyan Anna Yojana (Extended)',
        description: 'Free food grains scheme during COVID-19 pandemic - 5kg rice/wheat per person per month.',
        benefits: ['5kg free rice/wheat', 'Additional to PDS entitlement', 'Covered 80 crore beneficiaries'],
        eligibility: ['All ration card holders', 'Priority households', 'Antyodaya families'],
        documents: ['Ration Card', 'Aadhaar Card'],
        applicationProcess: ['Scheme has ended', 'Was available through PDS', 'No new applications']
      },
      hi: {
        title: 'पीएम गरीब कल्याण अन्न योजना (विस्तारित)',
        description: 'कोविड-19 महामारी के दौरान मुफ्त खाद्यान्न योजना - प्रति व्यक्ति प्रति माह 5 किलो चावल/गेहूं।',
        benefits: ['5 किलो मुफ्त चावल/गेहूं', 'PDS हक के अतिरिक्त', '80 करोड़ लाभार्थी कवर'],
        eligibility: ['सभी राशन कार्ड धारक', 'प्राथमिकता परिवार', 'अंत्योदय परिवार'],
        documents: ['राशन कार्ड', 'आधार कार्ड'],
        applicationProcess: ['योजना समाप्त हो गई है', 'PDS के माध्यम से उपलब्ध थी', 'कोई नया आवेदन नहीं']
      }
    }
  },
  {
    id: '30',
    category: 'Health',
    tags: ['Health', 'Central Government'],
    status: 'expired',
    thumbnail: 'https://cdn.pixabay.com/photo/2020/04/17/14/16/corona-5055344_640.jpg',
    applyLink: '#',
    translations: {
      en: {
        title: 'PM CARES for Children Scheme',
        description: 'Support for children who lost parents to COVID-19 - education, health, and financial assistance.',
        benefits: ['₹10 Lakh corpus at 23 years', 'Free education till graduation', 'Health insurance under Ayushman'],
        eligibility: ['Children orphaned due to COVID', 'Lost both parents or surviving parent', 'Age up to 18 years'],
        documents: ['Death Certificate of parents', 'Birth Certificate', 'Aadhaar Card'],
        applicationProcess: ['Registration window closed', 'Existing beneficiaries continue', 'Contact District Magistrate for queries']
      },
      hi: {
        title: 'पीएम केयर्स फॉर चिल्ड्रन योजना',
        description: 'कोविड-19 से माता-पिता खोने वाले बच्चों के लिए सहायता - शिक्षा, स्वास्थ्य और वित्तीय सहायता।',
        benefits: ['23 वर्ष पर ₹10 लाख कोष', 'स्नातक तक मुफ्त शिक्षा', 'आयुष्मान के तहत स्वास्थ्य बीमा'],
        eligibility: ['कोविड से अनाथ बच्चे', 'दोनों माता-पिता या जीवित माता/पिता खोए', '18 वर्ष तक की आयु'],
        documents: ['माता-पिता का मृत्यु प्रमाण पत्र', 'जन्म प्रमाण पत्र', 'आधार कार्ड'],
        applicationProcess: ['पंजीकरण विंडो बंद', 'मौजूदा लाभार्थी जारी', 'प्रश्नों के लिए जिला मजिस्ट्रेट से संपर्क करें']
      }
    }
  }
];

// Helper function to get scheme data in current language
export const getSchemeInLanguage = (scheme: Scheme, lang: string): SchemeTranslation & { id: string; category: string; tags: string[]; status: string; thumbnail: string; applyLink: string } => {
  const translation = scheme.translations[lang] || scheme.translations['en'];
  return {
    id: scheme.id,
    category: scheme.category,
    tags: scheme.tags,
    status: scheme.status,
    thumbnail: scheme.thumbnail,
    applyLink: scheme.applyLink,
    ...translation
  };
};

// Helper function to get translated category
export const getCategoryInLanguage = (category: string, lang: string): string => {
  return categoryTranslations[category]?.[lang] || categoryTranslations[category]?.['en'] || category;
};

// Helper function to get translated tag
export const getTagInLanguage = (tag: string, lang: string): string => {
  return tagTranslations[tag]?.[lang] || tagTranslations[tag]?.['en'] || tag;
};

// Get popular schemes for banner
export const getPopularSchemes = (): Scheme[] => {
  return schemes.filter(s => s.status === 'active').slice(0, 10);
};
