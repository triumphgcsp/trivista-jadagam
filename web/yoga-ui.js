// Yoga · Dhyanam tab: silent Surya Namaskar guide, breathing (pranayama) guide, meditation timer and
// peaceful music. The instrument/nature sounds are synthesised with Web Audio (offline). The shop/office
// player streams free-licence recordings from Wikimedia Commons, the person's YouTube picks, or own files.
(() => {
  const L6 = ["ta", "en", "te", "kn", "ml", "hi"];
  const S = {
    tab: ["யோகா · தியானம்", "Yoga · Meditation", "యోగా · ధ్యానం", "ಯೋಗ · ಧ್ಯಾನ", "യോഗ · ധ്യാനം", "योग · ध्यान"],
    sn: ["மௌன சூரிய நமஸ்காரம்", "Silent Surya Namaskar", "మౌన సూర్య నమస్కారం", "ಮೌನ ಸೂರ್ಯ ನಮಸ್ಕಾರ", "മൗന സൂര്യനമസ്കാരം", "मौन सूर्य नमस्कार"],
    sn_help: ["ஒலி இல்லாமல் ஒவ்வொரு நிலையும் திரையில் காட்டப்படும்.", "Each pose is shown on screen, without sound.", "శబ్దం లేకుండా ప్రతి భంగిమ తెరపై చూపబడుతుంది.",
      "ಶಬ್ದವಿಲ್ಲದೆ ಪ್ರತಿ ಭಂಗಿ ಪರದೆಯಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.", "ശബ്ദമില്ലാതെ ഓരോ ആസനവും സ്ക്രീനിൽ കാണിക്കും.", "बिना आवाज़ के हर आसन स्क्रीन पर दिखेगा।"],
    secs: ["ஒவ்வொரு நிலை (வினாடி)", "Seconds per pose", "ప్రతి భంగిమ (సెకన్లు)", "ಪ್ರತಿ ಭಂಗಿ (ಸೆಕೆಂಡು)", "ഓരോ ആസനം (സെക്കൻഡ്)", "हर आसन (सेकंड)"],
    rounds: ["சுற்றுகள்", "Rounds", "ఆవృత్తులు", "ಸುತ್ತುಗಳು", "ചുറ്റുകൾ", "चक्र"],
    round: ["சுற்று", "Round", "ఆవృత్తి", "ಸುತ್ತು", "ചുറ്റ്", "चक्र"],
    start: ["▶ தொடங்கு", "▶ Start", "▶ ప్రారంభం", "▶ ಆರಂಭ", "▶ ആരംഭിക്കുക", "▶ शुरू"],
    pause: ["⏸ இடைநிறுத்து", "⏸ Pause", "⏸ విరామం", "⏸ ವಿರಾಮ", "⏸ നിർത്തിവയ്ക്കുക", "⏸ रोकें"],
    stop: ["⏹ நிறுத்து", "⏹ Stop", "⏹ ఆపు", "⏹ ನಿಲ್ಲಿಸಿ", "⏹ നിർത്തുക", "⏹ बंद करें"],
    caution: ["உடல்நலக் குறைவு, கர்ப்பம், முதுகு வலி இருந்தால் மருத்துவர் அல்லது யோகா ஆசிரியரிடம் கேட்டுச் செய்யவும்.",
      "If you have a health condition, are pregnant or have back pain, ask a doctor or yoga teacher first.",
      "ఆరోగ్య సమస్య, గర్భం, వెన్నునొప్పి ఉంటే వైద్యుడిని లేదా యోగా గురువును అడిగి చేయండి.", "ಆರೋಗ್ಯ ಸಮಸ್ಯೆ, ಗರ್ಭಾವಸ್ಥೆ, ಬೆನ್ನುನೋವು ಇದ್ದರೆ ವೈದ್ಯರು ಅಥವಾ ಯೋಗ ಗುರುವನ್ನು ಕೇಳಿ ಮಾಡಿ.",
      "ആരോഗ്യപ്രശ്നം, ഗർഭം, നടുവേദന ഉണ്ടെങ്കിൽ ഡോക്ടറോടോ യോഗ അധ്യാപകനോടോ ചോദിച്ച് ചെയ്യുക.", "कोई बीमारी, गर्भावस्था या कमर दर्द हो तो पहले डॉक्टर या योग शिक्षक से पूछें।"],
    br: ["மூச்சுப் பயிற்சி (பிராணாயாமம்)", "Breathing (Pranayama)", "శ్వాస సాధన (ప్రాణాయామం)", "ಉಸಿರಾಟ (ಪ್ರಾಣಾಯಾಮ)", "ശ്വസനം (പ്രാണായാമം)", "श्वास (प्राणायाम)"],
    med: ["தியான நேரம்", "Meditation timer", "ధ్యాన సమయం", "ಧ್ಯಾನ ಸಮಯ", "ധ്യാന സമയം", "ध्यान टाइमर"],
    min: ["நிமிடம்", "min", "నిమి", "ನಿಮಿ", "മിനിറ്റ്", "मिनट"],
    bell: ["தொடக்கம், முடிவில் மெல்லிய மணி", "Soft bell at start and end", "ప్రారంభం, ముగింపులో మెల్లని గంట", "ಆರಂಭ, ಕೊನೆಯಲ್ಲಿ ಮೃದು ಗಂಟೆ", "തുടക്കത്തിലും അവസാനത്തിലും മൃദു മണി", "शुरू और अंत में हल्की घंटी"],
    done: ["தியானம் நிறைவு 🙏", "Meditation complete 🙏", "ధ్యానం పూర్తి 🙏", "ಧ್ಯಾನ ಪೂರ್ಣ 🙏", "ധ്യാനം പൂർത്തിയായി 🙏", "ध्यान पूर्ण 🙏"],
    mus: ["அமைதியான இசை (இலவசம்)", "Peaceful music (free)", "ప్రశాంత సంగీతం (ఉచితం)", "ಶಾಂತ ಸಂಗೀತ (ಉಚಿತ)", "ശാന്ത സംഗീതം (സൗജന്യം)", "शांत संगीत (मुफ़्त)"],
    mus_help: ["இசை உங்கள் கைபேசியிலேயே உருவாக்கப்படுகிறது: பதிவிறக்கம் இல்லை, இணையம் தேவையில்லை. ஒன்றுக்கு மேற்பட்டவற்றைச் சேர்த்து இசைக்கலாம்.",
      "The sound is made right on your phone: no download, works offline. You can mix more than one.",
      "సంగీతం మీ ఫోన్‌లోనే తయారవుతుంది: డౌన్‌లోడ్ లేదు, ఆఫ్‌లైన్‌లోనూ పనిచేస్తుంది. ఒకటి కంటే ఎక్కువ కలపవచ్చు.",
      "ಸಂಗೀತ ನಿಮ್ಮ ಫೋನಿನಲ್ಲೇ ತಯಾರಾಗುತ್ತದೆ: ಡೌನ್‌ಲೋಡ್ ಇಲ್ಲ, ಆಫ್‌ಲೈನ್‌ನಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸೇರಿಸಬಹುದು.",
      "സംഗീതം നിങ്ങളുടെ ഫോണിൽ തന്നെ ഉണ്ടാക്കുന്നു: ഡൗൺലോഡ് ഇല്ല, ഓഫ്‌ലൈനിലും പ്രവർത്തിക്കും. ഒന്നിലധികം ചേർക്കാം.",
      "संगीत आपके फ़ोन में ही बनता है: कोई डाउनलोड नहीं, ऑफ़लाइन भी चलता है। एक से अधिक मिला सकते हैं।"],
    raga: ["ராகம்", "Raga", "రాగం", "ರಾಗ", "രാഗം", "राग"],
    inst: ["இசைக்கருவிகள் (கர்நாடக இசை)", "Instruments (Carnatic)", "వాద్యాలు (కర్ణాటక సంగీతం)", "ವಾದ್ಯಗಳು (ಕರ್ನಾಟಕ ಸಂಗೀತ)", "വാദ്യങ്ങൾ (കർണാടക സംഗീതം)", "वाद्य (कर्नाटक संगीत)"],
    nature: ["ஸ்ருதி, இயற்கை ஒலி", "Drone and nature", "శ్రుతి, ప్రకృతి ధ్వని", "ಶ್ರುತಿ, ಪ್ರಕೃತಿ ಧ್ವನಿ", "ശ്രുതി, പ്രകൃതി ശബ്ദം", "श्रुति और प्रकृति"],
    bg: ["கடை / அலுவலகப் பின்னணி இசை", "Shop / office background music", "షాప్ / ఆఫీస్ నేపథ్య సంగీతం", "ಅಂಗಡಿ / ಕಚೇರಿ ಹಿನ್ನೆಲೆ ಸಂಗೀತ", "കട / ഓഫീസ് പശ്ചാത്തല സംഗീതം", "दुकान / ऑफ़िस पृष्ठभूमि संगीत"],
    bg_help: ["உங்கள் கைபேசியில் உள்ள இசைக் கோப்புகளை (MP3) சேர்க்கவும். அவை இந்தக் கருவியில் மட்டுமே சேமிக்கப்படும்; ஒன்றன்பின் ஒன்றாக இடைவிடாமல் ஒலிக்கும். பொது இடத்தில் இசைக்க உரிமை உள்ள இசையை மட்டும் பயன்படுத்தவும்.",
      "Add music files (MP3) from this phone. They stay on this device only and play one after another, non-stop. Use only music you have the right to play in public.",
      "ఈ ఫోన్‌లోని సంగీత ఫైళ్లు (MP3) జోడించండి. అవి ఈ పరికరంలోనే ఉంటాయి; ఆగకుండా ఒకదాని తర్వాత ఒకటి వినిపిస్తాయి. బహిరంగంగా వినిపించే హక్కు ఉన్న సంగీతమే వాడండి.",
      "ಈ ಫೋನಿನ ಸಂಗೀತ ಫೈಲ್‌ಗಳನ್ನು (MP3) ಸೇರಿಸಿ. ಅವು ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತವೆ; ನಿಲ್ಲದೆ ಒಂದರ ನಂತರ ಒಂದು ಕೇಳಿಸುತ್ತವೆ. ಸಾರ್ವಜನಿಕವಾಗಿ ನುಡಿಸುವ ಹಕ್ಕಿರುವ ಸಂಗೀತ ಮಾತ್ರ ಬಳಸಿ.",
      "ഈ ഫോണിലെ സംഗീത ഫയലുകൾ (MP3) ചേർക്കുക. അവ ഈ ഉപകരണത്തിൽ മാത്രം; നിർത്താതെ ഒന്നിനു പിറകെ ഒന്നായി പ്ലേ ചെയ്യും. പൊതുസ്ഥലത്ത് പ്ലേ ചെയ്യാൻ അവകാശമുള്ള സംഗീതം മാത്രം ഉപയോഗിക്കുക.",
      "इस फ़ोन से संगीत फ़ाइलें (MP3) जोड़ें। वे केवल इसी डिवाइस पर रहेंगी और बिना रुके एक के बाद एक बजेंगी। केवल वही संगीत चलाएँ जिसे सार्वजनिक रूप से बजाने का अधिकार आपके पास हो।"],
    add: ["＋ இசைக் கோப்புகளைச் சேர்", "＋ Add music files", "＋ సంగీత ఫైళ్లు జోడించు", "＋ ಸಂಗೀತ ಫೈಲ್ ಸೇರಿಸಿ", "＋ സംഗീത ഫയലുകൾ ചേർക്കുക", "＋ संगीत फ़ाइलें जोड़ें"],
    shuffle: ["கலந்து", "Shuffle", "కలిపి", "ಮಿಶ್ರ", "ഷഫിൾ", "शफ़ल"],
    next: ["⏭ அடுத்தது", "⏭ Next", "⏭ తదుపరి", "⏭ ಮುಂದಿನದು", "⏭ അടുത്തത്", "⏭ अगला"],
    clear: ["அனைத்தையும் நீக்கு", "Remove all", "అన్నీ తొలగించు", "ಎಲ್ಲಾ ತೆಗೆದುಹಾಕಿ", "എല്ലാം നീക്കുക", "सब हटाएँ"],
    empty: ["இன்னும் இசை சேர்க்கவில்லை.", "No music added yet.", "ఇంకా సంగీతం జోడించలేదు.", "ಇನ್ನೂ ಸಂಗೀತ ಸೇರಿಸಿಲ್ಲ.", "ഇതുവരെ സംഗീതം ചേർത്തിട്ടില്ല.", "अभी कोई संगीत नहीं जोड़ा।"],
    lib: ["இலவச இசைத் தொகுப்பு (உண்மையான பதிவுகள்)", "Free music library (real recordings)", "ఉచిత సంగీత సంకలనం (నిజమైన రికార్డింగ్‌లు)", "ಉಚಿತ ಸಂಗೀತ ಸಂಗ್ರಹ (ನಿಜವಾದ ಧ್ವನಿಮುದ್ರಣಗಳು)", "സൗജന്യ സംഗീത ശേഖരം (യഥാർത്ഥ റെക്കോർഡിംഗുകൾ)", "मुफ़्त संगीत संग्रह (असली रिकॉर्डिंग)"],
    lib_help: ["வீணை, வயலின், புல்லாங்குழல், சிதார், நாதஸ்வரம் இசைக் கலைஞர்களின் உண்மையான பதிவுகள். அனைத்தும் இலவச உரிமம் (பொது உடைமை / CC0 / CC BY): கடையிலும் அலுவலகத்திலும் இசைக்கலாம். இணையம் தேவை; இடைவிடாமல் ஒலிக்கும்.",
      "Real recordings by musicians: veena, violin, flute, sitar, nadaswaram. All have free licences (public domain / CC0 / CC BY), so you may play them in a shop or office. Needs internet; plays non-stop.",
      "వీణ, వయొలిన్, వేణువు, సితార్, నాదస్వరం కళాకారుల నిజమైన రికార్డింగ్‌లు. అన్నీ ఉచిత లైసెన్స్ (పబ్లిక్ డొమైన్ / CC0 / CC BY): షాప్‌లో, ఆఫీసులో వినిపించవచ్చు. ఇంటర్నెట్ అవసరం; ఆగకుండా వినిపిస్తుంది.",
      "ವೀಣೆ, ಪಿಟೀಲು, ಕೊಳಲು, ಸಿತಾರ್, ನಾದಸ್ವರ ಕಲಾವಿದರ ನಿಜವಾದ ಧ್ವನಿಮುದ್ರಣಗಳು. ಎಲ್ಲವೂ ಉಚಿತ ಪರವಾನಗಿ (ಸಾರ್ವಜನಿಕ ಸ್ವತ್ತು / CC0 / CC BY): ಅಂಗಡಿ, ಕಚೇರಿಯಲ್ಲಿ ನುಡಿಸಬಹುದು. ಇಂಟರ್ನೆಟ್ ಬೇಕು; ನಿಲ್ಲದೆ ಕೇಳಿಸುತ್ತದೆ.",
      "വീണ, വയലിൻ, പുല്ലാങ്കുഴൽ, സിതാർ, നാദസ്വരം കലാകാരന്മാരുടെ യഥാർത്ഥ റെക്കോർഡിംഗുകൾ. എല്ലാം സൗജന്യ ലൈസൻസ് (പൊതുസ്വത്ത് / CC0 / CC BY): കടയിലും ഓഫീസിലും പ്ലേ ചെയ്യാം. ഇന്റർനെറ്റ് വേണം; നിർത്താതെ പ്ലേ ചെയ്യും.",
      "वीणा, वायलिन, बाँसुरी, सितार, नादस्वरम कलाकारों की असली रिकॉर्डिंग। सभी मुफ़्त लाइसेंस (पब्लिक डोमेन / CC0 / CC BY) वाली हैं, इसलिए दुकान या ऑफ़िस में बजा सकते हैं। इंटरनेट चाहिए; बिना रुके बजेगा।"],
    playall: ["▶ அனைத்தையும் இசை", "▶ Play all", "▶ అన్నీ వినిపించు", "▶ ಎಲ್ಲಾ ನುಡಿಸಿ", "▶ എല്ലാം പ്ലേ ചെയ്യുക", "▶ सब चलाएँ"],
    credits: ["இசைக் கலைஞர், உரிமம்", "Artists and licences", "కళాకారులు, లైసెన్స్", "ಕಲಾವಿದರು, ಪರವಾನಗಿ", "കലാകാരന്മാർ, ലൈസൻസ്", "कलाकार और लाइसेंस"],
    own: ["உங்கள் சொந்த இசைக் கோப்புகள்", "Your own music files", "మీ సొంత సంగీత ఫైళ్లు", "ನಿಮ್ಮ ಸ್ವಂತ ಸಂಗೀತ ಫೈಲ್‌ಗಳು", "നിങ്ങളുടെ സ്വന്തം സംഗീത ഫയലുകൾ", "आपकी अपनी संगीत फ़ाइलें"],
    yt: ["YouTube பக்தி / தியான இசை", "YouTube devotional and meditation music", "YouTube భక్తి / ధ్యాన సంగీతం", "YouTube ಭಕ್ತಿ / ಧ್ಯಾನ ಸಂಗೀತ", "YouTube ഭക്തി / ധ്യാന സംഗീതം", "YouTube भक्ति / ध्यान संगीत"],
    yt_help: ["இவை இங்கேயே ஒன்றன்பின் ஒன்றாக ஒலிக்கும். YouTube விளம்பரங்கள் வரலாம். கடையில் பொதுவாக இசைக்க YouTube இசைக்கு தனி உரிமம் (PPL / IPRS) தேவைப்படலாம்; மேலே உள்ள இலவசத் தொகுப்புக்கு அது தேவையில்லை.",
      "These play right here, one after another. YouTube may show ads. Playing YouTube music to customers in a shop may need a public-performance licence (PPL / IPRS); the free library above does not.",
      "ఇవి ఇక్కడే ఒకదాని తర్వాత ఒకటి వినిపిస్తాయి. YouTube ప్రకటనలు రావచ్చు. షాప్‌లో కస్టమర్లకు YouTube సంగీతం వినిపించడానికి లైసెన్స్ (PPL / IPRS) అవసరం కావచ్చు; పై ఉచిత సంకలనానికి అవసరం లేదు.",
      "ಇವು ಇಲ್ಲೇ ಒಂದರ ನಂತರ ಒಂದು ಕೇಳಿಸುತ್ತವೆ. YouTube ಜಾಹೀರಾತು ಬರಬಹುದು. ಅಂಗಡಿಯಲ್ಲಿ ಗ್ರಾಹಕರಿಗೆ YouTube ಸಂಗೀತ ನುಡಿಸಲು ಪರವಾನಗಿ (PPL / IPRS) ಬೇಕಾಗಬಹುದು; ಮೇಲಿನ ಉಚಿತ ಸಂಗ್ರಹಕ್ಕೆ ಬೇಡ.",
      "ഇവ ഇവിടെത്തന്നെ ഒന്നിനു പിറകെ ഒന്നായി പ്ലേ ചെയ്യും. YouTube പരസ്യങ്ങൾ വരാം. കടയിൽ ഉപഭോക്താക്കൾക്കായി YouTube സംഗീതം പ്ലേ ചെയ്യാൻ ലൈസൻസ് (PPL / IPRS) വേണ്ടിവന്നേക്കാം; മുകളിലെ സൗജന്യ ശേഖരത്തിന് വേണ്ട.",
      "ये यहीं एक के बाद एक चलेंगे। YouTube विज्ञापन आ सकते हैं। दुकान में ग्राहकों के लिए YouTube संगीत बजाने पर लाइसेंस (PPL / IPRS) लग सकता है; ऊपर के मुफ़्त संग्रह के लिए नहीं।"],
    cin: ["சினிமா பாடல் இசை (YouTube)", "Cinema song music (YouTube)", "సినిమా పాటల సంగీతం (YouTube)", "ಸಿನಿಮಾ ಹಾಡುಗಳ ಸಂಗೀತ (YouTube)", "സിനിമാ ഗാന സംഗീതം (YouTube)", "फ़िल्मी गीतों का संगीत (YouTube)"],
    cin_help: ["சினிமா பாடல்களுக்குக் காப்புரிமை உண்டு. கடையில் வாடிக்கையாளர்களுக்கு இசைக்க PPL / IPRS உரிமம் தேவை.", "Film songs are copyrighted. Playing them to customers in a shop needs a PPL / IPRS licence.",
      "సినిమా పాటలకు కాపీరైట్ ఉంది. షాప్‌లో కస్టమర్లకు వినిపించడానికి PPL / IPRS లైసెన్స్ అవసరం.", "ಸಿನಿಮಾ ಹಾಡುಗಳಿಗೆ ಹಕ್ಕುಸ್ವಾಮ್ಯ ಇದೆ. ಅಂಗಡಿಯಲ್ಲಿ ಗ್ರಾಹಕರಿಗೆ ನುಡಿಸಲು PPL / IPRS ಪರವಾನಗಿ ಬೇಕು.",
      "സിനിമാ ഗാനങ്ങൾക്ക് പകർപ്പവകാശമുണ്ട്. കടയിൽ ഉപഭോക്താക്കൾക്കായി പ്ലേ ചെയ്യാൻ PPL / IPRS ലൈസൻസ് വേണം.", "फ़िल्मी गीत कॉपीराइट वाले हैं। दुकान में ग्राहकों के लिए बजाने पर PPL / IPRS लाइसेंस चाहिए।"],
    vol: ["ஒலி அளவு", "Volume", "శబ్దం", "ಧ್ವನಿ", "ശബ്ദം", "आवाज़"],
    sleep: ["தானாக நிறுத்த", "Stop after", "ఆటో ఆపు", "ಸ್ವಯಂ ನಿಲ್ಲಿಸು", "സ്വയം നിർത്തുക", "इसके बाद बंद"],
    never: ["இல்லை", "Never", "లేదు", "ಇಲ್ಲ", "ഇല്ല", "कभी नहीं"],
    stopall: ["⏹ அனைத்தையும் நிறுத்து", "⏹ Stop all", "⏹ అన్నీ ఆపు", "⏹ ಎಲ್ಲಾ ನಿಲ್ಲಿಸಿ", "⏹ എല്ലാം നിർത്തുക", "⏹ सब बंद करें"],
    in: ["மூச்சை இழு", "Breathe in", "శ్వాస పీల్చండి", "ಉಸಿರು ಎಳೆಯಿರಿ", "ശ്വാസം എടുക്കുക", "साँस लें"],
    out: ["மூச்சை விடு", "Breathe out", "శ్వాస వదలండి", "ಉಸಿರು ಬಿಡಿ", "ശ്വാസം വിടുക", "साँस छोड़ें"],
    hold: ["நிறுத்து", "Hold", "ఆపండి", "ತಡೆಯಿರಿ", "പിടിച്ചുനിർത്തുക", "रोकें"],
    hum: ["ம்ம்ம்… என ரீங்காரத்துடன் விடு", "Breathe out humming mmm…", "మ్మ్మ్… అని ఝంకారంతో వదలండి", "ಮ್ಮ್ಮ್… ಎಂದು ಝೇಂಕಾರದೊಂದಿಗೆ ಬಿಡಿ", "മ്മ്മ്… എന്ന് മൂളി വിടുക", "म्म्म्… गुंजन के साथ छोड़ें"],
    left: ["இடது நாசி", "left nostril", "ఎడమ ముక్కు", "ಎಡ ಮೂಗು", "ഇടത് നാസിക", "बाईं नासिका"],
    right: ["வலது நாசி", "right nostril", "కుడి ముక్కు", "ಬಲ ಮೂಗು", "വലത് നാസിക", "दाईं नासिका"],
  };
  const PAT = {   // [name per language, steps: [kind, seconds, nostril?]]
    sama: [["சம சுவாசம் (4-4)", "Equal breathing (4-4)", "సమ శ్వాస (4-4)", "ಸಮ ಉಸಿರಾಟ (4-4)", "സമ ശ്വസനം (4-4)", "सम श्वास (4-4)"], [["in", 4], ["out", 4]]],
    box: [["சதுர சுவாசம் (4-4-4-4)", "Box breathing (4-4-4-4)", "చతురస్ర శ్వాస (4-4-4-4)", "ಚೌಕ ಉಸಿರಾಟ (4-4-4-4)", "ചതുര ശ്വസനം (4-4-4-4)", "बॉक्स श्वास (4-4-4-4)"], [["in", 4], ["hold", 4], ["out", 4], ["hold", 4]]],
    s478: [["4-7-8 (தூக்கத்துக்கு)", "4-7-8 (for sleep)", "4-7-8 (నిద్రకు)", "4-7-8 (ನಿದ್ರೆಗೆ)", "4-7-8 (ഉറക്കത്തിന്)", "4-7-8 (नींद के लिए)"], [["in", 4], ["hold", 7], ["out", 8]]],
    nadi: [["நாடி சுத்தி", "Nadi Shodhana (alternate nostril)", "నాడీ శోధన", "ನಾಡೀ ಶೋಧನ", "നാഡീ ശോധന", "नाड़ी शोधन"], [["in", 4, "left"], ["hold", 4], ["out", 6, "right"], ["in", 4, "right"], ["hold", 4], ["out", 6, "left"]]],
    bhramari: [["பிரம்மரி (ரீங்காரம்)", "Bhramari (humming bee)", "భ్రామరి", "ಭ್ರಾಮರಿ", "ഭ്രാമരി", "भ्रामरी"], [["in", 4], ["hum", 8]]],
  };
  // Surya Namaskar: Devanagari name (shown in each script), breath, instruction per language.
  const SN = [
    ["प्रणामासन", "out", ["நேராக நின்று, மார்பின் முன் கைகூப்பவும்.", "Stand tall, palms joined at the chest.", "నిటారుగా నిలబడి, ఛాతీ ముందు నమస్కారం.", "ನೇರವಾಗಿ ನಿಂತು, ಎದೆಯ ಮುಂದೆ ಕೈಮುಗಿಯಿರಿ.", "നിവർന്നു നിന്ന്, നെഞ്ചിനു മുന്നിൽ കൈകൂപ്പുക.", "सीधे खड़े होकर, छाती के सामने हाथ जोड़ें।"]],
    ["हस्त उत्तानासन", "in", ["கைகளை மேலே உயர்த்தி, மெதுவாகப் பின்னால் வளையவும்.", "Raise the arms up and bend back gently.", "చేతులు పైకి ఎత్తి, మెల్లగా వెనక్కి వంగండి.", "ಕೈಗಳನ್ನು ಮೇಲೆತ್ತಿ, ನಿಧಾನವಾಗಿ ಹಿಂದೆ ಬಾಗಿ.", "കൈകൾ മുകളിലേക്ക് ഉയർത്തി, പതുക്കെ പിന്നോട്ട് വളയുക.", "हाथ ऊपर उठाकर, धीरे से पीछे झुकें।"]],
    ["हस्तपादासन", "out", ["முன்னே குனிந்து, கைகளைத் தரையில் வைக்கவும்.", "Bend forward, hands to the floor.", "ముందుకు వంగి, చేతులు నేలపై ఉంచండి.", "ಮುಂದೆ ಬಾಗಿ, ಕೈಗಳನ್ನು ನೆಲದ ಮೇಲಿಡಿ.", "മുന്നോട്ട് കുനിഞ്ഞ്, കൈകൾ നിലത്ത് വയ്ക്കുക.", "आगे झुककर, हथेलियाँ ज़मीन पर रखें।"]],
    ["अश्व सञ्चलनासन", "in", ["வலது காலைப் பின்னே நீட்டி, மேலே பார்க்கவும்.", "Take the right leg back and look up.", "కుడి కాలు వెనక్కి చాచి, పైకి చూడండి.", "ಬಲಗಾಲನ್ನು ಹಿಂದೆ ಚಾಚಿ, ಮೇಲೆ ನೋಡಿ.", "വലതുകാൽ പിന്നോട്ട് നീട്ടി, മുകളിലേക്ക് നോക്കുക.", "दायाँ पैर पीछे ले जाएँ, ऊपर देखें।"]],
    ["दण्डासन", "hold", ["இரு கால்களையும் பின்னே, உடல் கோல் போல நேராக.", "Both legs back, body straight like a stick.", "రెండు కాళ్లూ వెనక్కి, శరీరం కర్రలా నిటారుగా.", "ಎರಡೂ ಕಾಲುಗಳು ಹಿಂದೆ, ದೇಹ ಕೋಲಿನಂತೆ ನೇರ.", "ഇരുകാലുകളും പിന്നോട്ട്, ശരീരം വടി പോലെ നേരെ.", "दोनों पैर पीछे, शरीर डंडे की तरह सीधा।"]],
    ["अष्टाङ्ग नमस्कार", "out", ["முழங்கால், மார்பு, முகவாய் தரையில் படட்டும்.", "Knees, chest and chin touch the floor.", "మోకాళ్లు, ఛాతీ, గడ్డం నేలకు తాకాలి.", "ಮಂಡಿ, ಎದೆ, ಗಲ್ಲ ನೆಲಕ್ಕೆ ತಾಗಲಿ.", "കാൽമുട്ട്, നെഞ്ച്, താടി നിലത്ത് തൊടട്ടെ.", "घुटने, छाती और ठोड़ी ज़मीन से छुएँ।"]],
    ["भुजङ्गासन", "in", ["முன்னே நகர்ந்து, நாகம் போல மார்பை உயர்த்தவும்.", "Slide forward and lift the chest like a cobra.", "ముందుకు జారి, పాములా ఛాతీ ఎత్తండి.", "ಮುಂದೆ ಸರಿದು, ಹಾವಿನಂತೆ ಎದೆ ಎತ್ತಿ.", "മുന്നോട്ട് നീങ്ങി, പാമ്പിനെപ്പോലെ നെഞ്ച് ഉയർത്തുക.", "आगे सरककर, साँप की तरह छाती उठाएँ।"]],
    ["पर्वतासन", "out", ["இடுப்பை மேலே உயர்த்தி, மலை வடிவம்.", "Lift the hips up, like a mountain.", "పిరుదులు పైకి, పర్వతాకారం.", "ಸೊಂಟ ಮೇಲೆತ್ತಿ, ಪರ್ವತಾಕಾರ.", "അരക്കെട്ട് ഉയർത്തി, പർവ്വതാകൃതി.", "कूल्हे ऊपर, पर्वत जैसा आकार।"]],
    ["अश्व सञ्चलनासन", "in", ["வலது காலை கைகளுக்கு இடையே கொண்டு வந்து, மேலே பார்க்கவும்.", "Bring the right foot between the hands and look up.", "కుడి పాదం చేతుల మధ్యకు, పైకి చూడండి.", "ಬಲಪಾದವನ್ನು ಕೈಗಳ ನಡುವೆ ತನ್ನಿ, ಮೇಲೆ ನೋಡಿ.", "വലതുകാൽ കൈകൾക്കിടയിൽ കൊണ്ടുവന്ന്, മുകളിലേക്ക് നോക്കുക.", "दायाँ पैर हाथों के बीच लाएँ, ऊपर देखें।"]],
    ["हस्तपादासन", "out", ["இடது காலையும் முன்னே கொண்டு வந்து, குனியவும்.", "Bring the left foot forward and bend down.", "ఎడమ పాదం కూడా ముందుకు, కిందికి వంగండి.", "ಎಡಪಾದವನ್ನೂ ಮುಂದೆ ತಂದು, ಕೆಳಗೆ ಬಾಗಿ.", "ഇടതുകാലും മുന്നോട്ട് കൊണ്ടുവന്ന്, കുനിയുക.", "बायाँ पैर भी आगे लाकर, नीचे झुकें।"]],
    ["हस्त उत्तानासन", "in", ["எழுந்து, கைகளை உயர்த்தி, மெதுவாகப் பின்னால் வளையவும்.", "Rise, arms up, bend back gently.", "లేచి, చేతులు పైకి, మెల్లగా వెనక్కి వంగండి.", "ಮೇಲೆದ್ದು, ಕೈ ಮೇಲೆತ್ತಿ, ನಿಧಾನವಾಗಿ ಹಿಂದೆ ಬಾಗಿ.", "എഴുന്നേറ്റ്, കൈകൾ ഉയർത്തി, പതുക്കെ പിന്നോട്ട് വളയുക.", "उठकर, हाथ ऊपर, धीरे से पीछे झुकें।"]],
    ["प्रणामासन", "out", ["கைகூப்பி நேராக நிற்கவும்.", "Return to standing, palms joined.", "నమస్కార ముద్రలో నిటారుగా నిలబడండి.", "ಕೈಮುಗಿದು ನೇರವಾಗಿ ನಿಲ್ಲಿ.", "കൈകൂപ്പി നിവർന്നു നിൽക്കുക.", "हाथ जोड़कर सीधे खड़े हों।"]],
  ];
  const MUS = {
    tanpura: ["🎻 தம்புரா ஸ்ருதி", "🎻 Tanpura drone", "🎻 తంబురా శ్రుతి", "🎻 ತಂಬೂರಿ ಶ್ರುತಿ", "🎻 തംബുരു ശ്രുതി", "🎻 तानपुरा"],
    om: ["🕉 ஓம் நாதம்", "🕉 Om hum", "🕉 ఓం నాదం", "🕉 ಓಂ ನಾದ", "🕉 ഓം നാദം", "🕉 ॐ नाद"],
    flute: ["🪈 புல்லாங்குழல்", "🪈 Flute", "🪈 వేణువు", "🪈 ಕೊಳಲು", "🪈 പുല്ലാങ്കുഴൽ", "🪈 बाँसुरी"],
    veena: ["🪕 வீணை", "🪕 Veena", "🪕 వీణ", "🪕 ವೀಣೆ", "🪕 വീണ", "🪕 वीणा"],
    violin: ["🎻 வயலின்", "🎻 Violin", "🎻 వయొలిన్", "🎻 ಪಿಟೀಲು", "🎻 വയലിൻ", "🎻 वायलिन"],
    nadaswaram: ["🎺 நாதஸ்வரம்", "🎺 Nadaswaram", "🎺 నాదస్వరం", "🎺 ನಾದಸ್ವರ", "🎺 നാദസ്വരം", "🎺 नादस्वरम्"],
    santoor: ["🎼 சந்தூர்", "🎼 Santoor", "🎼 సంతూర్", "🎼 ಸಂತೂರ್", "🎼 സന്തൂർ", "🎼 संतूर"],
    jalatarangam: ["💧 ஜலதரங்கம்", "💧 Jalatarangam", "💧 జలతరంగం", "💧 ಜಲತರಂಗ", "💧 ജലതരംഗം", "💧 जलतरंग"],
    mridangam: ["🥁 மிருதங்கம் (ஆதி தாளம்)", "🥁 Mridangam (Adi talam)", "🥁 మృదంగం (ఆది తాళం)", "🥁 ಮೃದಂಗ (ಆದಿ ತಾಳ)", "🥁 മൃദംഗം (ആദി താളം)", "🥁 मृदंगम् (आदि ताल)"],
    bells: ["🔔 கோயில் மணி", "🔔 Temple bells", "🔔 గుడి గంటలు", "🔔 ದೇವಾಲಯದ ಗಂಟೆ", "🔔 ക്ഷേത്ര മണി", "🔔 मंदिर की घंटियाँ"],
    rain: ["🌧 மழை", "🌧 Rain", "🌧 వర్షం", "🌧 ಮಳೆ", "🌧 മഴ", "🌧 बारिश"],
    waves: ["🌊 கடல் அலை", "🌊 Ocean waves", "🌊 సముద్ర అలలు", "🌊 ಸಮುದ್ರದ ಅಲೆ", "🌊 കടൽ തിരമാല", "🌊 समुद्र की लहरें"],
  };
  const li = () => Math.max(0, L6.indexOf(lang));
  const INS = { sitar: ["🪕 சிதார்", "🪕 Sitar", "🪕 సితార్", "🪕 ಸಿತಾರ್", "🪕 സിതാർ", "🪕 सितार"], mohanveena: ["🎸 மோகன் வீணை", "🎸 Mohan veena", "🎸 మోహన్ వీణ", "🎸 ಮೋಹನ ವೀಣೆ", "🎸 മോഹൻ വീണ", "🎸 मोहन वीणा"],
    shehnai: ["🎺 ஷெஹனாய்", "🎺 Shehnai", "🎺 షెహనాయ్", "🎺 ಶಹನಾಯ್", "🎺 ഷെഹ്നായ്", "🎺 शहनाई"], sarod: ["🪕 சரோட்", "🪕 Sarod", "🪕 సరోద్", "🪕 ಸರೋದ್", "🪕 സരോദ്", "🪕 सरोद"] };
  const insName = (k) => (INS[k] || MUS[k])[li()];
  const s = (k) => S[k][li()];
  for (const l of Object.keys(T)) T[l].tab_yoga = S.tab[Math.max(0, L6.indexOf(l))];
  const root = $("#yoga");
  const conv = (d) => (globalThis.__conv ? globalThis.__conv(d) : d);

  // ---------- Web Audio ----------
  let ctx = null, master = null, verb = null;
  function audio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = +(localStorage.getItem("yoga_vol") || 0.6); master.connect(ctx.destination);
      // simple reverb: a decaying noise impulse
      verb = ctx.createConvolver();
      const len = ctx.sampleRate * 3, buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
      verb.buffer = buf; const vg = ctx.createGain(); vg.gain.value = 0.35; verb.connect(vg); vg.connect(master);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  const out = (node, wet = 0.5) => { const d = ctx.createGain(); d.gain.value = 1 - wet * 0.5; node.connect(d); d.connect(master); if (wet) { const w = ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(verb); } };
  function noiseBuf(kind) {
    const len = ctx.sampleRate * 4, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    return b;
  }
  function bell(t, f = 520, vol = 0.18, dest) {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 6);
    for (const [r, a] of [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.93, 0.12]]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = f * r; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 6.2);
    }
    if (dest) g.connect(dest); else out(g, 0.6);
  }
  function pluck(t, f, dest, dur = 4) {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2400; lp.connect(g); g.connect(dest);
    for (let h = 1; h <= 10; h++) { const o = ctx.createOscillator(); o.frequency.value = f * h * (1 + (Math.random() - 0.5) * 0.0015); const og = ctx.createGain(); og.gain.value = 0.6 / h; o.connect(og); og.connect(lp); o.start(t); o.stop(t + dur + 0.1); }
  }
  const SA = 138.59;   // C#3
  // Carnatic ragas, just-intonation ratios (Devanagari names shown in each script).
  const SW = { S: 1, R1: 16 / 15, R2: 9 / 8, G2: 6 / 5, G3: 5 / 4, M1: 4 / 3, M2: 45 / 32, P: 3 / 2, D1: 8 / 5, D2: 5 / 3, N2: 16 / 9, N3: 15 / 8 };
  const RAGAS = {
    mohanam: ["मोहनं", "S R2 G3 P D2"], hamsadhwani: ["हंसध्वनि", "S R2 G3 P N3"], kalyani: ["कल्याणि", "S R2 G3 M2 P D2 N3"],
    shankarabharanam: ["शङ्कराभरणं", "S R2 G3 M1 P D2 N3"], kharaharapriya: ["खरहरप्रिया", "S R2 G2 M1 P D2 N2"],
    hindolam: ["हिन्दोलं", "S G2 M1 D1 N2"], madhyamavati: ["मध्यमावति", "S R2 M1 P N2"], abhogi: ["आभोगि", "S R2 G2 M1 D2"],
    revati: ["रेवति", "S R1 M1 P N2"], mayamalavagowla: ["मायामालवगौळ", "S R1 G3 M1 P D1 N3"],
  };
  let raga = localStorage.getItem("yoga_raga") || "mohanam";
  const scale = () => { const r = RAGAS[raga][1].split(" ").map((k) => SW[k]); return [...r.map((x) => x / 2), ...r, ...r.map((x) => x * 2), 4]; };
  // phrase walker over the raga: steps mostly by neighbour, rests on Sa / Pa at phrase ends
  function walker() {
    let i = 0, n = 0;
    return () => {
      const sc = scale(), mid = sc.length / 2 | 0;
      if (!n) { n = 4 + Math.floor(Math.random() * 6); i = Math.max(2, Math.min(sc.length - 3, mid + Math.floor(Math.random() * 5) - 2)); }
      i = Math.max(0, Math.min(sc.length - 1, i + [-2, -1, -1, -1, 1, 1, 1, 2, 0][Math.floor(Math.random() * 9)]));
      n -= 1;
      let end = false;
      if (!n) { const sa = [sc.indexOf(1), sc.indexOf(1.5), sc.indexOf(2)].filter((x) => x >= 0); i = sa.reduce((a, b) => (Math.abs(b - i) < Math.abs(a - i) ? b : a)); end = true; }
      return { r: sc[i], end };
    };
  }
  // Karplus-Strong plucked string (cached per pitch)
  const ksCache = new Map();
  function ks(f, dur, bright, decay) {
    const key = `${f.toFixed(2)}|${dur}|${bright}`;
    if (ksCache.has(key)) return ksCache.get(key);
    const sr = ctx.sampleRate, n = Math.floor(sr * dur), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    const p = Math.max(2, Math.round(sr / f)), ring = new Float32Array(p);
    let lp = 0; for (let k = 0; k < p; k++) { lp += bright * ((Math.random() * 2 - 1) - lp); ring[k] = lp; }
    let idx = 0;
    for (let k = 0; k < n; k++) { const nx = (idx + 1) % p, y = decay * 0.5 * (ring[idx] + ring[nx]); d[k] = ring[idx]; ring[idx] = y; idx = nx; }
    let m = 0; for (let k = 0; k < n; k++) m = Math.max(m, Math.abs(d[k])); if (m) for (let k = 0; k < n; k++) d[k] /= m;
    if (ksCache.size > 200) ksCache.clear();
    ksCache.set(key, b); return b;
  }
  function strike(t, f, dest, { dur = 4, bright = 0.5, decay = 0.998, vol = 0.25, glideFrom = 0, shake = 0 } = {}) {
    const src = ctx.createBufferSource(); src.buffer = ks(f, dur, bright, decay);
    if (glideFrom) { src.detune.setValueAtTime(glideFrom, t); src.detune.linearRampToValueAtTime(0, t + 0.18); }
    if (shake) for (let k = 0; k < 3; k++) { src.detune.setValueAtTime(0, t + 0.35 + k * 0.24); src.detune.linearRampToValueAtTime(shake, t + 0.47 + k * 0.24); }
    const g = ctx.createGain(); g.gain.value = vol; src.connect(g); g.connect(dest); src.start(t);
  }
  // a melodic loop: each instrument gives play(t, freq, step) -> seconds until next note
  function melodic(play, wet = 0.5, octave = 2) {
    const bus = ctx.createGain(); out(bus, wet);
    const walk = walker(); let next = ctx.currentTime + 0.3;
    const tick = setInterval(() => { while (next < ctx.currentTime + 1) { const st = walk(); next += play(next, SA * octave * st.r, st, bus); } }, 200);
    return { bus, stop: () => { clearInterval(tick); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => bus.disconnect(), 3000); } };
  }
  // sustained voice that glides between notes (violin, nadaswaram)
  function sustained(type, filt, octave, vibDepth, wet) {
    const bus = ctx.createGain(); out(bus, wet);
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = SA * octave;
    const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.5; vg.gain.value = 0; vib.connect(vg); vg.connect(o.frequency);
    let last = o; for (const [ty, fr, q, gain] of filt) { const bq = ctx.createBiquadFilter(); bq.type = ty; bq.frequency.value = fr; bq.Q.value = q; if (gain) bq.gain.value = gain; last.connect(bq); last = bq; }
    const env = ctx.createGain(); env.gain.value = 0; last.connect(env); env.connect(bus); o.start(); vib.start();
    const walk = walker(); let next = ctx.currentTime + 0.3;
    const tick = setInterval(() => {
      while (next < ctx.currentTime + 1) {
        const st = walk(), f = SA * octave * st.r, d = st.end ? 2.6 : [0.5, 0.7, 0.9, 1.2][Math.floor(Math.random() * 4)];
        o.frequency.setTargetAtTime(f, next, Math.random() < 0.4 ? 0.09 : 0.025);   // meend: slow slide sometimes
        env.gain.setTargetAtTime(0.06, next, 0.04); env.gain.setTargetAtTime(0.1, next + 0.08, 0.15);
        vg.gain.setValueAtTime(0, next); vg.gain.linearRampToValueAtTime(f * vibDepth, next + Math.min(0.6, d));
        if (st.end) { env.gain.setTargetAtTime(0, next + d - 0.6, 0.25); next += d + 0.8; } else next += d;
      }
    }, 200);
    return () => { clearInterval(tick); env.gain.setTargetAtTime(0, ctx.currentTime, 0.3); setTimeout(() => { o.stop(); vib.stop(); bus.disconnect(); }, 2000); };
  }
  const playing = {};
  const SOUNDS = {
    tanpura() {
      const bus = ctx.createGain(); out(bus, 0.4);
      const seq = [SA * 0.75, SA * 2, SA * 2, SA];   // Pa (lower), Sa, Sa, Sa (lower)
      let i = 0, next = ctx.currentTime + 0.05;
      const tick = setInterval(() => { while (next < ctx.currentTime + 0.5) { pluck(next, seq[i++ % 4], bus, 4.5); next += 1.15; } }, 200);
      return () => { clearInterval(tick); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.3); setTimeout(() => bus.disconnect(), 1500); };
    },
    om() {
      const bus = ctx.createGain(); bus.gain.value = 0; bus.gain.setTargetAtTime(0.5, ctx.currentTime, 1.5);
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 700; lp.connect(bus); out(bus, 0.5);
      const oscs = [[SA * 0.5, 0.5], [SA, 0.35], [SA * 1.5, 0.12], [SA * 2, 0.1], [SA * 3, 0.04]].map(([f, a]) => {
        const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; const g = ctx.createGain(); g.gain.value = a; o.connect(g); g.connect(lp); o.start(); return o; });
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.12; lg.gain.value = 0.18; lfo.connect(lg); lg.connect(bus.gain); lfo.start();
      return () => { bus.gain.setTargetAtTime(0, ctx.currentTime, 0.5); setTimeout(() => { oscs.forEach((o) => o.stop()); lfo.stop(); bus.disconnect(); }, 2500); };
    },
    flute() {
      const bus = ctx.createGain(); out(bus, 0.7);
      const walk = walker(); let next = ctx.currentTime + 0.3;
      const note = (t, f, d) => {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
        o.type = "sine"; o2.type = "triangle"; o.frequency.value = f; o2.frequency.value = f * 2; vib.frequency.value = 5; vg.gain.value = f * 0.006;
        vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
        const g2 = ctx.createGain(); g2.gain.value = 0.08; o2.connect(g2); g2.connect(g); o.connect(g);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.11, t + 0.25); g.gain.setValueAtTime(0.1, t + d - 0.3); g.gain.linearRampToValueAtTime(0, t + d + 0.6);
        g.connect(bus); [o, o2, vib].forEach((x) => { x.start(t); x.stop(t + d + 0.8); });
      };
      const tick = setInterval(() => {
        while (next < ctx.currentTime + 1) {
          const st = walk(), d = st.end ? 2.6 : [0.6, 0.9, 1.2, 1.6][Math.floor(Math.random() * 4)];
          note(next, SA * 2 * st.r, d); next += d + (st.end ? 1.4 : 0.08);
        }
      }, 250);
      return () => { clearInterval(tick); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => bus.disconnect(), 2500); };
    },
    veena() {
      const m = melodic((t, f, st, bus) => {
        const d = st.end ? 3 : [0.45, 0.6, 0.9, 1.2][Math.floor(Math.random() * 4)];
        strike(t, f, bus, { dur: 4, bright: 0.35, decay: 0.9985, vol: 0.32, glideFrom: Math.random() < 0.3 ? -150 : 0, shake: st.end || Math.random() < 0.2 ? 60 : 0 });
        if (st.end) { strike(t, SA, bus, { dur: 3, bright: 0.3, vol: 0.12 }); strike(t + 0.6, SA * 2, bus, { dur: 2, bright: 0.6, vol: 0.06 }); }   // thalam strings
        return d;
      }, 0.45, 1);
      return m.stop;
    },
    violin() { return sustained("sawtooth", [["lowpass", 2600, 0.7], ["peaking", 900, 1.2, 4], ["highpass", 180, 0.7]], 2, 0.008, 0.55); },
    nadaswaram() { return sustained("square", [["bandpass", 1300, 0.8], ["peaking", 2600, 2, 5], ["lowpass", 4200, 0.7]], 2, 0.012, 0.6); },
    santoor() {
      const m = melodic((t, f, st, bus) => {
        const d = st.end ? 2.4 : [0.25, 0.35, 0.5][Math.floor(Math.random() * 3)];
        strike(t, f, bus, { dur: 3, bright: 0.85, decay: 0.997, vol: 0.18 });
        if (st.end) for (let k = 1; k < 6; k++) strike(t + k * 0.11, f, bus, { dur: 2, bright: 0.85, vol: 0.12 - k * 0.015 });   // tremolo
        return d;
      }, 0.55, 2);
      return m.stop;
    },
    jalatarangam() {
      const m = melodic((t, f, st, bus) => {
        const d = st.end ? 2 : [0.3, 0.45, 0.6][Math.floor(Math.random() * 3)];
        const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2); g.connect(bus);
        for (const [r, a] of [[1, 1], [2.02, 0.15], [3.9, 0.05]]) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(f * r * 1.006, t); o.frequency.exponentialRampToValueAtTime(f * r, t + 0.3); const og = ctx.createGain(); og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 2.3); }
        return d;
      }, 0.6, 4);
      return m.stop;
    },
    mridangam() {
      const bus = ctx.createGain(); bus.gain.value = 0.8; out(bus, 0.25);
      const thom = (t, v) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(65, t + 0.25); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.65); };
      const nam = (t, v) => { const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); g.connect(bus); for (const [r, a] of [[1, 1], [2, 0.5], [3, 0.3], [4, 0.15]]) { const o = ctx.createOscillator(), og = ctx.createGain(); o.frequency.value = SA * 2 * r; og.gain.value = a; o.connect(og); og.connect(g); o.start(t); o.stop(t + 0.95); } };
      const nz = noiseBuf("white");
      const tha = (t, v) => { const src = ctx.createBufferSource(); src.buffer = nz; const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2200; bp.Q.value = 1.5; const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07); src.connect(bp); bp.connect(g); g.connect(bus); src.start(t, Math.random() * 3, 0.1); };
      // Adi talam: 8 beats x 2 sub-beats; soft, slow (60 bpm)
      const PATS = ["T.n.tnT.n.t.T.n.", "T.tnn.T.tnn.Tnnt", "T.n.T.n.tntnT..."];
      const beat = 0.5; let next = ctx.currentTime + 0.2, k = 0, cyc = 0;
      const tick = setInterval(() => {
        while (next < ctx.currentTime + 0.6) {
          const ch = PATS[cyc % PATS.length][k];
          if (ch === "T") thom(next, 0.35); else if (ch === "n") nam(next, 0.1); else if (ch === "t") tha(next, 0.18);
          if (k === 0) nam(next, 0.06);
          next += beat; k += 1; if (k >= 16) { k = 0; cyc += 1; }
        }
      }, 150);
      return () => { clearInterval(tick); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.3); setTimeout(() => bus.disconnect(), 1500); };
    },
    bells() {
      const bus = ctx.createGain(); out(bus, 0.6);
      let next = ctx.currentTime + 0.2;
      const tick = setInterval(() => { while (next < ctx.currentTime + 1) { bell(next, [520, 660, 780][Math.floor(Math.random() * 3)], 0.12, bus); next += 5 + Math.random() * 7; } }, 400);
      return () => { clearInterval(tick); bus.gain.setTargetAtTime(0, ctx.currentTime, 0.5); setTimeout(() => bus.disconnect(), 3000); };
    },
    rain() {
      const src = ctx.createBufferSource(); src.buffer = noiseBuf("white"); src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 500;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3500;
      const g = ctx.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(0.22, ctx.currentTime, 1);
      src.connect(hp); hp.connect(lp); lp.connect(g); out(g, 0.2); src.start();
      return () => { g.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => src.stop(), 2000); };
    },
    waves() {
      const src = ctx.createBufferSource(); src.buffer = noiseBuf("brown"); src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
      const g = ctx.createGain(); g.gain.value = 0.25;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.09; lg.gain.value = 0.22; lfo.connect(lg); lg.connect(g.gain); lfo.start();
      src.connect(lp); lp.connect(g); out(g, 0.3); src.start();
      return () => { g.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => { src.stop(); lfo.stop(); }, 2000); };
    },
  };
  let sleepT = null;
  function toggle(k) {
    audio();
    if (playing[k]) { playing[k](); delete playing[k]; } else playing[k] = SOUNDS[k]();
    drawMusic();
  }
  function stopAll() { for (const k of Object.keys(playing)) { playing[k](); delete playing[k]; } clearTimeout(sleepT); drawMusic(); bgAudio.pause(); ytPause(); }

  // ---------- timers ----------
  let job = null;   // { kind, timer }
  const stopJob = () => { if (job) clearInterval(job.timer); job = null; };
  const vib = (p) => navigator.vibrate?.(p);

  function runSurya() {
    stopJob();
    const secs = +$("#yg-secs").value, rounds = +$("#yg-rounds").value;
    let step = 0, round = 1, left = secs, paused = false;
    const box = $("#yg-sn-box");
    const draw = () => {
      const p = SN[step];
      box.innerHTML = `<div class="yg-step">${round}/${rounds} ${s("round")} · ${step + 1}/12</div>
        <div class="yg-pose">${esc(conv(p[0]))}</div><div class="yg-breath yg-${p[1]}">${esc(s(p[1]))}</div>
        <p>${esc(p[2][li()])}</p><div class="yg-count">${left}</div>
        <div class="row"><button class="ghost" id="yg-sn-pause">${paused ? s("start") : s("pause")}</button><button class="ghost" id="yg-sn-stop">${s("stop")}</button></div>`;
      $("#yg-sn-pause").onclick = () => { paused = !paused; draw(); };
      $("#yg-sn-stop").onclick = () => { stopJob(); box.innerHTML = ""; };
    };
    job = { kind: "sn", timer: setInterval(() => {
      if (paused) return;
      left -= 1;
      if (left <= 0) {
        left = secs; step += 1; vib(40);
        if (step >= 12) { step = 0; round += 1; vib([80, 60, 80]); }
        if (round > rounds) { stopJob(); box.innerHTML = `<div class="yg-pose">🙏</div>`; return; }
      }
      draw();
    }, 1000) };
    draw();
  }

  function runBreath() {
    stopJob();
    const pat = PAT[$("#yg-pat").value][1], mins = +$("#yg-bmin").value;
    let i = 0, left = pat[0][1], total = mins * 60;
    const box = $("#yg-br-box");
    const draw = () => {
      const [k, d, side] = pat[i];
      const scale = k === "in" ? 1 - left / d * 0.5 : k === "out" || k === "hum" ? 0.5 + left / d * 0.5 : null;
      box.innerHTML = `<div class="yg-circle-wrap"><div class="yg-circle yg-${k}" style="transform:scale(${scale ?? (i > 0 && pat[i - 1][0] === "in" ? 1 : 0.5)})"></div>
        <div class="yg-circle-text"><b>${esc(s(k))}</b>${side ? `<br><small>${esc(s(side))}</small>` : ""}<br><span class="yg-count">${left}</span></div></div>
        <div class="muted small">${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}</div><button class="ghost" id="yg-br-stop">${s("stop")}</button>`;
      $("#yg-br-stop").onclick = () => { stopJob(); box.innerHTML = ""; };
    };
    job = { kind: "br", timer: setInterval(() => {
      left -= 1; total -= 1;
      if (total <= 0) { stopJob(); vib([80, 60, 80]); box.innerHTML = `<div class="yg-pose">🙏</div>`; return; }
      if (left <= 0) { i = (i + 1) % pat.length; left = pat[i][1]; vib(25); }
      draw();
    }, 1000) };
    draw();
  }

  function runMed() {
    stopJob();
    const mins = +$("#yg-mmin").value, useBell = $("#yg-bell").checked;
    let total = mins * 60;
    if (useBell) { audio(); bell(ctx.currentTime + 0.05, 440, 0.2); }
    const box = $("#yg-med-box");
    const draw = () => {
      box.innerHTML = `<div class="yg-big">${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}</div><button class="ghost" id="yg-med-stop">${s("stop")}</button>`;
      $("#yg-med-stop").onclick = () => { stopJob(); box.innerHTML = ""; };
    };
    job = { kind: "med", timer: setInterval(() => {
      total -= 1;
      if (total <= 0) {
        stopJob(); vib([200, 100, 200]);
        if (useBell) { audio(); const t = ctx.currentTime + 0.05; bell(t, 440, 0.2); bell(t + 3, 440, 0.16); bell(t + 6, 440, 0.12); }
        box.innerHTML = `<div class="yg-pose">${s("done")}</div>`; return;
      }
      draw();
    }, 1000) };
    draw();
  }

  function drawMusic() {
    const box = $("#yg-mus-list"); if (!box) return;
    const btn = (k) => `<button class="tag ${playing[k] ? "on" : ""}" data-mus="${k}">${playing[k] ? "⏸ " : "▶ "}${esc(MUS[k][li()])}</button>`;
    box.innerHTML = `<h4>${s("inst")}</h4><div class="tagrow">${["veena", "flute", "violin", "nadaswaram", "santoor", "jalatarangam", "mridangam"].map(btn).join("")}</div>
      <h4>${s("nature")}</h4><div class="tagrow">${["tanpura", "om", "bells", "rain", "waves"].map(btn).join("")}</div>`;
  }

  // Free recordings on Wikimedia Commons: public domain, CC0, CC BY or CC BY-SA only (all allow playing in a shop or office; no NC/ND).
  // [title, instrument, artist, licence, Commons file path]. Streamed from upload.wikimedia.org (MP3 copy for iPhone, original as fallback).
  const LIB = [
    ["Haratanaya Sree", "veena", "Veena Kinhal", "CC0", "1/18/Veena_Kinhal_-_01_-_Haratanaya_Sree.ogg"],
    ["Kiravani · Alapana, Tanam", "veena", "L Ramakrishnan", "CC0", "d/d5/Kiravani-L_Ramakrishnan.ogg"],
    ["Sri Nilotpala Nayike · Reethigowla", "veena", "L Ramakrishnan", "CC0", "3/39/Shri_Nilotpala_Nayike%2C_rendered_on_the_Veena_by_L_Ramakishnan.ogg"],
    ["Pranatarthi Haram", "veena", "Veena Raja Rao and Veena Gopala Rao", "CC0", "a/a0/Pranatarthi_Haram_by_Veena_Raja_Rao_and_Veena_Gopala_Rao.ogg"],
    ["Viriboni varnam · Bhairavi", "veena", "Smt. Pushpa Srivatsan", "CC0", "f/f2/Viriboni%2C_rendered_on_the_Veena.ogg"],
    ["Kharaharapriya · Alapana", "violin", "Lavanya Kothandaraman", "CC BY 3.0", "b/bf/Kharaharapriya.wav"],
    ["Bansuri flute", "flute", "MayankSingh33", "CC BY-SA 4.0", "1/1d/Indian_Folk_Classical_Flute_Music_%281%29.wav"],
    ["Mayamalavagowla", "flute", "Bansuri.arvind", "CC BY-SA 3.0", "0/0f/Carnatic_flute.ogg"],
    ["Bass bansuri", "flute", "Prithoo", "Public domain", "8/8e/Bansuri_sample_E_bass.ogg"],
    ["Yaman", "sitar", "Tito Dutta", "CC BY-SA 3.0", "1/14/Sitar_sample_yaman.ogg"],
    ["Sitar & tabla · Freedom Jam 2015", "sitar", "Ashok Ayengar (sitar)", "CC BY-SA 4.0", "0/09/Sitar_and_Tabla_rendition_-_Freedom_Jam%2C_August_2015.oga"],
    ["Vande Mataram", "mohanveena", "Pt. Vishwa Mohan Bhatt (rec. Suyash Dwivedi)", "CC BY-SA 4.0", "b/ba/Vande_Mataram_on_Mohan_Veena.ogg"],
    ["Veena and Sitar", "veena", "Antti Luode", "CC BY 3.0", "7/72/Veena_and_Sitar_%28Antti_Luode%29.mp3"],
    ["Veena and Shenai", "shehnai", "Antti Luode", "CC BY 3.0", "9/92/Veena_And_Shenai_%28Antti_Luode%29.mp3"],
    ["Dhaka", "sarod", "Kevin MacLeod", "CC BY 3.0", "2/29/Dhaka_%28ISRC_USUAN1400003%29.mp3"],
    ["Thavil & Nadaswaram · temple", "nadaswaram", "Vis M", "CC BY 4.0", "4/41/Thakil_%26_Nadaswaram_during_temple_Deeparadhana.ogg"],
  ];
  const W = "https://upload.wikimedia.org/wikipedia/commons/";
  const libUrl = (t, orig) => { const f = t[4].split("/").pop(); return orig || /\.mp3$/i.test(f) ? W + t[4] : W + "transcoded/" + t[4] + "/" + f + ".mp3"; };
  const libPage = (t) => "https://commons.wikimedia.org/wiki/File:" + t[4].split("/").pop();
  // Person's own YouTube picks (standard YouTube embed, played in the page; nothing is downloaded). [video id, start second, title]
  const YT = [["ugG3qiHWEak", 0, "Krishna Flute & Sitar · Healing Raga Studio"], ["N-ec5NAOlGw", 0, "Venkateshwara Aishwarya mantra · Mystic Amara"],
    ["0gg1Y-Q7_sk", 728, "Om Saravanabava · Sri Sampoornam Bhakti"], ["mYG6IfAT4rA", 0, "432Hz Krishna Flute · Bhagwat Dhun"], ["_MBsAY6NF7E", 0, "OM Mantra · Aanmiga Arul"],
    ["gaGzFc6Jsck", 0, "Relaxing Veena & Tabla · Shanthi Frequencies"],
    ["viTatXo9PFM", 0, "Mridangam & Veena · Sacred Tamil Soul"]];
  const YTC = [["R7QRDXMEy1k", 0, "Tamil Instrumental Collection 2026 · Allegro Keyz"], ["Gao8Kp-SdsE", 0, "Tamil Instrumental, Soothing Melodies · Allegro Keyz"],
    ["iWhG7U6L3M8", 0, "Tamil Melodies, Non Stop · Allegro Keyz"], ["jKFs7UYvMqo", 0, "Tamil Soothing Songs · Allegro Keyz"]];   // cinema song tunes

  // ---------- background playlist: free library + own files (IndexedDB on this device) ----------
  const DB = () => new Promise((ok, no) => { const r = indexedDB.open("trivista_music", 1); r.onupgradeneeded = () => r.result.createObjectStore("t", { keyPath: "id", autoIncrement: true }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const dbDo = async (mode, fn) => { const db = await DB(); return new Promise((ok, no) => { const tx = db.transaction("t", mode), st = tx.objectStore("t"), r = fn(st); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error); }); };
  const bgAudio = new Audio(); bgAudio.preload = "auto";
  let bgList = [], bgIdx = -1, bgUrl = null, bgSrc = "lib", libTry = 0, libFails = 0;
  const curList = () => (bgSrc === "lib" ? LIB : bgList);
  async function bgLoad() { try { bgList = (await dbDo("readonly", (st) => st.getAll())) || []; } catch { bgList = []; } drawBg(); }
  function bgPlay(src, i, orig = false) {
    bgSrc = src; const list = curList(); if (!list.length) return;
    ytPause();
    bgIdx = (i + list.length) % list.length; libTry = orig ? 1 : 0;
    if (bgUrl) { URL.revokeObjectURL(bgUrl); bgUrl = null; }
    let title, artist;
    if (src === "lib") { const t = LIB[bgIdx]; bgAudio.src = libUrl(t, orig); title = t[0]; artist = `${t[2]} · ${t[3]}`; }
    else { bgUrl = URL.createObjectURL(bgList[bgIdx].blob); bgAudio.src = bgUrl; title = bgList[bgIdx].name; artist = "TRIVISTA"; }
    bgAudio.volume = +(localStorage.getItem("yoga_vol") || 0.6); bgAudio.play().catch(() => {});
    if ("mediaSession" in navigator) { navigator.mediaSession.metadata = new MediaMetadata({ title, artist }); navigator.mediaSession.setActionHandler("nexttrack", bgNext); }
    drawBg();
  }
  function bgNext() {
    const list = curList(); if (!list.length) return;
    const sh = localStorage.getItem("yoga_shuffle") === "1";
    bgPlay(bgSrc, sh && list.length > 1 ? (bgIdx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length : bgIdx + 1);
  }
  bgAudio.addEventListener("ended", () => { libFails = 0; bgNext(); });
  bgAudio.addEventListener("playing", () => { libFails = 0; });
  bgAudio.addEventListener("error", () => {   // MP3 copy missing: try the original file, then skip; stop after every track failed (offline)
    if (bgSrc !== "lib" || bgIdx < 0) return;
    if (!libTry) { bgPlay("lib", bgIdx, true); return; }
    if (++libFails < LIB.length) setTimeout(bgNext, 800); else { libFails = 0; drawBg(); }
  });
  bgAudio.addEventListener("play", drawBg); bgAudio.addEventListener("pause", drawBg);
  function drawBg() {
    const on = !bgAudio.paused, sh = localStorage.getItem("yoga_shuffle") === "1";
    const lb = $("#yg-lib-list");
    if (lb) {
      const libOn = on && bgSrc === "lib";
      lb.innerHTML = `<div class="row small"><button class="primary" id="yg-lib-play">${libOn ? s("pause") : s("playall")}</button><button class="ghost" id="yg-lib-next">${s("next")}</button>
        <label class="yg-shl"><input type="checkbox" class="yg-sh" ${sh ? "checked" : ""}> ${s("shuffle")}</label></div>
        <ol class="yg-list yg-lib">${LIB.map((t, i) => { const cur = bgSrc === "lib" && i === bgIdx; return `<li class="${cur ? "yg-cur" : ""}"><button class="linkish" data-lib="${i}">${cur && on ? "🔊 " : ""}${esc(insName(t[1]))} · ${esc(t[0])}</button><br><small class="muted">${esc(t[2])} · <a href="${libPage(t)}" target="_blank" rel="noopener">${esc(t[3])}</a></small></li>`; }).join("")}</ol>
        <p class="muted small">${s("credits")}: Wikimedia Commons. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY</a> / <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA</a> / <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0</a></p>`;
    }
    const box = $("#yg-bg-list"); if (!box) return;
    const ownOn = on && bgSrc === "own";
    box.innerHTML = bgList.length ? `<div class="row small"><button class="primary" id="yg-bg-play">${ownOn ? s("pause") : s("start")}</button><button class="ghost" id="yg-bg-next">${s("next")}</button>
        <label class="yg-shl"><input type="checkbox" class="yg-sh" ${sh ? "checked" : ""}> ${s("shuffle")}</label></div>
      <ol class="yg-list">${bgList.map((t, i) => { const cur = bgSrc === "own" && i === bgIdx; return `<li class="${cur ? "yg-cur" : ""}"><button class="linkish" data-bg="${i}">${cur && ownOn ? "🔊 " : ""}${esc(t.name)}</button> <button class="ghost small" data-bgdel="${t.id}">✕</button></li>`; }).join("")}</ol>
      <button class="ghost small" id="yg-bg-clear">${s("clear")}</button>` : `<p class="muted small">${s("empty")}</p>`;
  }
  const toggleSrc = (src) => { if (bgSrc !== src || bgIdx < 0) bgPlay(src, 0); else if (bgAudio.paused) { ytPause(); bgAudio.play(); } else bgAudio.pause(); };
  function bindBg() {
    $("#yg-lib-list").onclick = (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "yg-lib-play") toggleSrc("lib");
      else if (b.id === "yg-lib-next") { if (bgSrc !== "lib" || bgIdx < 0) bgPlay("lib", 0); else bgNext(); }
      else if (b.dataset.lib) bgPlay("lib", +b.dataset.lib);
    };
    $("#yg-bg-file").onchange = async (e) => {
      for (const f of e.target.files) await dbDo("readwrite", (st) => st.add({ name: f.name.replace(/\.[^.]+$/, ""), blob: f }));
      e.target.value = ""; const was = bgList.length; await bgLoad(); if (!was && bgList.length) bgPlay("own", 0);
    };
    $("#yg-bg-list").onclick = async (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.id === "yg-bg-play") toggleSrc("own");
      else if (b.id === "yg-bg-next") { if (bgSrc !== "own" || bgIdx < 0) bgPlay("own", 0); else bgNext(); }
      else if (b.id === "yg-bg-clear") { if (!confirm(s("clear") + "?")) return; if (bgSrc === "own") { bgAudio.pause(); bgIdx = -1; } await dbDo("readwrite", (st) => st.clear()); bgLoad(); }
      else if (b.dataset.bg) bgPlay("own", +b.dataset.bg);
      else if (b.dataset.bgdel) { const id = +b.dataset.bgdel; if (bgSrc === "own" && bgList[bgIdx]?.id === id) { bgAudio.pause(); bgIdx = -1; } await dbDo("readwrite", (st) => st.delete(id)); bgLoad(); }
    };
    root.addEventListener("change", (e) => { if (e.target.classList.contains("yg-sh")) { localStorage.setItem("yoga_shuffle", e.target.checked ? "1" : "0"); drawBg(); } });
    bgLoad();
  }

  // ---------- YouTube picks: IFrame Player API, loaded only when first played ----------
  let ytP = null, ytIdx = 0, ytReady = null, ytGrp = "yt";
  const ytList = () => (ytGrp === "cin" ? YTC : YT);
  const ytPause = () => { try { if (ytP && ytP.getPlayerState && ytP.getPlayerState() === 1) ytP.pauseVideo(); } catch {} };
  function ytApi() {
    if (ytReady) return ytReady;
    ytReady = new Promise((ok) => {
      if (window.YT && window.YT.Player) return ok();
      const prev = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (prev) prev(); ok(); };
      const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc);
    });
    return ytReady;
  }
  async function ytPlay(i, grp = ytGrp) {
    ytGrp = grp; const L = ytList(); ytIdx = (i + L.length) % L.length; const [id, start] = L[ytIdx];
    bgAudio.pause();
    await ytApi();
    const host = $(grp === "cin" ? "#yg-cin-player" : "#yg-yt-player"); if (!host) return;
    if (ytP && !host.contains(ytP.getIframe && ytP.getIframe())) { try { ytP.destroy(); } catch {} ytP = null; for (const h of root.querySelectorAll(".yg-yt")) h.innerHTML = ""; }
    if (!ytP) {
      host.innerHTML = '<div id="yg-yt-frame"></div>';
      ytP = new window.YT.Player("yg-yt-frame", { videoId: id, playerVars: { start, autoplay: 1, playsinline: 1, rel: 0 },
        events: { onReady: (e) => { e.target.setVolume(Math.round(100 * +(localStorage.getItem("yoga_vol") || 0.6))); e.target.playVideo(); },
          onStateChange: (e) => { if (e.data === 0) ytPlay(ytIdx + 1); else if (e.data === 1) bgAudio.pause(); drawYt(); },
          onError: () => setTimeout(() => ytPlay(ytIdx + 1), 1000) } });
    } else ytP.loadVideoById({ videoId: id, startSeconds: start });
    drawYt();
  }
  function drawYt() {
    const on = ytP && ytP.getPlayerState && ytP.getPlayerState() === 1;
    for (const [g, L, sel] of [["yt", YT, "#yg-yt-list"], ["cin", YTC, "#yg-cin-list"]]) {
      const box = $(sel); if (!box) continue;
      box.innerHTML = L.map((v, i) => { const cur = ytP && ytGrp === g && i === ytIdx; return `<li class="${cur ? "yg-cur" : ""}"><button class="linkish" data-yt="${i}" data-grp="${g}">${cur && on ? "🔊 " : "▶ "}${esc(v[2])}</button></li>`; }).join("");
    }
  }
  function bindYt() {
    drawYt();
    for (const id of ["#yg-yt-list", "#yg-cin-list"]) $(id).onclick = (e) => { const b = e.target.closest("[data-yt]"); if (b) ytPlay(+b.dataset.yt, b.dataset.grp); };
    ytP = null;   // the card was re-rendered: a new player is made on the next play
  }

  function render() {
    stopJob();
    const opt = (arr, sel, lab = (v) => v) => arr.map((v) => `<option value="${v}" ${v === sel ? "selected" : ""}>${lab(v)}</option>`).join("");
    root.innerHTML = `
      <div class="leaf-card"><h3>🏪 ${s("bg")}</h3>
        <h4>🎼 ${s("lib")}</h4><p class="muted small">${s("lib_help")}</p>
        <div id="yg-lib-list"></div>
        <h4>📺 ${s("yt")}</h4><p class="muted small">${s("yt_help")}</p>
        <div id="yg-yt-player" class="yg-yt"></div><ol class="yg-list" id="yg-yt-list"></ol>
        <h4>🎬 ${s("cin")}</h4><p class="muted small">${s("cin_help")}</p>
        <div id="yg-cin-player" class="yg-yt"></div><ol class="yg-list" id="yg-cin-list"></ol>
        <h4>📁 ${s("own")}</h4><p class="muted small">${s("bg_help")}</p>
        <label class="primary file-btn">${s("add")}<input type="file" id="yg-bg-file" accept="audio/*" multiple hidden></label>
        <div id="yg-bg-list"></div></div>
      <div class="leaf-card"><h3>🎶 ${s("mus")}</h3><p class="muted small">${s("mus_help")}</p>
        <label class="small">${s("raga")} <select id="yg-raga">${Object.keys(RAGAS).map((k) => `<option value="${k}" ${k === raga ? "selected" : ""}>${esc(((t) => lang === "en" ? (t[0].toUpperCase() + t.slice(1)).replace(/ṃ$/, "m") : t)(conv(RAGAS[k][0])))}</option>`).join("")}</select></label>
        <div id="yg-mus-list"></div>
        <div class="row small"><label>${s("vol")} <input type="range" id="yg-vol" min="0" max="1" step="0.05" value="${localStorage.getItem("yoga_vol") || 0.6}"></label>
          <label>${s("sleep")} <select id="yg-sleep"><option value="0">${s("never")}</option>${opt([15, 30, 60], 0, (v) => `${v} ${s("min")}`)}</select></label>
          <button class="ghost" id="yg-stopall">${s("stopall")}</button></div></div>
      <div class="leaf-card"><h3>🧘 ${s("med")}</h3>
        <div class="row small"><select id="yg-mmin">${opt([5, 10, 15, 20, 30, 45, 60], 10, (v) => `${v} ${s("min")}`)}</select>
          <label><input type="checkbox" id="yg-bell" checked> ${s("bell")}</label><button class="primary" id="yg-med-go">${s("start")}</button></div>
        <div id="yg-med-box" class="yg-box"></div></div>
      <div class="leaf-card"><h3>🌬 ${s("br")}</h3>
        <div class="row small"><select id="yg-pat">${Object.keys(PAT).map((k) => `<option value="${k}">${esc(PAT[k][0][li()])}</option>`).join("")}</select>
          <select id="yg-bmin">${opt([3, 5, 10, 15], 5, (v) => `${v} ${s("min")}`)}</select><button class="primary" id="yg-br-go">${s("start")}</button></div>
        <div id="yg-br-box" class="yg-box"></div></div>
      <div class="leaf-card"><h3>☀️ ${s("sn")}</h3><p class="muted small">${s("sn_help")}</p>
        <div class="row small"><label>${s("secs")} <select id="yg-secs">${opt([3, 5, 8, 10, 15], 5)}</select></label>
          <label>${s("rounds")} <select id="yg-rounds">${opt([1, 3, 6, 12], 3)}</select></label><button class="primary" id="yg-sn-go">${s("start")}</button></div>
        <div id="yg-sn-box" class="yg-box"></div>
        <details><summary>1–12</summary><ol class="yg-list">${SN.map((p) => `<li><b>${esc(conv(p[0]))}</b> · ${esc(s(p[1]))}<br><small>${esc(p[2][li()])}</small></li>`).join("")}</ol></details>
        <p class="dosham-note">⚠ ${s("caution")}</p></div>`;
    drawMusic();
    $("#yg-mus-list").onclick = (e) => { const b = e.target.closest("[data-mus]"); if (b) toggle(b.dataset.mus); };
    bindBg(); bindYt();
    $("#yg-raga").onchange = (e) => { raga = e.target.value; localStorage.setItem("yoga_raga", raga); };
    $("#yg-vol").oninput = (e) => { localStorage.setItem("yoga_vol", e.target.value); if (master) master.gain.setTargetAtTime(+e.target.value, ctx.currentTime, 0.05); bgAudio.volume = +e.target.value; try { if (ytP && ytP.setVolume) ytP.setVolume(Math.round(100 * e.target.value)); } catch {} };
    $("#yg-sleep").onchange = (e) => { clearTimeout(sleepT); const m = +e.target.value; if (m) sleepT = setTimeout(stopAll, m * 60000); };
    $("#yg-stopall").onclick = stopAll;
    $("#yg-med-go").onclick = runMed; $("#yg-br-go").onclick = runBreath; $("#yg-sn-go").onclick = runSurya;
  }

  let rendered = null;
  document.querySelector('button[data-tab="yoga"]').addEventListener("click", () => { if (rendered !== lang) { render(); rendered = lang; } });
  new MutationObserver(() => { if (root.classList.contains("on")) { render(); rendered = lang; } else rendered = null; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
