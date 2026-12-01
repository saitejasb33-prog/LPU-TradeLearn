// src/data/localizedScenariosData.ts
// Centralized localization catalog for all Chart Training Scenarios in TRADEMASTER V41

import { TrainingScenario, AppLanguage } from '../types';

export interface LocalizedScenarioMeta {
  title: string;
  description: string;
  questionPrompt: string;
  options: Record<string, { label: string; explanation?: string }>;
  teachingNote: string;
}

export const LOCALIZED_SCENARIOS: Record<string, { HI: LocalizedScenarioMeta; HINGLISH: LocalizedScenarioMeta }> = {
  "sc_beg_candle_basics": {
    "HI": {
      "title": "कैंडलस्टिक बेसिक्स: बुलिश हैमर रिवर्सल",
      "description": "कई कैंडल्स की गिरावट के बाद, कीमत एक मुख्य स्तर को छूती है और ऊपर छोटे शरीर के साथ एक लंबी निचली छाया (Hammer) बनाती है।",
      "questionPrompt": "लंबी निचली छाया वाली इस हैमर (Hammer) कैंडल का क्या संकेत है?",
      "options": {
        "opt_1": {
          "label": "खरीदारों ने निचले स्तरों को मजबूती से खारिज किया, संभावित ऊपर की ओर उछाल का संकेत",
          "explanation": "सही। लंबा निचला विक दिखाता है कि विक्रेताओं ने कीमत नीचे धकेली, लेकिन आक्रामक खरीदारों ने पूरा दबाव सोख लिया।"
        },
        "opt_2": {
          "label": "विक्रेता पूर्ण नियंत्रण में हैं; कीमत तुरंत और नीचे गिर जाएगी",
          "explanation": "गलत। लंबी निचली छाया दिखाती है कि खरीदारों ने निचले स्तरों को खारिज कर दिया।"
        },
        "opt_3": {
          "label": "तटस्थ कैंडल, पुष्टि के बिना कोई नया ट्रेड नहीं",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "हैमर कैंडल निचले समर्थन स्तर पर भारी खरीदारी दबाव का खुलासा करती है।"
    },
    "HINGLISH": {
      "title": "Candlestick Basics: Bullish Hammer Reversal",
      "description": "Continuous red candles ke decline ke baad, price key level touch karti hai aur lambi lower shadow ke saath Hammer candle print karti hai.",
      "questionPrompt": "Ye lambi lower wick waali Hammer candle kya signal karti hai?",
      "options": {
        "opt_1": {
          "label": "Buyers ne lower prices ko strongly reject kiya, upward bounce expected hai",
          "explanation": "Sahi. Long lower wick prove karti hai ki sellers ne niche push kiya par aggressive buyers ne absorb kar liya."
        },
        "opt_2": {
          "label": "Sellers full control me hain; price aur giregi",
          "explanation": "Galat. Lower shadow buyers ki presence confirm karti hai."
        },
        "opt_3": {
          "label": "Neutral consolidation, confirmation bina trade avoid karein",
          "explanation": "Galat."
        }
      },
      "teachingNote": "Hammer candle lower boundary pe buyers ka intense aggressive response show karti hai."
    }
  },
  "sc_beg_bearish_engulfing": {
    "HI": {
      "title": "कैंडलस्टिक बेसिक्स: बेयरिश एनगल्फिंग रिजेक्शन",
      "description": "कीमत सत्र के उच्चतम स्तर पर जाती है, फिर एक बड़ी लाल कैंडल पिछली हरी कैंडल को पूरी तरह से निगल लेती है।",
      "questionPrompt": "पिछली हरी कैंडल को पूरी तरह ढकने वाली बड़ी लाल कैंडल क्या दर्शाती है?",
      "options": {
        "opt_1": {
          "label": "बेयरिश एनगल्फिंग: विक्रेताओं ने खरीदारों को पूरी तरह से परास्त कर दिया",
          "explanation": "सही। जब एक लाल बॉडी पिछली हरी बॉडी को पूरी तरह ढक लेती है, तो सप्लाई हावी हो जाती है।"
        },
        "opt_2": {
          "label": "बुलिश निरंतरता: तुरंत और खरीदारी करें",
          "explanation": "गलत। एनगल्फिंग कैंडल भारी सप्लाई का संकेत देती है।"
        },
        "opt_3": {
          "label": "बिना किसी दिशात्मक झुकाव के तटस्थ समेकन",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "बेयरिश एनगल्फिंग कैंडल खरीदारों से आक्रामक विक्रेताओं की ओर निर्णायक मोमेंटम शिफ्ट दर्शाती है।"
    },
    "HINGLISH": {
      "title": "Candlestick Basics: Bearish Engulfing Rejection",
      "description": "Price session high pe push karti hai, fir ek badi red candle prior green candle ko completely engulf (cover) kar leti hai.",
      "questionPrompt": "Badi red candle ka previous green candle ko engulf karna kya indicate karta hai?",
      "options": {
        "opt_1": {
          "label": "Bearish Engulfing: Sellers ne buyers ko completely overpower kar liya",
          "explanation": "Correct. Red body jab prior green body ko swallow kar leti hai, supply dominate karti hai."
        },
        "opt_2": {
          "label": "Bullish Continuation: Turant buy karo",
          "explanation": "Incorrect. Engulfing candle supply dominance ka sign hai."
        },
        "opt_3": {
          "label": "Neutral consolidation bina kisi directional bias ke",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Bearish engulfing candle momentum ka direct shift show karti hai sellers ke favor me."
    }
  },
  "sc_beg_swing_high_low": {
    "HI": {
      "title": "मार्केट स्ट्रक्चर: स्विंग हाई और स्विंग लो को पहचानें",
      "description": "चार्ट के शीर्ष मोड़ बिंदुओं (Swing Highs) और निचले मोड़ बिंदुओं (Swing Lows) को पहचानना सीखें।",
      "questionPrompt": "इस चार्ट पर एक वैध स्विंग हाई (Swing High) पिवट की पहचान कैसे करें?",
      "options": {
        "opt_1": {
          "label": "एक शीर्ष कैंडल जिसके बाएं और दाएं दोनों तरफ निचली कैंडल्स हों",
          "explanation": "सही। स्विंग हाई वह स्थानीय उच्च बिंदु है जिसके दोनों तरफ लोअर हाई होते हैं।"
        },
        "opt_2": {
          "label": "आस-पास के प्राइस एक्शन की परवाह किए बिना कोई भी लाल कैंडल",
          "explanation": "गलत। पिवट के लिए स्थानीय संरचनात्मक ऊंचाई की आवश्यकता होती है।"
        },
        "opt_3": {
          "label": "केवल सबसे अधिक वॉल्यूम वाली कैंडल",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "स्विंग पिवट्स की पहचान पूरे मार्केट स्ट्रक्चर को पढ़ने की नींव है।"
    },
    "HINGLISH": {
      "title": "Market Structure: Swing Highs and Swing Lows Identify Karo",
      "description": "Chart ke peak turning points (Swing Highs) aur trough turning points (Swing Lows) identify karna seekhein.",
      "questionPrompt": "Is chart par valid Swing High pivot identify karne ka sahi criteria kya hai?",
      "options": {
        "opt_1": {
          "label": "Peak candle jiske left aur right dono taraf lower candles hon",
          "explanation": "Correct. Swing high local high point hota hai jiske dono sides lower highs hote hain."
        },
        "opt_2": {
          "label": "Koi bhi red candle bina surrounding structure ke",
          "explanation": "Incorrect. Pivot structural extreme point pe banta hai."
        },
        "opt_3": {
          "label": "Sirf highest volume waali candle",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Swing pivots identify karna market structure reading ka basic foundation hai."
    }
  },
  "sc_beg_hh_hl_trend": {
    "HI": {
      "title": "ट्रेंड पहचान: हायर हाई (HH) और हायर लो (HL)",
      "description": "NIFTY 50 लगातार हायर हाई (HH) और हायर लो (HL) बना रहा है।",
      "questionPrompt": "लगातार हायर हाई (HH) और हायर लो (HL) किस मार्केट संरचना का प्रतिनिधित्व करते हैं?",
      "options": {
        "opt_1": {
          "label": "मजबूत बुलिश अपट्रेंड (Strong Bullish Uptrend)",
          "explanation": "सही। हायर हाई और हायर लो का स्पष्ट सिलसिला अपट्रेंड को परिभाषित करता है।"
        },
        "opt_2": {
          "label": "साइडवेज़ कंसोलिडेशन रेंज",
          "explanation": "गलत। कीमत प्रत्येक पिछले स्विंग हाई को तोड़ रही है।"
        },
        "opt_3": {
          "label": "बेयरिश डाउनट्रेंड",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "अपट्रेंड में, हायर लो बनाने वाले पुलबैक सर्वोत्तम एंट्री बिंदु प्रदान करते हैं।"
    },
    "HINGLISH": {
      "title": "Trend Identification: Higher Highs aur Higher Lows",
      "description": "NIFTY 50 consecutive Higher Highs (HH) aur Higher Lows (HL) print kar raha hai.",
      "questionPrompt": "Consecutive Higher Highs (HH) aur Higher Lows (HL) kaunsa market regime represent karte hain?",
      "options": {
        "opt_1": {
          "label": "Strong Bullish Uptrend",
          "explanation": "Correct. Higher Highs aur Higher Lows ka progression uptrend define karta hai."
        },
        "opt_2": {
          "label": "Sideways Consolidation Range",
          "explanation": "Incorrect. Price continuous break kar rahi hai highs ko."
        },
        "opt_3": {
          "label": "Bearish Downtrend",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Uptrend me Higher Low banne par pullbacks optimal low-risk entry offer karte hain."
    }
  },
  "sc_beg_lh_ll_downtrend": {
    "HI": {
      "title": "ट्रेंड पहचान: लोअर हाई (LH) और लोअर लो (LL)",
      "description": "TCS प्रत्येक पिछले सपोर्ट को तोड़ रहा है और पिछले स्विंग शिखर तक पहुँचने में विफल हो रहा है।",
      "questionPrompt": "एक पुष्ट बेयरिश डाउनट्रेंड (Bearish Downtrend) को क्या परिभाषित करता है?",
      "options": {
        "opt_1": {
          "label": "लगातार लोअर हाई (LH) और उसके बाद लोअर लो (LL)",
          "explanation": "सही। नए हाई बनाने में विफलता और पिछले लो का टूटना डाउनट्रेंड की पुष्टि करता है।"
        },
        "opt_2": {
          "label": "बिना किसी पैटर्न के अनियमित उतार-चढ़ाव",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "समान हाई और समान लो",
          "explanation": "गलत। समान हाई और लो एक रेंज को परिभाषित करते हैं।"
        }
      },
      "teachingNote": "डाउनट्रेंड में, पिछले पिवट के ऊपर तार्किक स्टॉप के साथ लोअर हाई पर बेचने के अवसर खोजें।"
    },
    "HINGLISH": {
      "title": "Trend Identification: Lower Highs aur Lower Lows",
      "description": "TCS har previous swing floor ko break kar raha hai aur previous highs tak pahunchne me fail ho raha hai.",
      "questionPrompt": "Confirmed Bearish Downtrend ko kya define karta hai?",
      "options": {
        "opt_1": {
          "label": "Successive Lower Highs (LH) aur Lower Lows (LL) ka sequence",
          "explanation": "Correct. Higher highs na banna aur floors break hona downtrend confirm karta hai."
        },
        "opt_2": {
          "label": "Random price fluctuations bina pattern ke",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Equal highs aur equal lows",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Downtrend me Lower High relief bounce par short entry plan karo prior pivot ke upar SL ke saath."
    }
  },
  "sc_beg_support_floor": {
    "HI": {
      "title": "सपोर्ट और रेजिस्टेंस: महत्वपूर्ण क्षैतिज सपोर्ट फ्लोर",
      "description": "कीमत पहले दो बार ₹2,950 को छूकर उछल चुकी है। अब यह तीसरी बार ₹2,950 का परीक्षण कर रही है।",
      "questionPrompt": "कीमत ₹2,950 सपोर्ट फ्लोर को छूती है और बुलिश रिजेक्शन बनाती है। आपकी योजना क्या होनी चाहिए?",
      "options": {
        "opt_1": {
          "label": "₹2,945 फ्लोर के ठीक नीचे स्टॉप लॉस के साथ LONG एंट्री की योजना बनाएं",
          "explanation": "सही। सपोर्ट एक अनुकूल असममित जोखिम-इनाम (Risk-Reward) उछाल का स्थान प्रदान करता है।"
        },
        "opt_2": {
          "label": "सपोर्ट पर घबराकर तुरंत बेचें",
          "explanation": "गलत। मुख्य सपोर्ट फ्लोर पर तुरंत बेचना खराब निष्पादन है।"
        },
        "opt_3": {
          "label": "कोई भी निर्णय लेने से पहले कीमत के 50 अंक बढ़ने का इंतज़ार करें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "सपोर्ट वह मूल्य स्तर है जहाँ खरीदारी की रुचि ने ऐतिहासिक रूप से बिकवाली के दबाव को परास्त किया है।"
    },
    "HINGLISH": {
      "title": "Support & Resistance: Horizontal Support Floor Mark Karo",
      "description": "Price pehle 2 baar ₹2,950 support touch karke bounce kar chuki hai. Ab third time retest kar rahi hai.",
      "questionPrompt": "Price ₹2,950 support floor touch karke bullish rejection print karti hai. Plan kya hona chahiye?",
      "options": {
        "opt_1": {
          "label": "LONG entry dekho with Stop Loss ₹2,945 floor ke niche",
          "explanation": "Correct. Support favorable asymmetric risk-to-reward bounce setup offer karta hai."
        },
        "opt_2": {
          "label": "Support pe panic sell kar do",
          "explanation": "Incorrect. Major support pe sell karna poor execution hai."
        },
        "opt_3": {
          "label": "Wait karo jab tak price 50 points move na ho jaye",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Support level pe buying demand sellers ke supply pressure ko absorb karti hai."
    }
  },
  "sc_beg_resistance_ceiling": {
    "HI": {
      "title": "सपोर्ट और रेजिस्टेंस: क्षैतिज रेजिस्टेंस सीलिंग",
      "description": "INFY ₹1,850 पर मजबूत रेजिस्टेंस सीलिंग तक पहुँचता है और लंबी ऊपरी विक्स बनाता है।",
      "questionPrompt": "कीमत ऊपरी रिजेक्शन विक्स के साथ ₹1,850 रेजिस्टेंस पर रुकती है। इसका क्या अर्थ है?",
      "options": {
        "opt_1": {
          "label": "विक्रेता सक्रिय हैं; रेंज के निचले स्तर की ओर रिजेक्शन की उम्मीद करें",
          "explanation": "सही। रेजिस्टेंस पर ऊपरी विक्स सप्लाई के प्रवेश को प्रदर्शित करती हैं।"
        },
        "opt_2": {
          "label": "गारंटीड ब्रेकआउट; अधिकतम लीवरेज के साथ खरीदें",
          "explanation": "गलत। ब्रेकआउट पुष्टि के बिना रेजिस्टेंस में खरीदना भारी जोखिम है।"
        },
        "opt_3": {
          "label": "चार्ट को नज़रअंदाज़ करें और सिक्का उछालें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "रेजिस्टेंस के ठीक नीचे न खरीदें। या तो रिजेक्शन को शॉर्ट करें या पुष्ट ब्रेकआउट की प्रतीक्षा करें।"
    },
    "HINGLISH": {
      "title": "Support & Resistance: Horizontal Resistance Ceiling",
      "description": "INFY ₹1,850 strong resistance ceiling reach karta hai aur long upper wicks form karta hai.",
      "questionPrompt": "Price ₹1,850 resistance pe upper wicks ke saath stall hoti hai. Iska meaning kya hai?",
      "options": {
        "opt_1": {
          "label": "Sellers active hain ₹1,850 ceiling pe; rejection expect karo toward range low",
          "explanation": "Correct. Resistance pe upper wicks supply presence show karti hain."
        },
        "opt_2": {
          "label": "Guaranteed breakout; max leverage se buy karo",
          "explanation": "Incorrect. Overhead resistance ke samne buy karna high risk hota hai."
        },
        "opt_3": {
          "label": "Chart ignore karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Resistance ceiling pe blind buy mat karo. Ya toh rejection short karo ya confirmed breakout ka wait karo."
    }
  },
  "sc_beg_basic_breakout": {
    "HI": {
      "title": "ब्रेकआउट बेसिक्स: स्वच्छ रेंज ब्रेक की पहचान",
      "description": "कीमत 90 मिनट तक ₹22,400 और ₹22,450 के बीच संकुचित रहती है, फिर ₹22,455 से ऊपर मजबूती से बंद होती है।",
      "questionPrompt": "क्या पुष्टि करता है कि रेंज रेजिस्टेंस के ऊपर ब्रेकआउट वास्तव में हुआ है?",
      "options": {
        "opt_1": {
          "label": "एक पूर्ण कैंडल बॉडी बढ़ते वॉल्यूम के साथ रेजिस्टेंस स्तर के ऊपर निर्णायक रूप से बंद होती है",
          "explanation": "सही। रेजिस्टेंस के ऊपर कैंडल का क्लोज होना सच्चे ब्रेकआउट को अस्थायी विक से अलग करता है।"
        },
        "opt_2": {
          "label": "कीमत ने मार्केट के दौरान 1 सेकंड के लिए रेजिस्टेंस को छुआ",
          "explanation": "गलत। केवल छूना ब्रेकआउट नहीं है।"
        },
        "opt_3": {
          "label": "रेंज के अंदर एक लाल कैंडल बनती है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "सच्चे ब्रेकआउट के लिए केवल स्पाइक नहीं, बल्कि स्तर के पार मजबूत कैंडल क्लोज की आवश्यकता होती है।"
    },
    "HINGLISH": {
      "title": "Breakout Basics: Clean Range Break Identify Karo",
      "description": "Price 90 minutes tak ₹22,400 aur ₹22,450 ke beech compress hoti hai, fir ₹22,455 ke upar strong close karti hai.",
      "questionPrompt": "Kya confirm karta hai ki range resistance ke upar real breakout hua hai?",
      "options": {
        "opt_1": {
          "label": "Full candle body decisively resistance ke upar close hoti hai volume expansion ke saath",
          "explanation": "Correct. Candle close level ke upar real breakout ko false wick probe se differentiate karta hai."
        },
        "opt_2": {
          "label": "Price ne market hours me 1 second ke liye level touch kiya",
          "explanation": "Incorrect. Mere touch breakout nahi hota."
        },
        "opt_3": {
          "label": "Range ke andar red candle banti hai",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Breakout confirmation ke liye structural level ke paar decisive candle close zaroori hota hai."
    }
  },
  "sc_beg_basic_retest": {
    "HI": {
      "title": "रीटेस्ट बेसिक्स: टूटा हुआ रेजिस्टेंस नया सपोर्ट बनता है",
      "description": "₹480 पर रेजिस्टेंस को तोड़ने के बाद, कीमत वापस ₹480 पर गिरती है और एक बुलिश रिजेक्शन कैंडल बनाती है।",
      "questionPrompt": "टूटे हुए रेजिस्टेंस का परीक्षण करने पर कीमत क्यों उछलती है?",
      "options": {
        "opt_1": {
          "label": "रोल रिवर्सल: पुराना रेजिस्टेंस अब नया सपोर्ट बन जाता है जहाँ नए खरीदार प्रवेश करते हैं",
          "explanation": "सही। ब्रेकआउट के बाद छूटे हुए खरीदार रीटेस्ट पर कम जोखिम वाली एंट्री लेते हैं।"
        },
        "opt_2": {
          "label": "यह एक धोखा है; कीमत तुरंत शून्य पर गिर जाएगी",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "चार्ट पूरी तरह से अप्रत्याशित है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "रीटेस्ट पर प्रवेश करने से फोमो (FOMO) से बचाव होता है और स्टॉप लॉस बहुत छोटा रहता है।"
    },
    "HINGLISH": {
      "title": "Retest Basics: Broken Resistance Banta Hai New Support",
      "description": "₹480 resistance break karne ke baad, price wapas ₹480 pullback karti hai aur bullish rejection candle banati hai.",
      "questionPrompt": "Broken resistance test karne par price bounce kyun karti hai?",
      "options": {
        "opt_1": {
          "label": "Role Reversal: Old resistance ab new support ban gaya hai jahan fresh buyers step-in karte hain",
          "explanation": "Correct. Breakout miss karne waale buyers retest pe low-risk structured entry lete hain."
        },
        "opt_2": {
          "label": "Ye fakeout trap hai",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Chart completely random hai",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Retest pe enter karne se FOMO chasing se bachte hain aur tight stop loss milta hai."
    }
  },
  "sc_beg_risk_reward_calc": {
    "HI": {
      "title": "रिस्क मैनेजमेंट: न्यूनतम 1:2 रिस्क-टू-रिवॉर्ड अनुपात",
      "description": "एंट्री ₹1,000 है, स्टॉप लॉस ₹990 (₹10 जोखिम) है। 1:2 R:R बनाए रखने के लिए लक्ष्य कहाँ होना चाहिए?",
      "questionPrompt": "₹10 के जोखिम पर कम से कम 1:2 रिस्क-रिवॉर्ड अनुपात के लिए न्यूनतम टेक-प्रॉफिट लक्ष्य क्या होना चाहिए?",
      "options": {
        "opt_1": {
          "label": "₹1,020 (न्यूनतम ₹20 का लाभ = 2R)",
          "explanation": "सही। ₹10 के जोखिम पर 1:2 अनुपात के लिए कम से कम ₹20 का लाभ आवश्यक है।"
        },
        "opt_2": {
          "label": "₹1,005 (केवल ₹5 का लाभ)",
          "explanation": "गलत। यह 1:0.5 का खराब अनुपात है।"
        },
        "opt_3": {
          "label": "बिना किसी लक्ष्य के ट्रेड करें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "हमेशा न्यूनतम 1:2 R:R का पालन करें ताकि 40% विन रेट पर भी आप लाभदायक रहें।"
    },
    "HINGLISH": {
      "title": "Risk Management: Minimum 1:2 Risk-to-Reward Ratio",
      "description": "Entry ₹1,000 hai, Stop Loss ₹990 (₹10 risk). Minimum 1:2 R:R maintain karne ke liye Target kahan hona chahiye?",
      "questionPrompt": "₹10 risk par 1:2 Risk-to-Reward ratio ke liye minimum Take-Profit target kya hona chahiye?",
      "options": {
        "opt_1": {
          "label": "₹1,020 (Minimum ₹20 profit = 2R gain)",
          "explanation": "Correct. ₹10 risk pe 1:2 R:R ke liye minimum ₹20 reward zaroori hai."
        },
        "opt_2": {
          "label": "₹1,005 (sirf ₹5 gain)",
          "explanation": "Incorrect. Ye poor 1:0.5 R:R hai."
        },
        "opt_3": {
          "label": "Target plan kiye bina trade karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Hamesha minimum 1:2 R:R trades lo taaki 40% win rate pe bhi overall equity grow ho sake."
    }
  },
  "sc_int_multi_timeframe": {
    "HI": {
      "title": "मल्टी-टाइमफ्रेम स्ट्रक्चर: 1H ट्रेंड बनाम 15m एग्जीक्यूशन",
      "description": "1 घंटे का चार्ट एक मजबूत अपट्रेंड में है। 15 मिनट का चार्ट हायर लो (HL) पर कंसोलिडेट हो रहा है।",
      "questionPrompt": "हायर टाइमफ्रेम बुलिश होने पर 15m चार्ट पर सही ट्रेडिंग रणनीति क्या है?",
      "options": {
        "opt_1": {
          "label": "15 मिनट के कंसोलिडेशन ब्रेकआउट पर 1H अपट्रेंड की दिशा में LONG ट्रेड लें",
          "explanation": "सही। हायर टाइमफ्रेम ट्रेंड के साथ लोअर टाइमफ्रेम एंट्री सबसे ज्यादा सफलता दर देती है।"
        },
        "opt_2": {
          "label": "1H अपट्रेंड के खिलाफ काउंटर-ट्रेंड शॉर्ट करें",
          "explanation": "गलत। बड़े ट्रेंड के खिलाफ ट्रेड करना जोखिम भरा है।"
        },
        "opt_3": {
          "label": "दोनों दिशाओं में एक साथ ट्रेड लगाएं",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "हायर टाइमफ्रेम संदर्भ (Context) देता है, जबकि लोअर टाइमफ्रेम एंट्री ट्रिगर (Timing) प्रदान करता है।"
    },
    "HINGLISH": {
      "title": "Multi-Timeframe Structure: 1H Trend vs 15m Execution",
      "description": "1-Hour chart strong uptrend me hai. 15-Minute chart Higher Low banakar consolidate ho raha hai.",
      "questionPrompt": "HTF uptrend ke time 15m chart par optimal execution strategy kya hai?",
      "options": {
        "opt_1": {
          "label": "15m consolidation breakout par 1H trend ki direction me LONG entry execute karo",
          "explanation": "Correct. HTF trend ke saath LTF trigger lena highest win expectancy deta hai."
        },
        "opt_2": {
          "label": "1H trend ke against counter-trend short karo",
          "explanation": "Incorrect. HTF dominant trend ke against trade low-probability hota hai."
        },
        "opt_3": {
          "label": "Dono sides simultaneously trade open karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "HTF direction context deta hai, LTF precise entry trigger timing provide karta hai."
    }
  },
  "sc_int_breakout_vs_fakeout": {
    "HI": {
      "title": "ब्रेकआउट बनाम फॉल्स ब्रेकआउट: वॉल्यूम और कैंडल संदर्भ",
      "description": "कीमत रेजिस्टेंस से ऊपर जाती है लेकिन घटते वॉल्यूम के साथ एक लंबी विक छोड़ती है।",
      "questionPrompt": "कम वॉल्यूम और लंबी विक वाला यह ब्रेकआउट क्या दर्शाता है?",
      "options": {
        "opt_1": {
          "label": "फॉल्स ब्रेकआउट (Fakeout): लिक्विडिटी ट्रैप की उच्च संभावना, खरीदारी से बचें",
          "explanation": "सही। बिना वॉल्यूम के विक ब्रेकआउट अक्सर संस्थागत ट्रैप होते हैं।"
        },
        "opt_2": {
          "label": "अत्यंत मजबूत ब्रेकआउट; तुरंत बड़ा ऑर्डर लगाएं",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "चार्ट पर कोई असामान्य संकेत नहीं है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "असली ब्रेकआउट में वॉल्यूम का विस्तार होता है, जबकि फेकआउट में वॉल्यूम गायब रहता है।"
    },
    "HINGLISH": {
      "title": "Breakout vs False Breakout: Volume aur Candle Context",
      "description": "Price resistance cross karti hai par volume drop ho raha hai aur long upper rejection wick banti hai.",
      "questionPrompt": "Low volume aur upper wick wala breakout kya indicate karta hai?",
      "options": {
        "opt_1": {
          "label": "False Breakout (Bull Trap): Chasing avoid karo, reversal probability high hai",
          "explanation": "Correct. Declining volume pe wick probe trap indicate karta hai."
        },
        "opt_2": {
          "label": "Super strong breakout; max quantity buy karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Normal behavior hai",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "True breakout volume surge ke saath close hota hai, jabki fakeout wick probe create karta hai."
    }
  },
  "sc_int_retest_quality": {
    "HI": {
      "title": "रीटेस्ट गुणवत्ता: उथला कम वॉल्यूम पुलबैक बनाम भारी सप्लाई",
      "description": "सपोर्ट स्तर का रीटेस्ट कम वॉल्यूम वाली छोटी कैंडल्स के साथ हो रहा है।",
      "questionPrompt": "रीटेस्ट के दौरान छोटी कैंडल्स और घटता वॉल्यूम क्या दर्शाता है?",
      "options": {
        "opt_1": {
          "label": "उच्च गुणवत्ता वाला रीटेस्ट: विक्रेताओं में दम नहीं है, बाउंस की संभावना अधिक है",
          "explanation": "सही। रीटेस्ट पर वॉल्यूम सूख जाना दर्शाता है कि सप्लाई समाप्त हो चुकी है।"
        },
        "opt_2": {
          "label": "कमजोरी का संकेत; तुरंत शॉर्ट करें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "मार्केट में कोई रुचि नहीं है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "आदर्श रीटेस्ट में उथला पुलबैक और घटता वॉल्यूम होता है।"
    },
    "HINGLISH": {
      "title": "Retest Quality: Shallow Low Volume vs Heavy Supply Flood",
      "description": "Broken resistance level ka retest tiny candles aur low declining volume ke saath ho raha hai.",
      "questionPrompt": "Retest ke time small candles aur drying volume kya signify karta hai?",
      "options": {
        "opt_1": {
          "label": "High-Quality Retest: Sellers exhaust ho chuke hain, bounce expectancy high hai",
          "explanation": "Correct. Retest par volume drop supply exhaustion confirm karta hai."
        },
        "opt_2": {
          "label": "Weakness sign; panic short karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "No interest",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Ideal retest shallow hota hai aur volume fade show karta hai."
    }
  },
  "sc_int_ema_dynamic_support": {
    "HI": {
      "title": "डायनेमिक सपोर्ट: 20 और 50 EMA ट्रेंड निरंतरता",
      "description": "मजबूत अपट्रेंड में कीमत 20 EMA को छूकर पिन बार बनाती है।",
      "questionPrompt": "20 EMA पर पिन बार रिजेक्शन मिलने पर ट्रेड सेटअप क्या होना चाहिए?",
      "options": {
        "opt_1": {
          "label": "डायनेमिक सपोर्ट बाउंस: 20 EMA के नीचे स्टॉप के साथ ट्रेंड निरंतरता में LONG जाएं",
          "explanation": "सही। ट्रेंडिंग मार्केट में 20 EMA गतिशील सपोर्ट के रूप में कार्य करता है।"
        },
        "opt_2": {
          "label": "ट्रेंड खत्म हो गया; तुरंत एग्जिट करें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "EMA का प्राइस एक्शन पर कोई असर नहीं होता",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "ट्रेंडिंग मार्केट में EMA गतिशील सपोर्ट और रेजिस्टेंस का काम करते हैं।"
    },
    "HINGLISH": {
      "title": "Dynamic Support: 20 & 50 EMA Continuation",
      "description": "Strong uptrend me price rising 20 EMA test karke pin bar rejection banati hai.",
      "questionPrompt": "20 EMA touch par pin bar rejection dekhkar trade setup kya hona chahiye?",
      "options": {
        "opt_1": {
          "label": "Dynamic Support Bounce: 20 EMA ke niche SL ke saath trend continuation me LONG jao",
          "explanation": "Correct. Trending markets me moving averages dynamic support offer karti hain."
        },
        "opt_2": {
          "label": "Trend over ho gaya hai, exit all",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "EMA use karna useless hai",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Trending environment me dynamic moving averages excellent pullbacks anchor karti hain."
    }
  },
  "sc_int_momentum_divergence": {
    "HI": {
      "title": "मोमेंटम डाइवर्जेंस: शीर्ष पर थकावट की पहचान",
      "description": "कीमत नया हायर हाई (HH) बनाती है, लेकिन RSI या मोमेंटम ऑसिलेटर लोअर हाई (LH) बना रहा है।",
      "questionPrompt": "कीमत के नए हाई और मोमेंटम के लोअर हाई (बेयरिश डाइवर्जेंस) का क्या मतलब है?",
      "options": {
        "opt_1": {
          "label": "मोमेंटम थकावट: खरीदारों की ताकत घट रही है, रिवर्सल या गहरे पुलबैक की चेतावनी",
          "explanation": "सही। बेयरिश डाइवर्जेंस चेतावनी देती है कि नया हाई कमजोर गति से बना है।"
        },
        "opt_2": {
          "label": "अत्यंत मजबूत ट्रेंड, बिना सोचे समझे खरीदें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "डाइवर्जेंस का कोई महत्व नहीं होता",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "डाइवर्जेंस तुरंत रिवर्सल की गारंटी नहीं है, लेकिन यह टाइट ट्रेलिंग स्टॉप रखने की चेतावनी देती है।"
    },
    "HINGLISH": {
      "title": "Momentum Divergence: Spotting Exhaustion at Highs",
      "description": "Price higher high create karti hai par momentum indicator lower high print kar raha hai.",
      "questionPrompt": "Price ke new high aur momentum ke lower high (Bearish Divergence) ka kya implication hai?",
      "options": {
        "opt_1": {
          "label": "Momentum Exhaustion: Buyers ki strength fade ho rahi hai, pullback warning",
          "explanation": "Correct. Bearish divergence internal momentum exhaustion signal karti hai."
        },
        "opt_2": {
          "label": "Super trend continuation signal, blind buy karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Divergence ignore karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Divergence trend warning sign hai; stops ko tighten karo aur chase mat karo."
    }
  },
  "sc_int_volatility_squeeze": {
    "HI": {
      "title": "अस्थिरता संपीड़न: विस्तार से पहले रेंज संकुचन",
      "description": "कैंडल्स का आकार बहुत छोटा हो गया है और बोलिंगर बैंड्स अत्यधिक संकुचित हो गए हैं।",
      "questionPrompt": "अत्यधिक अस्थिरता संपीड़न (Volatility Squeeze) के बाद क्या अपेक्षित होता है?",
      "options": {
        "opt_1": {
          "label": "दिशात्मक अस्थिरता का जोरदार विस्फोट (Explosive Breakout)",
          "explanation": "सही। संपीड़न के बाद हमेशा अस्थिरता का जोरदार विस्तार होता है।"
        },
        "opt_2": {
          "label": "बाज़ार हमेशा के लिए स्थिर रहेगा",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "वॉल्यूम कभी नहीं बढ़ेगा",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "कंप्रेशन (Compression) के बाद हमेशा एक्सपेंशन (Expansion) आता है।"
    },
    "HINGLISH": {
      "title": "Volatility Compression: Range Squeeze Before Expansion",
      "description": "Candle bodies tiny ho gayi hain aur Bollinger Bands extremely tight squeeze me hain.",
      "questionPrompt": "Extreme volatility compression (Squeeze) ke baad market me kya expect kiya jata hai?",
      "options": {
        "opt_1": {
          "label": "Directional volatility ka explosive breakout expansion",
          "explanation": "Correct. Low volatility periods ko follow karta hai high volatility expansion."
        },
        "opt_2": {
          "label": "Market forever flat rahegi",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Volume zero ho jayega",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Compression hamesha expansion ko lead karta hai. Breakout direction trigger ka wait karo."
    }
  },
  "sc_int_sr_strength": {
    "HI": {
      "title": "सपोर्ट और रेजिस्टेंस: ज़ोन टच काउंट और ताज़गी",
      "description": "रेजिस्टेंस स्तर का 5वीं बार परीक्षण हो रहा है और प्रत्येक पुलबैक उथला होता जा रहा है।",
      "questionPrompt": "बार-बार परीक्षण किए गए रेजिस्टेंस के बारे में क्या सच है?",
      "options": {
        "opt_1": {
          "label": "सप्लाई अवशोषित हो रही है; स्तर कमजोर हो चुका है और ब्रेकआउट की संभावना अधिक है",
          "explanation": "सही। बार-बार परीक्षण से ऑर्डर्स खत्म होते हैं और स्तर कमजोर होता जाता है।"
        },
        "opt_2": {
          "label": "जितनी बार टेस्ट होगा, स्तर उतना ही मजबूत होता जाएगा",
          "explanation": "गलत। यह आम गलतफहमी है।"
        },
        "opt_3": {
          "label": "कीमत हमेशा वहीं अटकी रहेगी",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "सपोर्ट/रेजिस्टेंस जितनी बार टेस्ट होता है, उसके टूटने की संभावना उतनी ही बढ़ जाती है।"
    },
    "HINGLISH": {
      "title": "Support & Resistance: Zone Touch Count & Freshness",
      "description": "Resistance level 5th time test ho raha hai aur successive pullbacks shallower ho rahe hain.",
      "questionPrompt": "Repeatedly tested resistance level ke baare me kya true hai?",
      "options": {
        "opt_1": {
          "label": "Supply orders absorb ho chuke hain; level weak ho gaya hai aur breakout imminent hai",
          "explanation": "Correct. Multiple touches resting limit orders ko absorb karke level ko weak bana dete hain."
        },
        "opt_2": {
          "label": "Jitna touch hoga level utna unbreakable banega",
          "explanation": "Incorrect. Yeh popular myth hai."
        },
        "opt_3": {
          "label": "Price permanently stuck rahegi",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Fresh levels strong hote hain; multiple-tested levels liquidity drain hone se fragile ho jate hain."
    }
  },
  "sc_int_entry_confirmation": {
    "HI": {
      "title": "एंट्री टाइमिंग: ट्रिगर कैंडल की प्रतीक्षा बनाम जल्दबाजी",
      "description": "कीमत सपोर्ट ज़ोन में प्रवेश करती है लेकिन अभी तक कोई रिवर्सल कैंडल नहीं बनी है।",
      "questionPrompt": "अनुशासित ट्रेडर को सपोर्ट ज़ोन में क्या करना चाहिए?",
      "options": {
        "opt_1": {
          "label": "पुष्ट ट्रिगर कैंडल (जैसे बुलिश पिन बार या एनगल्फिंग) के क्लोज होने की प्रतीक्षा करें",
          "explanation": "सही। गिरते चाकू को पकड़ने के बजाय खरीदारों के प्रवेश की पुष्टि आवश्यक है।"
        },
        "opt_2": {
          "label": "बिना किसी कैंडल क्लोज के तुरंत आँख बंद करके खरीदें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "सपोर्ट पर तुरंत शॉर्ट करें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "ट्रिगर कैंडल की पुष्टि के बिना एंट्री लेना 'गिरते चाकू' को पकड़ने जैसा है।"
    },
    "HINGLISH": {
      "title": "Entry Timing: Trigger Candle Confirmation vs Front-Running",
      "description": "Price support zone me enter karti hai par abhi tak koi reversal confirmation candle form nahi hui.",
      "questionPrompt": "Disciplined execution rules ke according trader ko kya karna chahiye?",
      "options": {
        "opt_1": {
          "label": "Confirmed trigger candle (Bullish Pin Bar / Engulfing) close hone ka wait karo",
          "explanation": "Correct. Falling knife catch karne se bacho aur buyers ki actual confirmation dekho."
        },
        "opt_2": {
          "label": "Immediate blind limit order execute karo bina confirmation ke",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Support pe panic short kar do",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Trigger candle confirmation false breakdown se protect karti hai."
    }
  },
  "sc_int_trailing_stop": {
    "HI": {
      "title": "ट्रेड मैनेजमेंट: संरचनात्मक स्तरों पर ट्रेलिंग स्टॉप लॉस",
      "description": "आपका LONG ट्रेड 2R लाभ में है और कीमत ने नया हायर लो (HL) बनाया है।",
      "questionPrompt": "संरचनात्मक ट्रेलिंग स्टॉप लॉस को कहाँ स्थानांतरित करना चाहिए?",
      "options": {
        "opt_1": {
          "label": "हाल ही में पुष्ट हुए हायर लो (HL) के ठीक नीचे",
          "explanation": "सही। संरचना के नीचे ट्रेल करने से लाभ लॉक होता है और सांस लेने की जगह मिलती है।"
        },
        "opt_2": {
          "label": "मौजूदा बाजार भाव से केवल ₹0.50 नीचे",
          "explanation": "गलत। बहुत टाइट स्टॉप सामान्य उतार-चढ़ाव में कट जाएगा।"
        },
        "opt_3": {
          "label": "स्टॉप लॉस को हटा दें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "स्टॉप लॉस को यादृच्छिक अंकों के बजाय हमेशा संरचनात्मक पिवट्स (HL/LH) के पीछे ट्रेल करें।"
    },
    "HINGLISH": {
      "title": "Trade Management: Trailing Stop to Structure",
      "description": "Aapka LONG position 2R profit me hai aur price ne fresh Higher Low pivot validate kar diya hai.",
      "questionPrompt": "Structural trailing stop loss ko kahan move karna chahiye?",
      "options": {
        "opt_1": {
          "label": "Recently confirmed Higher Low (HL) pivot ke slightly niche",
          "explanation": "Correct. Structural pivot ke niche trail karne se profit lock hota hai aur room to breathe milta hai."
        },
        "opt_2": {
          "label": "Market price ke just 50 paise niche",
          "explanation": "Incorrect. Random tight stops normal noise me hit ho jate hain."
        },
        "opt_3": {
          "label": "Stop loss remove kar do",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Trailing stops hamesha market structure pivots ke protection me hone chahiye."
    }
  },
  "sc_int_market_regime": {
    "HI": {
      "title": "मार्केट व्यवस्था: ट्रेंडिंग बनाम साइडवेज़ चॉपी मार्केट",
      "description": "कीमत बार-बार 20 EMA को काट रही है और दोनों तरफ झूठे ब्रेकआउट दे रही है।",
      "questionPrompt": "चॉपी साइडवेज़ मार्केट में ट्रेंड-फॉलोइंग स्ट्रेटेजी का क्या परिणाम होगा?",
      "options": {
        "opt_1": {
          "label": "लगातार छोटे नुकसान (Whipsaws), रेंज-बाउंड रणनीतियों पर स्विच करें या किनारे रहें",
          "explanation": "सही। ट्रेंड-फॉलोइंग सेटअप रेंज-बाउंड मार्केट में काम नहीं करते।"
        },
        "opt_2": {
          "label": "अति-उच्च लाभ",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "कोई अंतर नहीं पड़ेगा",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "मार्केट व्यवस्था (Regime) पहचानना आपकी रणनीति की सफलता का 80% हिस्सा है।"
    },
    "HINGLISH": {
      "title": "Market Regime: Trending vs Choppy Mean-Reverting",
      "description": "Price 20 EMA ke across continuously oscillate kar rahi hai aur dono sides false breakouts de rahi hai.",
      "questionPrompt": "Choppy range regime me trend-following breakout strategies ka kya result hota hai?",
      "options": {
        "opt_1": {
          "label": "Repeated whipsaw losses, range-bound mean-reverting playbooks use karo ya sideline raho",
          "explanation": "Correct. Trending strategies choppy regimes me consecutive drawdowns face karti hain."
        },
        "opt_2": {
          "label": "Super high profits guaranteed",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Koi difference nahi padta",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "First define market regime: trending me ride pullbacks, choppy me buy low / sell high boundaries."
    }
  },
  "sc_adv_liquidity_sweep_bull_trap": {
    "HI": {
      "title": "संस्थागत तंत्र: बाय स्टॉप लिक्विडिटी स्वीप (Bull Trap)",
      "description": "कीमत प्रमुख स्विंग हाई को पार करती है, फिर तुरंत भारी वॉल्यूम के साथ रेंज में वापस धकेल दी जाती है।",
      "questionPrompt": "स्विंग हाई के ऊपर लिक्विडिटी स्वीप के बाद रेंज में वापसी क्या संकेत देती है?",
      "options": {
        "opt_1": {
          "label": "लिक्विडिटी स्वीप (Bull Trap): संस्थागत विक्रेताओं ने ब्रेकआउट खरीदारों को फंसाकर लिक्विडिटी ली, SHORT की तलाश करें",
          "explanation": "सही। स्मार्ट मनी ने बाय-स्टॉप्स को ट्रिगर कराकर अपनी बड़ी सेल पोजीशन भरी।"
        },
        "opt_2": {
          "label": "मजबूत ब्रेकआउट, तुरंत LONG जाएं",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "यह एक सामान्य कैंडल है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "रिटेल ट्रेडर्स ब्रेकआउट खरीदते हैं, जबकि संस्थाएं लिक्विडिटी स्वीप पर विपरीत दिशा में ट्रेड करती हैं।"
    },
    "HINGLISH": {
      "title": "Institutional Mechanics: Buy Stop Liquidity Sweep (Bull Trap)",
      "description": "Price major swing high ko pierce karti hai, fir heavy volume supply ke saath wapas range me flush ho jaati hai.",
      "questionPrompt": "Swing high ke upar liquidity sweep ke baad range me collapse kya indicate karta hai?",
      "options": {
        "opt_1": {
          "label": "Liquidity Sweep (Bull Trap): Smart money ne breakout buyers ko trap karke liquidity grab ki, SHORT plan karo",
          "explanation": "Correct. Institutions ne resting buy stops trigger karwa ke apni short positions fill ki hain."
        },
        "opt_2": {
          "label": "Strong breakout, chase long immediately",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Normal wick",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Breakout failure after liquidity grab creates aggressive fast moves in the opposite direction."
    }
  },
  "sc_adv_bear_trap_spring": {
    "HI": {
      "title": "वायकॉफ स्प्रिंग: रेंज लो के नीचे सेल स्टॉप लिक्विडिटी स्वीप",
      "description": "कीमत रेंज सपोर्ट के नीचे गिरती है, पैनिक सेलर्स को आकर्षित करती है, फिर एक मजबूत बुलिश कैंडल के साथ वापस रेंज में प्रवेश करती है।",
      "questionPrompt": "सपोर्ट के नीचे फॉल्स ब्रेकडाउन और मजबूत रिकवरी (Spring) पर क्या एक्शन होना चाहिए?",
      "options": {
        "opt_1": {
          "label": "वायकॉफ स्प्रिंग (Wyckoff Spring): स्वीप लो के नीचे स्टॉप के साथ रेंज हाई को लक्ष्य बनाकर LONG प्रवेश करें",
          "explanation": "सही। विक्रेताओं का स्टॉप हंट पूरा हो चुका है और कीमत ऊपरी लिक्विडिटी की ओर बढ़ेगी।"
        },
        "opt_2": {
          "label": "घबराकर बेयरिश ट्रेड जोड़ें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "कुछ न करें और नुकसान देखें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "स्प्रिंग (Spring) सबसे शक्तिशाली और कम जोखिम वाले रिवर्सल पैटर्न्स में से एक है।"
    },
    "HINGLISH": {
      "title": "Wyckoff Spring: Sell Stop Sweep Below Range Lows",
      "description": "Price support floor ke niche flush hoti hai, panic sellers trap hote hain, fir aggressive green candle ke saath range reclaim karti hai.",
      "questionPrompt": "Support sweep ke baad sharp range reclaim (Spring) par institutional execution thesis kya hai?",
      "options": {
        "opt_1": {
          "label": "Wyckoff Spring: Sweep low ke niche SL ke saath range high target karke LONG execute karo",
          "explanation": "Correct. Sell stops absorb ho chuke hain aur fuel ab upper boundaries ki taraf shift ho gaya hai."
        },
        "opt_2": {
          "label": "Breakdown confirm maan kar short add karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Wait and watch",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Failed breakdown below key support provides the tightest stop loss with highest R:R potential."
    }
  },
  "sc_adv_htf_orderflow": {
    "HI": {
      "title": "ऑर्डरफ्लो संगम: वैल्यू एरिया माइग्रेशन और स्वीकृति",
      "description": "कीमत पिछले दिन के वैल्यू एरिया हाई (VAH) से ऊपर स्वीकार हो रही है और लगातार उच्च वॉल्यूम नोड्स (HVN) बना रही है।",
      "questionPrompt": "वैल्यू एरिया के ऊपर मूल्य स्वीकृति का क्या अर्थ है?",
      "options": {
        "opt_1": {
          "label": "संस्थागत खरीदार उच्च कीमतों को स्वीकार कर रहे हैं; ट्रेंडिंग अपट्रेंड विस्तार की उम्मीद करें",
          "explanation": "सही। वॉल्यूम प्रोफाइल पर वैल्यू का ऊपर खिसकना संस्थागत संचय की पुष्टि करता है।"
        },
        "opt_2": {
          "label": "कीमत तुरंत कल के लो पर गिर जाएगी",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "वॉल्यूम प्रोफाइल बेकार है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "वैल्यू एरिया का विस्थापन (Migration) असली संस्थागत ट्रेंड की पुष्टि करता है।"
    },
    "HINGLISH": {
      "title": "Orderflow Confluence: Value Area Migration & Acceptance",
      "description": "Price previous day Value Area High (VAH) ke upar accept ho rahi hai aur higher volume nodes build kar rahi hai.",
      "questionPrompt": "Value Area ke upar sustained acceptance ka institutional meaning kya hai?",
      "options": {
        "opt_1": {
          "label": "Institutional buyers higher valuation accept kar rahe hain; trend expansion continuation expect karo",
          "explanation": "Correct. Value migration higher prices ko validate karti hai."
        },
        "opt_2": {
          "label": "Price immediately session low touch karegi",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Volume profile invalid hai",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Value acceptance above prior range confirms genuine conviction beyond pure liquidity probes."
    }
  },
  "sc_adv_volatility_regime_shift": {
    "HI": {
      "title": "अस्थिरता व्यवस्था परिवर्तन: ATR विस्तार और पोजीशन साइजिंग",
      "description": "अचानक समाचार घटना के बाद ATR (Average True Range) 3 गुना बढ़ जाता है।",
      "questionPrompt": "अस्थिरता 3 गुना बढ़ने पर पेशेवर जोखिम प्रबंधन नियम क्या कहता है?",
      "options": {
        "opt_1": {
          "label": "पोजीशन का आकार 1/3 तक घटाएं और स्टॉप लॉस को व्यापक स्ट्रक्चरल बफर दें",
          "explanation": "सही। यदि ATR बढ़ता है, तो कुल जोखिम (₹) को 1% पर स्थिर रखने के लिए मात्रा कम करनी होगी।"
        },
        "opt_2": {
          "label": "उसी पोजीशन साइज के साथ ट्रेड करें और टाइट स्टॉप रखें",
          "explanation": "गलत। सामान्य शोर में स्टॉप कट जाएगा।"
        },
        "opt_3": {
          "label": "लीवरेज को दोगुना करें",
          "explanation": "गलत। इससे खाता खाली हो सकता है।"
        }
      },
      "teachingNote": "हमेशा अस्थिरता (Volatility) के अनुसार पोजीशन साइज तय करें, स्थिर लॉट से नहीं।"
    },
    "HINGLISH": {
      "title": "Volatility Regimes: Regime Shifts & Sizing Adjustments",
      "description": "Macro news event ke baad ATR (Average True Range) 3x expand ho jata hai.",
      "questionPrompt": "Extreme volatility surge me disciplined institutional risk rule kya dictate karta hai?",
      "options": {
        "opt_1": {
          "label": "Position size ko 1/3 cut karo aur wider structural stop loss buffer maintain karo",
          "explanation": "Correct. Risk constant rakhne ke liye jab stop distance 3x hota hai toh shares 1/3 karne hote hain."
        },
        "opt_2": {
          "label": "Same position size rakho with tightest stop",
          "explanation": "Incorrect. Market noise me stop prematurely hit ho jayega."
        },
        "opt_3": {
          "label": "Leverage double kar do",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Always scale position size inversely with volatility to keep absolute downside strictly capped."
    }
  },
  "sc_adv_failed_breakout_absorption": {
    "HI": {
      "title": "ऑर्डरफ्लो अवशोषण: प्रमुख स्तर पर भारी वॉल्यूम अवशोषण",
      "description": "रेजिस्टेंस पर 50,000 शेयरों की आक्रामक मार्केट खरीद आती है, लेकिन कीमत 1 पैसा भी ऊपर नहीं बढ़ पाती।",
      "questionPrompt": "भारी खरीद वॉल्यूम के बावजूद कीमत न बढ़ने (Absorption) का क्या अर्थ है?",
      "options": {
        "opt_1": {
          "label": "पैसिव सेलर्स (आइसबर्ग ऑर्डर) ने खरीदारों के सभी ऑर्डर सोख लिए हैं; नीचे की ओर रिवर्सल की संभावना",
          "explanation": "सही। आक्रामक खरीद के बावजूद कीमत न बढ़ना दर्शाता है कि कोई बड़ा खिलाड़ी भारी मात्रा में बेच रहा है।"
        },
        "opt_2": {
          "label": "खरीदार नियंत्रण में हैं, तुरंत और खरीदें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "डेटा में तकनीकी त्रुटि है",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "प्रयास बनाम परिणाम (Effort vs Result): भारी वॉल्यूम पर प्रगति न होना अवशोषण का स्पष्ट प्रमाण है।"
    },
    "HINGLISH": {
      "title": "Orderflow Absorption: High Volume Absorption at Key Level",
      "description": "Resistance par 50,000 contracts ki aggressive market buying aati hai par price 1 tick bhi upar move nahi karti.",
      "questionPrompt": "Extreme aggressive buying ke baad zero price displacement (Absorption) kya demonstrate karta hai?",
      "options": {
        "opt_1": {
          "label": "Passive iceberg limit sellers ne buyers ko completely absorb kar liya; downward reversal imminent",
          "explanation": "Correct. Effort vs Result mismatch institutional absorption prove karta hai."
        },
        "opt_2": {
          "label": "Buyers strong hain, buy more",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Data glitch",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Effort without result signals hidden absorption by dominant opposing institutional orders."
    }
  },
  "sc_adv_asymmetric_trade_mgmt": {
    "HI": {
      "title": "ट्रेड मैनेजमेंट: असममित स्केलिंग और ब्रेक-इवेन निष्पादन",
      "description": "आपका ट्रेड 3R लाभ पर पहुँच चुका है और हायर टाइमफ्रेम रेजिस्टेंस सामने है।",
      "questionPrompt": "असममित बढ़त बनाए रखने के लिए सर्वश्रेष्ठ ट्रेड प्रबंधन क्या है?",
      "options": {
        "opt_1": {
          "label": "50% आंशिक लाभ बुक करें और शेष स्टॉप को ब्रेक-इवेन (प्रवेश मूल्य) पर ट्रेल करें",
          "explanation": "सही। लाभ लॉक करना और जोखिम-मुक्त स्थिति बनाए रखना दीर्घकालिक लाभप्रदता की कुंजी है।"
        },
        "opt_2": {
          "label": "पूर्ण पोजीशन को छोड़ दें और स्टॉप लॉस हटा दें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "रेजिस्टेंस पर पूरी पोजीशन में और अधिक शेयर जोड़ें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "जीतते हुए ट्रेड को कभी हारने वाले ट्रेड में न बदलने दें।"
    },
    "HINGLISH": {
      "title": "Trade Management: Asymmetric Scaling & Breakeven Execution",
      "description": "Position 3R target achieve kar chuki hai aur nearby HTF major resistance zone approaching hai.",
      "questionPrompt": "Asymmetric compounding protect karne ke liye professional execution protocol kya hai?",
      "options": {
        "opt_1": {
          "label": "Take 50% partial profits aur remaining position ka stop loss entry (Breakeven) pe trail karo",
          "explanation": "Correct. Lock banked alpha and let the runner ride with zero downside risk."
        },
        "opt_2": {
          "label": "Ignore karo aur bina SL baith jao",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Resistance ke samne blind add karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Never allow a multi-R winning trade to degenerate into an unnecessary capital loss."
    }
  },
  "sc_adv_regime_position_sizing": {
    "HI": {
      "title": "मात्रात्मक साइजिंग: केली मानदंड और पूंजी संरक्षण",
      "description": "आपकी रणनीति का विन रेट 55% है और औसत R:R 1:1.8 है।",
      "questionPrompt": "ड्रॉडाउन से बचने के लिए अधिकतम खाता जोखिम क्या होना चाहिए?",
      "options": {
        "opt_1": {
          "label": "प्रति ट्रेड कुल पूंजी का 1% से 1.5% तक सख्त जोखिम",
          "explanation": "सही। 1% जोखिम पर 10 लगातार नुकसान होने पर भी पूंजी सुरक्षित रहती है।"
        },
        "opt_2": {
          "label": "प्रति ट्रेड 25% जोखिम लें",
          "explanation": "गलत। केवल 4 नुकसान में खाता 0 हो जाएगा।"
        },
        "opt_3": {
          "label": "प्रति ट्रेड 50% लीवरेज",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "ट्रेडिंग का पहला नियम जीवित रहना है। 1% नियम पूंजी की रक्षा करता है।"
    },
    "HINGLISH": {
      "title": "Quantitative Sizing: Kelly Criterion & Capital Preservation",
      "description": "Aapki trading strategy ka historical win rate 55% hai aur average R:R 1:1.8 hai.",
      "questionPrompt": "Max drawdown survivability ke liye optimal risk per trade parameter kya hona chahiye?",
      "options": {
        "opt_1": {
          "label": "Strictly 1% to 1.5% equity risk per trade",
          "explanation": "Correct. 1% risk ensures you survive statistically unavoidable 10-trade losing streaks."
        },
        "opt_2": {
          "label": "25% risk per trade",
          "explanation": "Incorrect. Guarantees account blowout in inevitable drawdown clusters."
        },
        "opt_3": {
          "label": "All-in on high conviction setups",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Capital preservation comes before capital appreciation. Stay alive to exploit statistical edge."
    }
  },
  "sc_adv_statistical_expectancy": {
    "HI": {
      "title": "सांख्यिकीय सोच: 100 ट्रेड्स में गणितीय उम्मीद (Expectancy)",
      "description": "ट्रेडर लगातार 3 नुकसान के बाद अपनी रणनीति बदलने की सोच रहा है।",
      "questionPrompt": "सांख्यिकीय बढ़त को समझने वाले पेशेवर ट्रेडर को क्या करना चाहिए?",
      "options": {
        "opt_1": {
          "label": "योजना पर टिके रहें: किसी भी वैध रणनीति में 3-5 नुकसान का क्लस्टर सामान्य है; 100 ट्रेड्स के नमूने पर ध्यान दें",
          "explanation": "सही। एकल ट्रेड का परिणाम यादृच्छिक होता है, लेकिन बढ़त बड़े नमूने में काम करती है।"
        },
        "opt_2": {
          "label": "रणनीति को तुरंत फेंक दें और हर दिन नया इंडिकेटर खोजें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "अगले ट्रेड में नुकसान की भरपाई के लिए डबल रिस्क लें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "ट्रेडिंग संभावनाओं का खेल है। 3 ट्रेड्स से सिस्टम का मूल्यांकन नहीं किया जा सकता।"
    },
    "HINGLISH": {
      "title": "Statistical Thinking: Mathematical Expectancy Across 100 Trades",
      "description": "Trader consecutive 3 stop losses hit hone ke baad emotional hokar system scrap karne ka soch raha hai.",
      "questionPrompt": "Statistical edge aur probability distribution samajhne waale disciplined trader ka response kya hoga?",
      "options": {
        "opt_1": {
          "label": "Execution discipline maintain karo: 3-5 losing clusters random distribution ka part hain; 100-trade sample judge karo",
          "explanation": "Correct. Single trade outcome is random; systematic edge reveals itself over statistical samples."
        },
        "opt_2": {
          "label": "Strategy throw away karo aur roz naya indicator hunt karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Revenge trading karke next trade me 3x sizing dalo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Think in bets over 100 trades. Individual outcomes are noise; your process is the signal."
    }
  },
  "sc_adv_boss_institutional_trap": {
    "HI": {
      "title": "बॉस चुनौती: संस्थागत दोहरा स्वीप (Double Sweep)",
      "description": "बाज़ार पहले सपोर्ट को नीचे तोड़ता है (सेलर्स को फंसाता है), फिर अचानक ऊपर जाकर रेजिस्टेंस को तोड़ता है (बायर्स को फंसाता है)।",
      "questionPrompt": "इस दोहरे लिक्विडिटी स्वीप के बाद रेंज के बीच में वापसी पर सही व्याख्या क्या है?",
      "options": {
        "opt_1": {
          "label": "दोहरा लिक्विडिटी स्वीप: दोनों तरफ के स्टॉप्स साफ किए गए हैं; जब तक दिशात्मक संतुलन न बने किनारे रहें",
          "explanation": "सही। दोनों तरफ के रिटेल ट्रेडर्स को बाहर करने के बाद बाज़ार संतुलन की तलाश में है।"
        },
        "opt_2": {
          "label": "बाज़ार में सभी पैसे लगा दें",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "आँख बंद करके बाय करें",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "जब दोनों दिशाओं में लिक्विडिटी स्वीप हो, तो धैर्य ही सबसे बड़ा हथियार है।"
    },
    "HINGLISH": {
      "title": "BOSS CHALLENGE: The Institutional Double Sweep",
      "description": "Market pehle range low sweep karti hai (trapping shorts), fir immediate surge karke range high sweep karti hai (trapping longs).",
      "questionPrompt": "Dono sides sweep hone ke baad price equilibrium me wapas aane par disciplined interpretation kya hai?",
      "options": {
        "opt_1": {
          "label": "Double Liquidity Sweep: Both extremes cleared by smart money; wait for fresh consolidation boundaries",
          "explanation": "Correct. Maximum pain inflicted on breakout participants both sides. Patience is required."
        },
        "opt_2": {
          "label": "All-in aggressive leverage buy karo",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Coin toss trade execute karo",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "When institutions hunt liquidity on both boundaries, non-participation protects hard-earned equity."
    }
  },
  "sc_adv_hidden_future_decision": {
    "HI": {
      "title": "उन्नत निष्पादन: ट्रेंड इनवैलिडेशन बनाम जटिल पुलबैक",
      "description": "कीमत अपट्रेंड में है लेकिन पूर्व स्विंग लो के ठीक पास पहुंच गई है।",
      "questionPrompt": "अपट्रेंड को अमान्य (Invalidated) कब माना जाएगा?",
      "options": {
        "opt_1": {
          "label": "जब एक पूर्ण कैंडल बॉडी पिछले महत्वपूर्ण स्विंग लो के नीचे बंद हो जाए (BOS)",
          "explanation": "सही। केवल एक विक नहीं, बल्कि क्लोज होना स्ट्रक्चरल इनवैलिडेशन की पुष्टि करता है।"
        },
        "opt_2": {
          "label": "जब कीमत लाल कैंडल दिखाए",
          "explanation": "गलत।"
        },
        "opt_3": {
          "label": "जब कोई इंडिकेटर मुड़े",
          "explanation": "गलत।"
        }
      },
      "teachingNote": "इनवैलिडेशन स्तर को सटीक चार्ट संरचना पर आधारित होना चाहिए।"
    },
    "HINGLISH": {
      "title": "Advanced Execution: Trend Invalidation vs Complex Pullback",
      "description": "Uptrend me deep pullback key swing low pivot ke paas consolidate ho raha hai.",
      "questionPrompt": "Bullish trend structure kab definitively Invalidated (CHoCH / BOS) declare hoga?",
      "options": {
        "opt_1": {
          "label": "Jab full candle body decisive prior swing low pivot ke niche close ho jaye",
          "explanation": "Correct. Structural pivot ke niche decisive close uptrend invalidation confirm karta hai."
        },
        "opt_2": {
          "label": "Normal red candle bante hi",
          "explanation": "Incorrect."
        },
        "opt_3": {
          "label": "Random RSI tick pe",
          "explanation": "Incorrect."
        }
      },
      "teachingNote": "Define exact objective structural invalidation before entering, and honor it without hesitation."
    }
  }
};

/**
 * Localizes a TrainingScenario based on the active application language.
 * Strictly preserves IDs, levels, categories, metrics, and user progress.
 */
export function getLocalizedScenario(
  scenario: TrainingScenario | null | undefined, 
  lang: AppLanguage | string = 'EN'
): TrainingScenario | null {
  if (!scenario) return null as any;
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return scenario;

  const loc = LOCALIZED_SCENARIOS[scenario.id];
  if (!loc || !loc[cleanLang]) return scenario;

  const meta = loc[cleanLang];
  return {
    ...scenario,
    title: meta.title || scenario.title,
    description: meta.description || scenario.description,
    questionPrompt: meta.questionPrompt || scenario.questionPrompt,
    teachingNote: meta.teachingNote || scenario.teachingNote,
    options: scenario.options.map(opt => {
      const optLoc = meta.options && meta.options[opt.id];
      if (optLoc) {
        return {
          ...opt,
          label: optLoc.label || opt.label,
          explanation: optLoc.explanation || opt.explanation
        };
      }
      return opt;
    })
  };
}

/**
 * Returns a localized scenario title
 */
export function getLocalizedScenarioTitle(
  id: string, 
  defaultTitle: string, 
  lang: AppLanguage | string = 'EN'
): string {
  const cleanLang = (lang ? String(lang).toUpperCase().trim() : 'EN') as 'EN' | 'HI' | 'HINGLISH';
  if (cleanLang === 'EN') return defaultTitle;

  const loc = LOCALIZED_SCENARIOS[id];
  if (loc && loc[cleanLang] && loc[cleanLang].title) {
    return loc[cleanLang].title;
  }
  return defaultTitle;
}
