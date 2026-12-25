/* =========================================================
   Shri Nrityadikshalaya · interactions
   ========================================================= */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const htmlPolicy = window.trustedTypes
  ? window.trustedTypes.createPolicy('snd', { createHTML: (value) => value })
  : null;

function toHTML(value) {
  return htmlPolicy ? htmlPolicy.createHTML(value) : value;
}

/* ---------------------------------------------------------
   Language
   --------------------------------------------------------- */

const translations = {
  en: {
    'meta.title': 'Shri Nrityadikshalaya · Kathak Gurukul',
    'brand.sub': 'Kathak Gurukul',
    'nav.journey': 'The Journey',
    'nav.gurukul': 'The Gurukul',
    'nav.begin': 'Begin',
    'nav.visit': 'Visit us',
    'loader.label': 'Taal',
    'loader.note': 'Tying the ghungroo',
    'loader.matras': '{n} matras',
    'hero.eyebrow': '<span></span>Kathak · Gurukul · Story<span></span>',
    'hero.shri': 'Shri',
    'hero.dev': 'श्री नृत्यदीक्षालय',
    'hero.lead': 'A gurukul where the floor keeps time, the hands tell stories, and every student learns to become the rhythm.',
    'hero.ctaJourney': 'Walk the journey',
    'hero.ctaGurukul': 'Meet the gurukul',
    'hero.scroll': 'Scroll<i></i>',
    'hero.form': 'Guru · Shishya · Parampara',
    'journey.meta1': "A dancer's becoming",
    'journey.meta2': 'Scroll slowly',
    'story.1.title': 'The first <em>ghungroo</em>',
    'story.1.body': 'A girl finds a small string of bells in a quiet corner. She does not know its name yet. She only knows the sound it makes when she moves.',
    'story.1.bol': 'घुंघरू · ghungroo',
    'story.2.title': 'The <em>gathering</em>',
    'story.2.body': 'One by one, she gathers the bells and ties them into two sets. One for each foot. The first rhythm is made by her own hands.',
    'story.2.bol': 'string · bell · string',
    'story.3.title': 'The <em>curiosity</em>',
    'story.3.body': 'The bells lead her to a beat. She hears a tabla, then a story, then a whole language. Curiosity opens the door.',
    'story.3.bol': 'ta · dha · dhin',
    'story.4.title': 'The <em>guru</em>',
    'story.4.body': "Then, a meeting that changes everything. Her guru is a woman with a steady voice, a sharp eye, and a lifetime of Kathak in her feet.",
    'story.4.bol': 'dhi · na · dhi · dhi · na',
    'story.5.title': 'The <em>sadhana</em>',
    'story.5.body': 'Years pass in the same room. Tatkar until the feet remember. Abhinaya until the eyes speak. Corrections until the body understands.',
    'story.5.bol': 'dha · dha · tin · ta',
    'story.6.title': 'The <em>dance</em>',
    'story.6.body': "One day the corrections become choices. The steps become phrases. Her guru's teaching stays in her feet; her own voice rises with it.",
    'story.6.bol': 'dha · dha · tin · ta',
    'story.7.title': 'The <em>stage</em>',
    'story.7.body': 'Now she stands in the light as Tushi Naskar, a professional Kathak dancer and the main Kathak trainer at Shri Nrityadikshalaya. The bells are still the first sound she follows.',
    'story.7.bol': 'नमस्ते · namaste',
    'meet.caption1': 'Kathak exponent',
    'meet.caption2': 'Guru · Performer',
    'meet.role': 'Main Kathak Trainer',
    'meet.lead': 'Kathak dancer, guru, and the main Kathak trainer at Shri Nrityadikshalaya. Her journey began with a single string of bells and returned to the classroom, where she now teaches the next generation.',
    'meet.lineage': 'Disciple of <strong>Vidushi Smt Sayanee Chavda</strong>',
    'meet.contact': 'Contact',
    'trainer.role': 'Main Kathak Trainer',
    'trainer.body': 'Kathak dancer and guru at Shri Nrityadikshalaya. Her own journey moves from a first pair of ghungroo to the stage, and back into the classroom where the next generation begins.',
    'gurukul.eyebrow': 'The Gurukul',
    'gurukul.title': 'Old discipline.<br><em>New breath.</em>',
    'gurukul.lead': 'Kathak is the dance of the storyteller. The word comes from <em>katha</em>: a story, and one who tells it.',
    'gurukul.body1': 'At Shri Nrityadikshalaya, the classroom is a gurukul. You learn footwork with rhythm, expression with meaning, and discipline with care. The tradition is old. The way you enter it can be your own.',
    'gurukul.body2': 'No previous training is needed. Bring curiosity, a little patience, and a pair of feet ready to listen.',
    'classes.eyebrow': 'Classes',
    'classes.title': 'Three rooms.<br><em>One path.</em>',
    'classes.1.title': 'Foundation',
    'classes.1.body': 'Tatkar, posture, mudra, and the first compositions.',
    'classes.2.title': 'Abhyas',
    'classes.2.body': 'Laya, padhant, abhinaya, and longer pieces.',
    'classes.3.title': 'Stage',
    'classes.3.body': 'Repertoire, improvisation, and performance.',
    'classes.note': 'Batch timings, fees, and trial classes: call or WhatsApp <a href="tel:+919748043306">+91 97480 43306</a>.',
    'pillar.1': 'Pure rhythm. Footwork, spins, and the clean geometry of a body in time.',
    'pillar.2': 'Expression. A glance, a gesture, a poem told without a single word.',
    'pillar.3': 'Story. The dancer becomes the character, and the stage becomes a world.',
    'quote.text': '“This is the animation. But if you want, <em>you can also do it.</em>”',
    'quote.footer': 'We help you.',
    'quote.cta': 'Begin your training',
    'invite.eyebrow': '<span></span>The door is open<span></span>',
    'invite.title': 'Come, put on<br><em>the bells.</em>',
    'invite.lead': 'Classes, performances, and workshops in the Kathak tradition. The first step is simply showing up.',
    'invite.cta': 'Find us on Facebook',
    'invite.note': 'No experience needed · Only curiosity',
    'footer.line': 'Rhythm · Story · Grace',
    'footer.top': 'Back to top',
    'footer.made': 'Made for the love of Kathak'
  },

  hi: {
    'meta.title': 'श्री नृत्यदीक्षालय · कथक गुरुकुल',
    'brand.sub': 'कथक गुरुकुल',
    'nav.journey': 'यात्रा',
    'nav.gurukul': 'गुरुकुल',
    'nav.begin': 'आरंभ',
    'nav.visit': 'हमसे मिलें',
    'loader.label': 'ताल',
    'loader.note': 'घुंघरू बाँध रहे हैं',
    'loader.matras': '{n} मात्राएँ',
    'hero.eyebrow': '<span></span>कथक · गुरुकुल · कथा<span></span>',
    'hero.shri': 'श्री',
    'hero.dev': 'श्री नृत्यदीक्षालय',
    'hero.lead': 'एक गुरुकुल, जहाँ फ़र्श ताल रखता है, हाथ कहानियाँ कहते हैं, और हर विद्यार्थी लय बनना सीखता है।',
    'hero.ctaJourney': 'यात्रा पर चलें',
    'hero.ctaGurukul': 'गुरुकुल से मिलें',
    'hero.scroll': 'स्क्रॉल<i></i>',
    'hero.form': 'गुरु · शिष्य · परंपरा',
    'journey.meta1': 'एक नर्तकी का बनना',
    'journey.meta2': 'धीरे स्क्रॉल करें',
    'story.1.title': 'पहला <em>घुंघरू</em>',
    'story.1.body': 'एक लड़की को शांत कोने में घंटियों की एक छोटी माला मिलती है। वह अभी उसका नाम नहीं जानती। वह बस वह आवाज़ जानती है जो वह हिलने पर बनाती है।',
    'story.1.bol': 'घुंघरू · नाद',
    'story.2.title': 'घुंघरुओं का <em>संग्रह</em>',
    'story.2.body': 'एक-एक करके वह घंटियाँ जमा करती है और उन्हें दो जोड़ों में बाँधती है। एक हर पैर के लिए। पहली लय उसके अपने हाथों से बनती है।',
    'story.2.bol': 'डोरी · घंटी · डोरी',
    'story.3.title': 'पहली <em>जिज्ञासा</em>',
    'story.3.body': 'घंटियाँ उसे ताल तक ले जाती हैं। वह तबला सुनती है, फिर कहानी, फिर पूरी भाषा। जिज्ञासा द्वार खोलती है।',
    'story.3.bol': 'ता · धा · धिन',
    'story.4.title': 'पहली <em>गुरु</em>',
    'story.4.body': 'फिर एक मुलाक़ात जो सब बदल देती है। उसकी गुरु एक ऐसी स्त्री हैं जिनकी आवाज़ स्थिर है, नज़र तेज़ है, और उनके पैरों में कथक की पूरी उम्र है।',
    'story.4.bol': 'धि · ना · धि · धि · ना',
    'story.5.title': 'वर्षों की <em>साधना</em>',
    'story.5.body': 'एक ही कमरे में वर्ष बीतते हैं। तत्कार, जब तक पैरों को याद न रहे। अभिनय, जब तक आँखें बोल न दें। सुधार, जब तक शरीर समझ न जाए।',
    'story.5.bol': 'धा · धा · तिन · ता',
    'story.6.title': 'फिर <em>नृत्य</em>',
    'story.6.body': 'एक दिन सुधार अपने चुनाव बन जाते हैं। क़दम वाक्य बन जाते हैं। गुरु की शिक्षा उसके पैरों में रहती है; अब उसकी अपनी आवाज़ भी उसके साथ उठती है।',
    'story.6.bol': 'धा · धा · तिन · ता',
    'story.7.title': 'अब <em>मंच</em>',
    'story.7.body': 'अब वह रोशनी में तुषी नस्कर के रूप में खड़ी है, पेशेवर कथक नर्तकी और श्री नृत्यदीक्षालय की मुख्य कथक प्रशिक्षिका। घंटियाँ अब भी वह पहली आवाज़ हैं जिनका वह पीछा करती है।',
    'story.7.bol': 'नमस्ते · namaste',
    'meet.caption1': 'कथक नृत्यांगना',
    'meet.caption2': 'गुरु · कलाकार',
    'meet.role': 'मुख्य कथक प्रशिक्षिका',
    'meet.lead': 'कथक नर्तकी, गुरु, और श्री नृत्यदीक्षालय की मुख्य कथक प्रशिक्षिका। उनकी यात्रा घुंघरू की एक माला से शुरू हुई और कक्षा में लौट आई, जहाँ अब वह अगली पीढ़ी को सिखाती हैं।',
    'meet.lineage': '<strong>विदुषी श्रीमती सयानी चावड़ा</strong> की शिष्या',
    'meet.contact': 'संपर्क',
    'trainer.role': 'मुख्य कथक प्रशिक्षिका',
    'trainer.body': 'श्री नृत्यदीक्षालय में कथक नर्तकी और गुरु। उनकी यात्रा पहले घुंघरू से मंच तक जाती है, और फिर उस कक्षा में लौटती है जहाँ अगली पीढ़ी शुरू होती है।',
    'gurukul.eyebrow': 'गुरुकुल',
    'gurukul.title': 'पुराना अनुशासन.<br><em>नई साँस.</em>',
    'gurukul.lead': 'कथक कथावाचक का नृत्य है। शब्द <em>कथा</em> से आया है: एक कहानी, और वह जो उसे कहता है।',
    'gurukul.body1': 'श्री नृत्यदीक्षालय में कक्षा एक गुरुकुल है। आप ताल के साथ तत्कार सीखते हैं, अर्थ के साथ भाव, और देखभाल के साथ अनुशासन। परंपरा पुरानी है। इसमें प्रवेश आपका अपना हो सकता है।',
    'gurukul.body2': 'पहले के प्रशिक्षण की आवश्यकता नहीं है। जिज्ञासा, थोड़ा धैर्य, और सुनने को तैयार पैर लेकर आइए।',
    'pillar.1': 'शुद्ध लय। तत्कार, चक्कर, और समय में थिर शरीर की स्वच्छ ज्यामिति।',
    'pillar.2': 'भाव। एक दृष्टि, एक मुद्रा, बिना एक शब्द कही कविता।',
    'pillar.3': 'कथा। नर्तकी पात्र बन जाती है, और मंच एक दुनिया।',
    'quote.text': '“यह एनिमेशन है। लेकिन अगर आप चाहें, <em>आप भी कर सकते हैं।</em>”',
    'quote.footer': 'हम मदद करते हैं।',
    'quote.cta': 'अपना प्रशिक्षण शुरू करें',
    'invite.eyebrow': '<span></span>द्वार खुला है<span></span>',
    'invite.title': 'आइए, पहन लें<br><em>घुंघरू.</em>',
    'invite.lead': 'कथक परंपरा में कक्षाएँ, प्रस्तुतियाँ और कार्यशालाएँ। पहला क़दम बस आना है।',
    'invite.cta': 'फ़ेसबुक पर हमसे मिलें',
    'invite.note': 'अनुभव आवश्यक नहीं · बस जिज्ञासा',
    'footer.line': 'लय · कथा · माधुर्य',
    'footer.top': 'ऊपर लौटें',
    'footer.made': 'कथक के प्रेम से बनाया गया'
  },

  bn: {
    'meta.title': 'শ্রী নৃত্যদীক্ষালয় · কথক গুরুকুল',
    'brand.sub': 'কথক গুরুকুল',
    'nav.journey': 'যাত্রা',
    'nav.gurukul': 'গুরুকুল',
    'nav.begin': 'শুরু',
    'nav.visit': 'আমাদের দেখুন',
    'loader.label': 'তাল',
    'loader.note': 'ঘুঙুর বাঁধা হচ্ছে',
    'loader.matras': '{n} মাত্রা',
    'hero.eyebrow': '<span></span>কথক · গুরুকুল · গল্প<span></span>',
    'hero.shri': 'শ্রী',
    'hero.dev': 'শ্রী নৃত্যদীক্ষালয়',
    'hero.lead': 'এমন এক গুরুকুল, যেখানে মেঝে তাল ধরে, হাত গল্প বলে, আর প্রতিটি শিক্ষার্থী লয় হতে শেখে।',
    'hero.ctaJourney': 'যাত্রা দেখুন',
    'hero.ctaGurukul': 'গুরুকুল দেখুন',
    'hero.scroll': 'স্ক্রল<i></i>',
    'hero.form': 'গুরু · শিষ্য · পরম্পরা',
    'journey.meta1': 'একজন নর্তকীর হয়ে ওঠা',
    'journey.meta2': 'ধীরে স্ক্রল করুন',
    'story.1.title': 'প্রথম <em>ঘুঙুর</em>',
    'story.1.body': 'এক শান্ত কোণে এক মেয়ে ছোট্ট ঘণ্টার মালা খুঁজে পায়। সে এখনও তার নাম জানে না। সে শুধু জানে, নড়লেই কী সুর হয়।',
    'story.1.bol': 'ঘুঙুর · নাদ',
    'story.2.title': 'ঘুঙুরের <em>সংগ্রহ</em>',
    'story.2.body': 'এক এক করে সে ঘণ্টাগুলো জড়ো করে দুটি সেট বাঁধে। প্রতিটি পায়ের জন্য একটি। প্রথম লয় তৈরি হয় তার নিজের হাতে।',
    'story.2.bol': 'দড়ি · ঘণ্টা · দড়ি',
    'story.3.title': 'প্রথম <em>কৌতূহল</em>',
    'story.3.body': 'ঘণ্টাগুলো তাকে তালের কাছে নিয়ে যায়। সে তবলা শোনে, তারপর গল্প, তারপর পুরো ভাষা। কৌতূহল দরজা খোলে।',
    'story.3.bol': 'তা · ধা · ধিন',
    'story.4.title': 'প্রথম <em>গুরু</em>',
    'story.4.body': 'তারপর এমন এক দেখা, যা সব বদলে দেয়। তার গুরু একজন নারী, যার কণ্ঠ স্থির, চোখ তীক্ষ্ণ, আর পায়ে কথকের এক জীবন।',
    'story.4.bol': 'ধি · না · ধি · ধি · না',
    'story.5.title': 'বছরের <em>সাধনা</em>',
    'story.5.body': 'একই ঘরে বছর কেটে যায়। তৎকার, যতক্ষণ পা মনে না রাখে। অভিনয়, যতক্ষণ চোখ কথা না বলে। সংশোধন, যতক্ষণ শরীর না বোঝে।',
    'story.5.bol': 'ধা · ধা · তিন · তা',
    'story.6.title': 'তারপর <em>নৃত্য</em>',
    'story.6.body': 'একদিন সংশোধন নিজের পছন্দ হয়ে ওঠে। পদক্ষেপ বাক্য হয়। গুরুর শিক্ষা তার পায়ে থাকে; এখন তার নিজের কণ্ঠও তার সঙ্গে ওঠে।',
    'story.6.bol': 'ধা · ধা · তিন · তা',
    'story.7.title': 'এখন <em>মঞ্চ</em>',
    'story.7.body': 'এখন সে আলোয় দাঁড়িয়ে তুষী নস্কর, পেশাদার কথক নর্তকী এবং শ্রী নৃত্যদীক্ষালয়ের প্রধান কথক প্রশিক্ষক। ঘণ্টাগুলো এখনও তার প্রথম শোনা সুর।',
    'story.7.bol': 'নমস্তে · namaste',
    'meet.caption1': 'কথক শিল্পী',
    'meet.caption2': 'গুরু · শিল্পী',
    'meet.role': 'প্রধান কথক প্রশিক্ষক',
    'meet.lead': 'কথক নর্তকী, গুরু, এবং শ্রী নৃত্যদীক্ষালয়ের প্রধান কথক প্রশিক্ষক। ঘুঙুরের একটি মালা থেকে শুরু হওয়া যাত্রা ফিরে এসেছে ক্লাসঘরে, যেখানে তিনি এখন পরের প্রজন্মকে শেখান।',
    'meet.lineage': '<strong>বিদুষী শ্রীমতী সায়নী চাভদা</strong>-র শিষ্যা',
    'meet.contact': 'যোগাযোগ',
    'trainer.role': 'প্রধান কথক প্রশিক্ষক',
    'trainer.body': 'শ্রী নৃত্যদীক্ষালয়ে কথক নর্তকী ও গুরু। তার যাত্রা প্রথম ঘুঙুর থেকে মঞ্চে যায়, আর ফিরে আসে সেই ক্লাসঘরে যেখানে পরের প্রজন্ম শুরু হয়।',
    'gurukul.eyebrow': 'গুরুকুল',
    'gurukul.title': 'পুরনো শৃঙ্খলা.<br><em>নতুন শ্বাস.</em>',
    'gurukul.lead': 'কথক হলো গল্পকথকের নৃত্য। শব্দটি <em>কথা</em> থেকে এসেছে: একটি গল্প, আর যে তা বলে।',
    'gurukul.body1': 'শ্রী নৃত্যদীক্ষালয়ে ক্লাসঘরটি একটি গুরুকুল। আপনি তালের সঙ্গে তৎকার শেখেন, অর্থের সঙ্গে ভাব, আর যত্নের সঙ্গে শৃঙ্খলা। ঐতিহ্য পুরনো। তাতে প্রবেশ আপনার নিজের হতে পারে।',
    'gurukul.body2': 'আগের প্রশিক্ষণের দরকার নেই। কৌতূহল, একটু ধৈর্য, আর শোনার জন্য প্রস্তুত পা নিয়ে আসুন।',
    'pillar.1': 'শুদ্ধ লয়। তৎকার, চক্কর, এবং সময়ে স্থির শরীরের পরিচ্ছন্ন জ্যামিতি।',
    'pillar.2': 'ভাব। একটি দৃষ্টি, একটি মুদ্রা, একটি শব্দ ছাড়াই বলা কবিতা।',
    'pillar.3': 'কথা। নর্তকী চরিত্র হয়ে ওঠে, আর মঞ্চ এক পৃথিবী।',
    'quote.text': '“এটি অ্যানিমেশন। কিন্তু আপনি চাইলে, <em>আপনিও করতে পারেন।</em>”',
    'quote.footer': 'আমরা সাহায্য করি।',
    'quote.cta': 'আপনার প্রশিক্ষণ শুরু করুন',
    'invite.eyebrow': '<span></span>দরজা খোলা<span></span>',
    'invite.title': 'আসুন, পরে নিন<br><em>ঘুঙুর.</em>',
    'invite.lead': 'কথক ঐতিহ্যে ক্লাস, পরিবেশনা ও কর্মশালা। প্রথম পদক্ষেপ শুধু আসা।',
    'invite.cta': 'ফেসবুকে আমাদের দেখুন',
    'invite.note': 'অভিজ্ঞতার দরকার নেই · শুধু কৌতূহল',
    'footer.line': 'লয় · কথা · মাধুর্য',
    'footer.top': 'উপরে ফিরুন',
    'footer.made': 'কথকের ভালোবাসায় তৈরি'
  }
};

const pathCopy = {
  en: {
    'hero.eyebrow': '<span></span>Kathak · Gurukul · Path<span></span>',
    'hero.lead': 'Without knowing the future, she loves Kathak. Through highs and lows the girl reaches a name: Shri Nrityadikshalaya. Guru, ghungroo, taal and laya become her year-round work.',
    'hero.ctaJourney': 'Follow the path',
    'hero.ctaGurukul': 'Enter the gurukul',
    'journey.meta1': 'The path, in seven steps',
    'journey.meta2': 'Scroll to follow',
    'journey.skip': 'Skip story',
    'story.1.title': 'A melody she <em>cannot name</em>',
    'story.1.body': 'Without knowing the future, she loves Kathak. She wants to bind her life to a melody - she does not know its name, its taal, or the road ahead. She only knows that it fills her. The walk begins here.',
    'story.2.title': 'The <em>ghungroo</em>',
    'story.2.body': 'In search of that melody she finds a cluster of bells. Together they make a sound; apart they do not. She strings them on a cord. The bells on her feet begin to tell stories. She falls in love with dance, with drama, with speaking through movement - and slowly becomes a traveller on the dancer’s path.',
    'story.3.title': 'The first <em>taal</em>',
    'story.3.body': 'She learns to hold the ghungroo with reverence. But how do the feet keep time? Rhythm needs a taal. Slowly she tries to tame the bells to the tabla’s bols. And then...',
    'story.4.title': 'The <em>meeting</em>',
    'story.4.body': 'She meets her guru. Her love for the bells finds discipline. Under her guru’s teaching the ghungroo rings in order, and what she wants to say she learns to speak through the rhythm of her feet. A hard sadhana begins. She learns there is no shortcut to the summit - only a long, tireless walk.',
    'story.5.title': 'Years of <em>riyaz</em>',
    'story.5.body': 'Year after year in the dance room. She sleeps with the thought of dance and wakes to the same bells. The mind is kept under curfew, yet she does not give up. The body asks for rest, yet the riyaz does not stop. The goal is fixed: to reach the place of honour in the world of dance, where her ghungroo will sound its success.',
    'story.6.title': 'The guru&rsquo;s <em>grace</em>',
    'story.6.body': 'She looks at her guru and is shaped by her good teaching. With honesty, art becomes the tagline of her sadhana. The guru’s name is enough. From her guru she learns every step - and how to turn endlessly in the circle of dance. Then she steps out to spread the joy of living inside that circle.',
    'story.7.title': 'Tushi <em>Naskar</em>',
    'story.7.body': 'Tushi Naskar. Kathak dancer. Founder and teacher at Shri Nrityadikshalaya. She does not only teach dance - she shapes her students as sadhaks of dance. She wants every small child in the world to find in dance the stuff of life. Do not dance for dance alone; become a flag of living, and carry the news of a new age.',
    'quote.eyebrow': 'The path',
    'quote.text': '“The first step knows nothing. <em>The last step is known.</em>”',
    'quote.footer': 'Kathak is the thread between.',
    'quote.note': 'From the first ghungroo to the stage. From the stage back to the floor.',
    'quote.cta': 'Begin the path',
    'centres.eyebrow': 'Training Centres',
    'centres.title': 'Three centres.<br><em>One gurukul.</em>',
    'centres.main': 'Main Branch',
    'centres.branch': 'Training Centre',
    'centres.1.name': 'Konchowki',
    'centres.1.sub': 'Sarada Garden',
    'centres.2.name': 'New Town',
    'centres.3.name': 'Gariahat',
    'centres.directions': 'View on map',
    'centres.note': 'For batch details at each centre, call or WhatsApp <a href="tel:+919748043306">+91 97480 43306</a>.',
    'gurukul.title': 'A path.<br><em>Not a promise.</em>',
    'gurukul.lead': 'Kathak is a classical path: rhythm, expression, story. You are not born into it. You begin it.',
    'trainer.body': 'Kathak dancer, disciple of Vidushi Smt Sayanee Chavda, and the main Kathak trainer at Shri Nrityadikshalaya. Her own path moves from a first pair of ghungroo to the stage, and back into the classroom.',
    'invite.title': 'Start where<br><em>you are.</em>',
    'invite.lead': 'No experience. No shortcut. A guru, a floor, and the willingness to repeat.',
    'invite.call': 'Call',
    'invite.note': 'Classes · Performances · Workshops',
    'footer.line': 'Ghungroo · Guru · Riyaz · Stage'
  },
  hi: {
    'hero.eyebrow': '<span></span>कथक · गुरुकुल · यात्रा<span></span>',
    'hero.lead': 'भविष्य जाने बिना ही वह कथक से प्रेम कर बैठती है। चढ़ाई-उतराई पार कर लड़की पहुँचती है एक नाम के सामने - श्री नृत्यदीक्षालय। गुरु, घुंघरू, ताल और लय ही बन जाते हैं उसके साल भर के काम।',
    'hero.ctaJourney': 'यात्रा पर चलें',
    'hero.ctaGurukul': 'गुरुकुल में आएँ',
    'journey.meta1': 'सात चरणों की यात्रा',
    'journey.meta2': 'चलने के लिए स्क्रॉल करें',
    'journey.skip': 'कहानी छोड़ें',
    'story.1.title': 'एक सुर, <em>जिसका नाम नहीं</em>',
    'story.1.body': 'भविष्य जाने बिना ही वह कथक से प्रेम कर बैठती है। वह अपने जीवन को एक सुर में बाँधना चाहती है - उस सुर का नाम नहीं जानती, किस ताल में बजता है वह भी नहीं, चलने का रास्ता भी अनजाना है। वह बस जानती है कि वह सुर उसे भर देता है। चलना यहीं से शुरू होता है।',
    'story.2.title': 'घुंघरू की <em>माला</em>',
    'story.2.body': 'उस सुर की खोज में चलते-चलते उसे घुंघरुओं का एक गुच्छा मिलता है। सब मिलकर बजें तो सुर बनता है, अलग-अलग कान को भाते नहीं। एक डोरी में घुंघरुओं की माला बँधी। पैरों में बँधे घुंघरू कहानियाँ सुनाने लगे। उसे नाचना अच्छा लगा, नृत्य से प्रेम हुआ, अभिनय सीखा - धीरे-धीरे वह नर्तकी बनने के पथ पर चल पड़ी।',
    'story.3.title': 'पहली <em>ताल</em>',
    'story.3.body': 'उसने घुंघरू को देवता-सा सम्मान देना सीखा। पर पैरों में छंद कैसे उपजे? ताल के बिना सुर कैसे हो? तबले के बोलों पर घुंघरू को साधना सिखाने लगी वह। और तब...',
    'story.4.title': 'पहली <em>मुलाक़ात</em>',
    'story.4.body': 'फिर हुई उसकी गुरु से मुलाक़ात। घुंघरू के प्रति उसका प्रेम अनुशासन में ढलने लगा। गुरु की तालीम में घुंघरू भी शृंखलाबद्ध बजे, और जो वह कहना चाहती थी वह पैरों की लय में कहना सीख गई। कठिन साधना शुरू हुई। उसने समझा - शिखर तक पहुँचने का कोई शॉर्टकट नहीं, बस एक लंबी, अथक चाल।',
    'story.5.title': 'बरसों का <em>रियाज़</em>',
    'story.5.body': 'नाच के कमरे में साल दर साल तालीम। नृत्य-भावना के साथ सोना, नींद से जागते ही फिर वही घुंघरू का बोल। मन पर ताला लगा दिया, फिर भी वह हारती नहीं। शरीर विश्राम माँगता है, फिर भी रियाज़ रुकता नहीं। लक्ष्य स्थिर है - नृत्य जगत में सम्मान के उस पद तक पहुँचना है, जहाँ उसका घुंघरू सफलता का सुर सुनाएगा।',
    'story.6.title': 'गुरु की <em>कृपा</em>',
    'story.6.body': 'वह अपनी गुरु की ओर देखती है। गुरु की उत्तम शिक्षा में वह ढलती जाती है। ईमानदारी से कला ही उसकी साधना की टैगलाइन बन जाती है। वहाँ गुरु का ही नाम है। गुरु से ही हर क़दम सीखती है - और सीखती है कि नृत्य-वृत्त में अनवरत कैसे घूमा जाता है। फिर उसी वृत्त में रहने का आनंद बाँटने के काम में जुट जाती है।',
    'story.7.title': 'टुशी <em>नस्कर</em>',
    'story.7.body': 'टुशी नस्कर। कथक नर्तकी। श्री नृत्यदीक्षालय की संस्थापिका और शिक्षिका। वह केवल नृत्य की कक्षा नहीं करातीं - अपने विद्यार्थियों को नृत्य-साधक बनाना चाहती हैं। वह चाहती हैं कि इस दुनिया का हर छोटा बच्चा नृत्य में जीवन का सहारा पाए। केवल नृत्य के लिए नृत्य न करो, जीवन का ध्वज बनो - और युगांतर का समाचार तुम ही ले आओ।',
    'quote.eyebrow': 'यात्रा',
    'quote.text': '“पहला क़दम कुछ नहीं जानता। <em>अंतिम क़दम पहचाना जाता है।</em>”',
    'quote.footer': 'कथक बीच की डोर है।',
    'quote.note': 'पहले घुंघरू से मंच तक। मंच से फिर फ़र्श तक।',
    'classes.eyebrow': 'कक्षाएँ',
    'classes.title': 'तीन कमरे.<br><em>एक रास्ता.</em>',
    'classes.1.title': 'आधार',
    'classes.1.body': 'तत्कार, शरीर, मुद्रा, और पहली रचनाएँ।',
    'classes.2.title': 'अभ्यास',
    'classes.2.body': 'लय, पढ़ंत, अभिनय, और लंबी रचनाएँ।',
    'classes.3.title': 'मंच',
    'classes.3.body': 'रंगमंचीय प्रस्तुति, इम्प्रोवाइज़ेशन, और परफ़ॉर्मेंस।',
    'classes.note': 'बैच समय, फ़ीस, और ट्रायल क्लास के लिए कॉल या WhatsApp करें: <a href="tel:+919748043306">+91 97480 43306</a>।',
    'centres.eyebrow': 'प्रशिक्षण केंद्र',
    'centres.title': 'तीन केंद्र.<br><em>एक गुरुकुल.</em>',
    'centres.main': 'मुख्य शाखा',
    'centres.branch': 'प्रशिक्षण केंद्र',
    'centres.1.name': 'कोंचोकी',
    'centres.1.sub': 'सारदा गार्डन',
    'centres.2.name': 'न्यू टाउन',
    'centres.3.name': 'गड़ियाहाट',
    'centres.directions': 'मैप पर देखें',
    'centres.note': 'हर केंद्र पर बैच की जानकारी के लिए कॉल या WhatsApp करें: <a href="tel:+919748043306">+91 97480 43306</a>।',
    'quote.cta': 'यात्रा शुरू करें',
    'gurukul.title': 'एक रास्ता.<br><em>कोई वादा नहीं.</em>',
    'gurukul.lead': 'कथक एक शास्त्रीय रास्ता है: लय, भाव, कथा। इसमें जन्म नहीं लेना होता। इसे शुरू करना होता है।',
    'trainer.body': 'कथक नर्तकी, विदुषी श्रीमती सयानी चावड़ा की शिष्या, और श्री नृत्यदीक्षालय की मुख्य कथक प्रशिक्षिका। उनका रास्ता पहले घुंघरू से मंच तक जाता है, और फिर कक्षा में लौटता है।',
    'invite.title': 'जहाँ हैं,<br><em>वहीं से शुरू करें।</em>',
    'invite.lead': 'अनुभव नहीं। शॉर्टकट नहीं। एक गुरु, एक फ़र्श, और दोहराने की तैयारी।',
    'invite.call': 'कॉल करें',
    'invite.note': 'कक्षाएँ · प्रस्तुतियाँ · कार्यशालाएँ',
    'footer.line': 'घुंघरू · गुरु · रियाज़ · मंच'
  },
  bn: {
    'hero.eyebrow': '<span></span>কথক · গুরুকুল · পথ<span></span>',
    'hero.lead': 'ভবিষ্যৎ না জেনেই কথক নৃত্যকে ভালোবেসে ফেলে মেয়েটি। চড়াই-উৎরাই পেরিয়ে সে এসে দাঁড়ায় একটি নামের সামনে - শ্রী নৃত্যদীক্ষালয়। গুরু, ঘুঙুর, তাল, লয়ই হয়ে ওঠে তার সারাবছরের কাজ।',
    'hero.ctaJourney': 'পথে চলুন',
    'hero.ctaGurukul': 'গুরুকুলে আসুন',
    'journey.meta1': 'সাত ধাপের পথ',
    'journey.meta2': 'চলতে স্ক্রল করুন',
    'journey.skip': 'গল্প এড়িয়ে যান',
    'story.1.title': 'এক সুর, <em>যার নাম জানে না</em>',
    'story.1.body': 'ভবিষ্যৎ না জেনেই কথক নৃত্যকে ভালোবেসে ফেলে মেয়েটি। সে সুরের নাম জানে না, কোন তালে বাজে তাও জানে না, হাঁটার পথও অজানা। শুধু জানে, সেই সুর তাকে বিভোর রাখে, তাকে ভালো রাখে। পথ চলা শুরু এখান থেকেই।',
    'story.2.title': 'ঘুঙুরের <em>মালা</em>',
    'story.2.body': 'সুরের সন্ধানে হেঁটে সে পেল একগুচ্ছ ঘুঙুর। তারা একসঙ্গে বাজলে সুর হয়, আলাদা আলাদা কানে লাগে না। একটা দড়িতে ঘুঙুরের মালা গাঁথল। ঘুঙুর-বাঁধা পা গল্প শোনাতে শুরু করল, সুরের খোঁজ দিল। নাচতে ভালো লাগল তার। নাচকে ভালোবাসল। নাচেই কথা বলতে শিখল, অভিনয় শিখল, ভালোবাসাও শিখল। ধীরে ধীরে নিজেকে নৃত্যশিল্পী হিসেবে গড়ে তোলার পথের পথিক হলো মেয়েটি।',
    'story.3.title': 'প্রথম <em>তাল</em>',
    'story.3.body': 'ঘুঙুরকে দেবতাজ্ঞানে শ্রদ্ধা করতে শিখল সে। কিন্তু পায়ে ছন্দ তুলবে কী করে? তালে বাজলেই তো হবে সুর। তবলার বোলে আস্তে আস্তে ঘুঙুরকে পোষ মানাতে চায় মেয়েটি। এতএব...',
    'story.4.title': 'গুরুর <em>দেখা</em>',
    'story.4.body': 'তার গুরুর সঙ্গে দেখা। ঘুঙুরের প্রতি ভালোবাসা গুছিয়ে নিতে শিখল সে। গুরুর তালিমে ঘুঙুরও বাজল শৃঙ্খলায়। যা বলতে চায়, তালে-বোলে ধীরে ধীরে তা বলতে শিখল পায়ের ছন্দে। কঠিন এক সাধনা গুরুর কাছে। মেয়েটি বুঝতে শিখল, শিখরে ওঠার শর্টকাট কোনো পথ নেই - ক্লান্তিহীন দীর্ঘ হাঁটা।',
    'story.5.title': 'বছরের <em>রেওয়াজ</em>',
    'story.5.body': 'নাচের ঘরে বছরের পর বছর তালিম। নৃত্যভাবনা নিয়ে ঘুমোতে যাওয়া, ঘুম থেকে উঠেও সেই ঘুঙুরের বোল। মগজে কারফিউ লাগিয়ে দেয়, তবু দমে না মেয়েটি। শরীর বিশ্রাম চায়, তবু রেওয়াজ থামায় না সে। লক্ষ্য যে স্থির - নৃত্য জগতে সম্মানের জায়গায় পৌঁছাতেই হবে, যেখানে তার ঘুঙুর সাফল্যের সুর শোনাতে বাধ্য হবে।',
    'story.6.title': 'গুরুর <em>কৃপা</em>',
    'story.6.body': 'সে তার গুরুর দিকে তাকায়। গড়ে ওঠে গুরুর সু-শিক্ষায়। সততার সঙ্গে শিল্প হয়ে ওঠে তার সাধনার ট্যাগ লাইন। সেখানেই গুরুর নামই সব। গুরুর কাছ থেকেই শেখে প্রতিটি পদক্ষেপ। শিখে নেয় কীভাবে নৃত্যের বৃত্তে অবিরাম ঘোরা যায়। আর তারপর সেই বৃত্তে থাকার সুখানুভূতি ছড়িয়ে দেওয়ার কাজে নেমে পড়ে মেয়েটি।',
    'story.7.title': 'টুসি <em>নস্কর</em>',
    'story.7.body': 'টুসি নস্কর। কথক নৃত্যশিল্পী। শ্রী নৃত্যদীক্ষালয়ের প্রতিষ্ঠাতা ও শিক্ষক। শুধু নাচের ক্লাস করানো নয়, নৃত্যসাধক হিসেবে গড়ে তুলতে চান তাঁর শিক্ষার্থীদের। তিনি চান, এই দুনিয়ায় যত ছোট ছেলেমেয়ে আছে, নাচ তুমি হও বেঁচে থাকার রসদ সবার কাছে। নাচের জন্য নাচ হয়ো না, বাঁচার নিশান হয়ে... যুগান্তরের খবরটাকে তুমিই এনো বয়ে।',
    'quote.eyebrow': 'পথ',
    'quote.text': '“প্রথম পদক্ষেপ কিছুই জানে না। <em>শেষ পদক্ষেপটি চেনা হয়।</em>”',
    'quote.footer': 'কথক হলো মাঝের সুতো।',
    'quote.note': 'প্রথম ঘুঙুর থেকে মঞ্চ। মঞ্চ থেকে আবার মেঝেতে।',
    'classes.eyebrow': 'ক্লাস',
    'classes.title': 'তিনটি ঘর.<br><em>একটি পথ.</em>',
    'classes.1.title': 'ভিত্তি',
    'classes.1.body': 'তৎকার, শরীর, মুদ্রা, এবং প্রথম রচনা।',
    'classes.2.title': 'অভ্যাস',
    'classes.2.body': 'লয়, পড়ন্ত, অভিনয়, এবং দীর্ঘ রচনা।',
    'classes.3.title': 'মঞ্চ',
    'classes.3.body': 'রেপার্টরি, ইম্প্রোভাইজেশন, এবং পরিবেশনা।',
    'classes.note': 'ব্যাচের সময়, ফি, এবং ট্রায়াল ক্লাসের জন্য কল বা WhatsApp করুন: <a href="tel:+919748043306">+91 97480 43306</a>।',
    'centres.eyebrow': 'প্রশিক্ষণ কেন্দ্র',
    'centres.title': 'তিনটি কেন্দ্র.<br><em>একটি গুরুকুল.</em>',
    'centres.main': 'প্রধান শাখা',
    'centres.branch': 'প্রশিক্ষণ কেন্দ্র',
    'centres.1.name': 'কৌনচৌকি',
    'centres.1.sub': 'সারদা গার্ডেন',
    'centres.2.name': 'নিউ টাউন',
    'centres.3.name': 'গড়িয়াহাট',
    'centres.directions': 'ম্যাপে দেখুন',
    'centres.note': 'প্রতিটি কেন্দ্রে ব্যাচের তথ্যের জন্য কল বা WhatsApp করুন: <a href="tel:+919748043306">+91 97480 43306</a>।',
    'quote.cta': 'পথ শুরু করুন',
    'gurukul.title': 'একটি পথ.<br><em>কোনো প্রতিশ্রুতি নয়.</em>',
    'gurukul.lead': 'কথক একটি শাস্ত্রীয় পথ: লয়, ভাব, কথা। এতে জন্ম নিতে হয় না। এটি শুরু করতে হয়।',
    'trainer.body': 'কথক নর্তকী, বিদুষী শ্রীমতী সায়নী চাভদার শিষ্যা, এবং শ্রী নৃত্যদীক্ষালয়ের প্রধান কথক প্রশিক্ষক। তার পথ প্রথম ঘুঙুর থেকে মঞ্চে যায়, আর ফিরে আসে ক্লাসঘরে।',
    'invite.title': 'যেখানে আছেন,<br><em>সেখান থেকেই শুরু করুন।</em>',
    'invite.lead': 'অভিজ্ঞতা নয়। শর্টকাট নয়। একজন গুরু, একটি মেঝে, আর পুনরাবৃত্তির ইচ্ছা।',
    'invite.call': 'কল করুন',
    'invite.note': 'ক্লাস · পরিবেশনা · কর্মশালা',
    'footer.line': 'ঘুঙুর · গুরু · রিয়াজ · মঞ্চ'
  }
};

Object.entries(pathCopy).forEach(([lang, entries]) => {
  Object.assign(translations[lang], entries);
});

let currentLang = 'en';

function t(key, vars = {}) {
  const dictionary = translations[currentLang] || translations.en;
  let value = dictionary[key] ?? translations.en[key] ?? key;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.replaceAll(`{${name}}`, String(replacement));
  });
  return value;
}

const i18nBindings = [
  { sel: '.brand__text small', key: 'brand.sub' },
  { sel: '.site-nav a[href="#journey"]', key: 'nav.journey' },
  { sel: '.site-nav a[href="#gurukul"]', key: 'nav.gurukul' },
  { sel: '.site-nav a[href="#begin"]', key: 'nav.begin' },
  { sel: '.header-cta', key: 'nav.visit' },
  { sel: '.loader__label', key: 'loader.label' },
  { sel: '.loader__note', key: 'loader.note' },
  { sel: '.hero .eyebrow', key: 'hero.eyebrow', html: true },
  { sel: '.hero__title > span', key: 'hero.shri' },
  { sel: '.hero__dev', key: 'hero.dev' },
  { sel: '.hero__lead', key: 'hero.lead' },
  { sel: '.hero__actions a[href="#journey"]', key: 'hero.ctaJourney' },
  { sel: '.hero__actions a[href="#gurukul"]', key: 'hero.ctaGurukul' },
  { sel: '.hero__scroll', key: 'hero.scroll', html: true },
  { sel: '.hero__form', key: 'hero.form' },
  { sel: '.journey__meta span:nth-child(1)', key: 'journey.meta1' },
  { sel: '.journey__meta span:nth-child(2)', key: 'journey.meta2' },
  { sel: '.journey__skip', key: 'journey.skip' },
  { sel: '.meet__caption span:nth-child(1)', key: 'meet.caption1' },
  { sel: '.meet__caption span:nth-child(2)', key: 'meet.caption2' },
  { sel: '.meet__copy .eyebrow', key: 'meet.role' },
  { sel: '.meet__lead', key: 'meet.lead' },
  { sel: '.meet__lineage', key: 'meet.lineage', html: true },
  { sel: '.meet__contact-label', key: 'meet.contact' },
  { sel: '.trainer-card__role', key: 'trainer.role' },
  { sel: '.trainer-card p', key: 'trainer.body' },
  { sel: '.section-head .eyebrow', key: 'gurukul.eyebrow' },
  { sel: '.section-head h2', key: 'gurukul.title', html: true },
  { sel: '.gurukul__copy .lead', key: 'gurukul.lead', html: true },
  { sel: '.gurukul__copy p:nth-of-type(2)', key: 'gurukul.body1' },
  { sel: '.gurukul__copy p:nth-of-type(3)', key: 'gurukul.body2' },
  { sel: '.pillar:nth-child(1) p', key: 'pillar.1' },
  { sel: '.pillar:nth-child(2) p', key: 'pillar.2' },
  { sel: '.pillar:nth-child(3) p', key: 'pillar.3' },
  { sel: '.classes .eyebrow', key: 'classes.eyebrow' },
  { sel: '.classes__head h2', key: 'classes.title', html: true },
  { sel: '.class-card:nth-child(1) h3', key: 'classes.1.title' },
  { sel: '.class-card:nth-child(1) p', key: 'classes.1.body' },
  { sel: '.class-card:nth-child(2) h3', key: 'classes.2.title' },
  { sel: '.class-card:nth-child(2) p', key: 'classes.2.body' },
  { sel: '.class-card:nth-child(3) h3', key: 'classes.3.title' },
  { sel: '.class-card:nth-child(3) p', key: 'classes.3.body' },
  { sel: '.classes__note', key: 'classes.note', html: true },
  { sel: '.centres .eyebrow', key: 'centres.eyebrow' },
  { sel: '.centres__head h2', key: 'centres.title', html: true },
  { sel: '.centre-card--main .centre-card__badge', key: 'centres.main' },
  { sel: '.centre-card--main h3', key: 'centres.1.name' },
  { sel: '.centre-card--main p', key: 'centres.1.sub' },
  { sel: '.centre-card:not(.centre-card--main) .centre-card__badge', key: 'centres.branch' },
  { sel: '.centre-card:nth-child(2) h3', key: 'centres.2.name' },
  { sel: '.centre-card:nth-child(3) h3', key: 'centres.3.name' },
  { sel: '.centre-card__link', key: 'centres.directions' },
  { sel: '.centres__note', key: 'centres.note', html: true },
  { sel: '.quote blockquote p', key: 'quote.text', html: true },
  { sel: '.quote blockquote footer', key: 'quote.footer' },
  { sel: '.quote__eyebrow', key: 'quote.eyebrow' },
  { sel: '.quote__note', key: 'quote.note' },
  { sel: '.quote .text-link', key: 'quote.cta' },
  { sel: '.invitation .eyebrow', key: 'invite.eyebrow', html: true },
  { sel: '.invitation h2', key: 'invite.title', html: true },
  { sel: '.invitation__lead', key: 'invite.lead' },
  { sel: '.invitation__facebook', key: 'invite.cta' },
  { sel: '.invitation__call', key: 'invite.call' },
  { sel: '.invitation__note', key: 'invite.note' },
  { sel: '.site-footer__line', key: 'footer.line' },
  { sel: '.site-footer .text-link', key: 'footer.top' },
  { sel: '.site-footer__bottom span:last-child', key: 'footer.made' }
];

for (let i = 1; i <= 7; i += 1) {
  i18nBindings.push(
    { sel: `[data-scene="${i - 1}"] h2`, key: `story.${i}.title`, html: true },
    { sel: `[data-scene="${i - 1}"] p`, key: `story.${i}.body` },
    { sel: `[data-scene="${i - 1}"] .scene__bol`, key: `story.${i}.bol` }
  );
}

function applyLanguage(lang) {
  if (!translations[lang]) lang = 'en';
  currentLang = lang;
  document.documentElement.lang = lang;
  document.title = t('meta.title');

  i18nBindings.forEach(({ sel, key, html }) => {
    document.querySelectorAll(sel).forEach((element) => {
      const value = t(key);
      if (html) element.innerHTML = toHTML(value);
      else element.textContent = value;
    });
  });

  document.querySelectorAll('[data-lang]').forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  try {
    localStorage.setItem('snd-lang', lang);
  } catch (error) {
    /* file:// or privacy mode: keep the switch for this page only */
  }
}

let savedLang = 'en';
try {
  savedLang = localStorage.getItem('snd-lang') || 'en';
} catch (error) {
  savedLang = 'en';
}

applyLanguage(savedLang);

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

/* ---------------------------------------------------------
   Taal loader
   --------------------------------------------------------- */

const taals = [
  { name: 'Teentaal', matras: 16, bols: 'dha dhin dhin dha · dha dhin dhin dha' },
  { name: 'Jhaptaal', matras: 10, bols: 'dhi na dhi dhi na · ti na dhi dhi na' },
  { name: 'Ektaal', matras: 12, bols: 'dhin dhin dha ge · ti ra ki ta · tu na ka ta' },
  { name: 'Chautaal', matras: 12, bols: 'dha dha din ta · kit dha din ta · tete kata gadi gene' },
  { name: 'Dadra', matras: 6, bols: 'dha dhi na · dha tu na' },
  { name: 'Keherwa', matras: 8, bols: 'dha ge na ti · na ka dhi na' },
  { name: 'Rupak', matras: 7, bols: 'tin tin na · dhin na dhin na' },
  { name: 'Jhumar', matras: 14, bols: 'dhin na ta · tete kata gadi gene' }
];

const loader = document.getElementById('loader');
const loaderTaal = document.getElementById('loaderTaal');
const loaderBols = document.getElementById('loaderBols');
const loaderMatra = document.getElementById('loaderMatra');

let taalIndex = Math.floor(Math.random() * taals.length);
let currentTaal = taals[taalIndex];
let taalTimer = null;

function showTaal() {
  currentTaal = taals[taalIndex % taals.length];
  loaderTaal.textContent = currentTaal.name;
  loaderBols.textContent = currentTaal.bols;
  loaderMatra.textContent = t('loader.matras', { n: currentTaal.matras });
  taalIndex += 1;
}

function finishLoading() {
  if (!loader || loader.classList.contains('is-done')) return;
  window.clearInterval(taalTimer);
  loader.classList.add('is-done');
  document.body.classList.remove('is-loading');
  window.setTimeout(() => loader.remove(), 1000);
}

if (loader) {
  showTaal();
  if (!reduceMotion) {
    taalTimer = window.setInterval(showTaal, 640);
  }

  const minimumTime = new Promise((resolve) => window.setTimeout(resolve, reduceMotion ? 150 : 2650));
  const pageReady = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });

  Promise.all([minimumTime, pageReady]).then(finishLoading);
}

/* ---------------------------------------------------------
   Pointer
   --------------------------------------------------------- */

const cursor = document.getElementById('cursor');

if (cursor && window.matchMedia('(pointer: fine)').matches) {
  document.body.classList.add('has-custom-cursor');

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;
  let ringX = pointerX;
  let ringY = pointerY;

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursor.style.setProperty('--x', `${pointerX}px`);
    cursor.style.setProperty('--y', `${pointerY}px`);
  }, { passive: true });

  window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));

  document.addEventListener('pointerover', (event) => {
    if (event.target.closest('a, button, [role="button"], input, select, textarea, .dancer--main, .anklet, .stage, .finding')) {
      cursor.classList.add('is-hover');
    }
  });

  document.addEventListener('pointerout', (event) => {
    if (event.target.closest('a, button, [role="button"], input, select, textarea, .dancer--main, .anklet, .stage, .finding')) {
      cursor.classList.remove('is-hover');
    }
  });

  document.documentElement.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  document.documentElement.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });

  function followPointer() {
    ringX += (pointerX - ringX) * .16;
    ringY += (pointerY - ringY) * .16;
    cursor.style.setProperty('--rx', `${ringX}px`);
    cursor.style.setProperty('--ry', `${ringY}px`);
    window.requestAnimationFrame(followPointer);
  }

  followPointer();
}

/* ---------------------------------------------------------
   Generated ornaments
   --------------------------------------------------------- */

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

document.querySelectorAll('[data-particles]').forEach((host) => {
  const count = Number(host.dataset.particles) || 12;
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'hero__particle';
    particle.style.setProperty('--x', `${randomBetween(4, 96).toFixed(1)}%`);
    particle.style.setProperty('--y', `${randomBetween(8, 92).toFixed(1)}%`);
    particle.style.setProperty('--size', `${randomBetween(1.5, 3.5).toFixed(1)}px`);
    particle.style.setProperty('--dur', `${randomBetween(4.5, 10).toFixed(1)}s`);
    particle.style.setProperty('--delay', `${randomBetween(-8, 0).toFixed(1)}s`);
    host.appendChild(particle);
  }
});

document.querySelectorAll('[data-bells]').forEach((host) => {
  const count = Number(host.dataset.bells) || 20;
  for (let i = 0; i < count; i += 1) {
    const bell = document.createElement('span');
    bell.className = 'bell';
    bell.style.setProperty('--x', `${randomBetween(2, 96).toFixed(1)}%`);
    bell.style.setProperty('--s', randomBetween(.45, 1.4).toFixed(2));
    bell.style.setProperty('--dur', `${randomBetween(3.4, 7.4).toFixed(2)}s`);
    bell.style.setProperty('--delay', `${randomBetween(-7, 0).toFixed(2)}s`);
    bell.style.setProperty('--drift', `${randomBetween(-70, 70).toFixed(0)}px`);
    bell.style.setProperty('--rot', `${randomBetween(-80, 80).toFixed(0)}deg`);
    bell.style.setProperty('--opacity', randomBetween(.35, .9).toFixed(2));
    bell.innerHTML = toHTML('<svg viewBox="0 0 64 44" aria-hidden="true"><use href="#ghungroo-string"></use></svg>');
    host.appendChild(bell);
  }
});

document.querySelectorAll('[data-anklet-bells]').forEach((host) => {
  const count = Number(host.dataset.ankletBells) || 28;
  for (let i = 0; i < count; i += 1) {
    const bell = document.createElement('span');
    bell.className = 'anklet__bell';
    bell.style.setProperty('--i', i);
    bell.style.setProperty('--a', `${((360 / count) * i).toFixed(2)}deg`);
    bell.innerHTML = toHTML('<svg viewBox="0 0 24 32" aria-hidden="true"><use href="#ghungroo"></use></svg>');
    host.appendChild(bell);
  }
});

/* ---------------------------------------------------------
   Header, menu, journey
   --------------------------------------------------------- */

const header = document.getElementById('siteHeader');
const scrollLogo = document.getElementById('scrollLogo');
const menuButton = document.getElementById('menuButton');
const siteNav = document.getElementById('siteNav');
const journey = document.querySelector('.journey');
const scenes = Array.from(document.querySelectorAll('.scene'));
const progressTicks = Array.from(document.querySelectorAll('.journey__progress span'));
let lastScrollY = window.scrollY;
let scrollQueued = false;

function updateOnScroll() {
  const y = Math.max(0, window.scrollY);
  header.classList.toggle('is-scrolled', y > 32);

  const rect = journey ? journey.getBoundingClientRect() : null;
  const inStory = !!rect && rect.top <= 0 && rect.bottom >= window.innerHeight;

  if (!document.body.classList.contains('menu-open')) {
    const goingDown = y > lastScrollY + 6 && y > 140;
    const goingUp = y < lastScrollY - 6 || y <= 80;

    if (inStory && goingDown) {
      header.classList.add('is-hidden');
      if (scrollLogo) {
        scrollLogo.classList.add('is-visible');
        scrollLogo.removeAttribute('inert');
      }
    } else if (!inStory || goingUp) {
      header.classList.remove('is-hidden');
      if (scrollLogo) {
        scrollLogo.classList.remove('is-visible');
        scrollLogo.setAttribute('inert', '');
      }
    }
  }
  lastScrollY = y;

  if (journey && scenes.length) {
    const travel = journey.offsetHeight - window.innerHeight;
    const passed = Math.min(Math.max(-rect.top, 0), Math.max(travel, 1));
    const progress = travel > 0 ? passed / travel : 0;
    const current = Math.min(scenes.length - 1, Math.floor(progress * scenes.length));
    const local = Math.min(1, Math.max(0, progress * scenes.length - current));

    scenes.forEach((scene, index) => {
      const active = index === current;
      scene.classList.toggle('is-active', active);
      scene.setAttribute('aria-hidden', active ? 'false' : 'true');
      if (active) scene.style.setProperty('--local', local.toFixed(3));
    });

    progressTicks.forEach((tick, index) => {
      tick.classList.toggle('is-active', index <= current);
    });

  }

  scrollQueued = false;
}

function requestScrollUpdate() {
  if (scrollQueued) return;
  scrollQueued = true;
  window.requestAnimationFrame(updateOnScroll);
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate);
updateOnScroll();

function closeMenu() {
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}

if (menuButton) {
  menuButton.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

/* ---------------------------------------------------------
   Section reveals
   --------------------------------------------------------- */

const revealItems = Array.from(document.querySelectorAll('.reveal'));

if (!reduceMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* ---------------------------------------------------------
   Portrait fallback
   --------------------------------------------------------- */

document.querySelectorAll('[data-fallback-image]').forEach((image) => {
  const markMissing = () => image.classList.add('is-missing');
  image.addEventListener('error', markMissing, { once: true });
  if (image.complete && image.naturalWidth === 0) markMissing();
});

/* ---------------------------------------------------------
   Browser deterrents (casual protection only)
   --------------------------------------------------------- */

const blockedCombo = (event) => {
  const key = event.key.toLowerCase();
  if (event.key === 'F12') return true;
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && ['i', 'j', 'c'].includes(key)) return true;
  if ((event.ctrlKey || event.metaKey) && key === 'u') return true;
  if (event.metaKey && event.altKey && ['i', 'j', 'c', 'u'].includes(key)) return true;
  return false;
};

document.addEventListener('keydown', (event) => {
  if (blockedCombo(event)) {
    event.preventDefault();
    event.stopPropagation();
  }
}, true);

document.addEventListener('contextmenu', (event) => {
  event.preventDefault();
});

document.addEventListener('dragstart', (event) => {
  if (event.target instanceof Element && event.target.closest('img')) {
    event.preventDefault();
  }
});

/* ---------------------------------------------------------
   Housekeeping
   --------------------------------------------------------- */

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
