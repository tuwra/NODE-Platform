// Built-in how-to guides (كيفيات) shown on the How-tos page. // short text guides that ship with the site
// Each guide body uses a tiny format: "## " = heading, "1. " = step, "- " = point, ``` = code block. // explains the body format
// Admins can add more guides from the dashboard (Content > How-tos); those show after these. // where new guides come from

export const GUIDES = [ // list of all built-in guides
  { // guide 1 starts
    id: "what-are-skills", // unique id used in the page link
    cat: "Claude", // category label shown on the card
    minutes: 3, // estimated reading time in minutes
    title_ar: "وش هي المهارات (Skills)؟", // Arabic title
    title_en: "What are Skills?", // English title
    excerpt: "قبل ما تضيف مهارة، افهم وش هي: مجلد فيه ملف تعليمات يعلّم الذكاء الاصطناعي يسوي شغلة معيّنة بطريقتك.", // short summary on the card
    body: `المهارة (Skill) مجلد فيه ملف اسمه SKILL.md. هذا الملف يشرح للذكاء الاصطناعي متى يستخدم المهارة وكيف يسوي الشغلة خطوة بخطوة.

## وش داخل المجلد؟
- ملف SKILL.md (إلزامي): فيه اسم المهارة ووصفها والتعليمات.
- مجلد scripts (اختياري): أكواد تشغّلها المهارة.
- مجلد references (اختياري): ملفات ومراجع إضافية.

## شكل ملف SKILL.md
\`\`\`
---
name: my-skill
description: Use this skill when the user asks to ...
---

# My skill
Step-by-step instructions go here.
\`\`\`

## ليش الوصف مهم؟
الذكاء الاصطناعي ما يقرأ كل المهارات كاملة. يشوف الاسم والوصف بس، وإذا حس إن طلبك يناسب الوصف، يفتح الملف ويطبّق التعليمات. فاكتب الوصف واضح: متى تُستخدم المهارة.

## وين تشتغل؟
نفس الفكرة تشتغل في Claude وفي Codex، لأن الاثنين يمشون على معيار المهارات المفتوح (Agent Skills).`, // full guide text
  }, // guide 1 ends
  { // guide 2 starts
    id: "add-skills-claude", // unique id
    cat: "Claude", // category
    minutes: 4, // reading time
    title_ar: "كيف تضيف مهارات لـ Claude", // Arabic title
    title_en: "How to add Skills to Claude", // English title
    excerpt: "فعّل المهارات الجاهزة أو ارفع مهارتك الخاصة في تطبيق Claude من الإعدادات، بدون أي برمجة.", // summary
    body: `المهارة تعلّم Claude يسوي شغلة معيّنة بطريقتك. هذي الخطوات من تطبيق Claude على الكمبيوتر، ونفس الشي على المتصفح في [claude.ai](https://claude.ai). تحميل التطبيق: [claude.com/download](https://claude.com/download).

## ١. افتح الإعدادات
1. اضغط على اسمك تحت في الزاوية.
2. اختر Settings. أو اختصرها بـ Cmd + فاصلة على الماك.
![اضغط اسمك ثم Settings](/guides/skills-1-settings.png)

## ٢. فعّل إنشاء الملفات
المهارات تحتاج هذا الخيار شغّال، لأنها تشتغل داخل بيئة تشغيل الأكواد.
3. من القائمة اختر Capabilities.
4. شغّل خيار Create and edit files (في النسخ القديمة اسمه Code execution and file creation).
![Capabilities ثم شغّل Create and edit files](/guides/skills-2-capabilities.png)

## ٣. افتح المهارات
5. من نفس القائمة اختر Plugins.
6. اضغط تبويب Skills فوق، بتشوف كل مهاراتك وتقدر تشغّلها أو توقفها.
![Plugins ثم تبويب Skills](/guides/skills-3-plugins.png)

## ٤. أضف مهارتك الخاصة
7. جهّز مجلد المهارة وفيه ملف SKILL.md، واضغطه كملف ZIP.
8. في صفحة المهارات، اضغط زر إضافة مهارة واختر Upload a skill.
9. ارفع ملف الـ ZIP، والمهارة بتطلع في قائمتك.

## كيف أستخدمها؟
ما تحتاج تناديها. اطلب طلبك عادي، وClaude يختار المهارة المناسبة لحاله. مثلًا: «سوّ لي عرض PowerPoint عن نتائج الربع الثالث».

## معلومة إضافية
المهارات اللي فعّلتها في حسابك تشتغل بعد في Claude Code إذا سجلت دخول بنفس الحساب.

## انتبه
لا ترفع مهارة من مصدر ما تثق فيه. المهارة تقدر تشغّل أكواد، فاقرأ ملفاتها قبل.`, // full guide text
  }, // guide 2 ends
  { // guide 3 starts
    id: "github-skills-claude-code", // unique id
    cat: "Claude Code", // category
    minutes: 5, // reading time
    title_ar: "كيف تضيف مهارات من GitHub لـ Claude Code", // Arabic title
    title_en: "How to add Skills from GitHub to Claude Code", // English title
    excerpt: "أسهل طريقة: تعطي Claude Code رابط الريبو وهو يثبّت المهارة لك. ومعها ثلاث طرق ثانية لو تبي تسويها بنفسك.", // summary
    body: `## الطريقة الأسهل: خلّ Claude يثبّتها لك
ما تحتاج تحفظ أوامر. تعطي Claude Code رابط الريبو، وهو يحمّل المهارة ويحطها في مكانها الصح.

الطرفية (Terminal) برنامج في جهازك تكتب فيه أوامر بدل ما تضغط أزرار. وClaude Code هو Claude لكن يشتغل داخل الطرفية، ويقدر يشغّل الأوامر عنك.

1. افتح الطرفية: في الماك اضغط Cmd + Space واكتب Terminal.
2. اكتب claude واضغط Enter (لازم يكون Claude Code مثبّت عندك).
3. الصق طلب زي هذا، وحط رابط الريبو حقك:
\`\`\`
ثبّت لي المهارة اللي في هذا الريبو كمهارة شخصية:
https://github.com/OWNER/REPO
\`\`\`
4. Claude بيطلب إذنك قبل ما يشغّل أوامر مثل git clone (تحميل الريبو) وcp (نسخ الملفات). اقرأ الأمر ووافق.
5. بيحط المهارة في مجلد ~/.claude/skills/ عشان تشتغل في كل مشاريعك.
6. اكتب /skills وتأكد إنها طلعت. إذا ما طلعت، اطلع بـ /exit وافتح claude من جديد.

## الطريقة الثانية: سوق الإضافات
بعض المستودعات على [GitHub](https://github.com) مجهّزة كـ«سوق» (marketplace) فيه مجموعات مهارات. مثال: مستودع Anthropic الرسمي [anthropics/skills](https://github.com/anthropics/skills).

1. افتح Claude Code في الطرفية بكتابة claude.
2. أضف السوق:
\`\`\`
/plugin marketplace add anthropics/skills
\`\`\`
3. ثبّت مجموعة المهارات اللي تبيها:
\`\`\`
/plugin install document-skills@anthropic-agent-skills
\`\`\`
4. أو اكتب /plugin بس، واختر من القائمة بنفسك.

## الطريقة الثالثة: نسخ المجلد يدويًا
تنفع لأي مهارة على GitHub حتى لو المستودع مو سوق.

1. نزّل المستودع:
\`\`\`
git clone https://github.com/OWNER/REPO.git
\`\`\`
2. انسخ مجلد المهارة (اللي فيه SKILL.md) إلى أحد المكانين:
- ~/.claude/skills/ عشان تشتغل في كل مشاريعك.
- .claude/skills/ داخل مشروع معيّن عشان تشتغل فيه بس.
3. مثال:
\`\`\`
cp -r REPO/skills/my-skill ~/.claude/skills/
\`\`\`

## الطريقة الرابعة: أداة skills
فيه أداة مجتمعية تنزّل المهارة وتحطها في مكانها بأمر واحد:
\`\`\`
npx skills add OWNER/REPO
\`\`\`

## تأكد إنها اشتغلت
اكتب /skills داخل Claude Code، وبتشوف المهارات المثبتة.

## انتبه
ثبّت من مستودعات تثق فيها، واقرأ ملف SKILL.md وأي أكواد معه قبل التثبيت.`, // full guide text
  }, // guide 3 ends
  { // guide 4 starts
    id: "github-skills-codex", // unique id
    cat: "Codex", // category
    minutes: 4, // reading time
    title_ar: "كيف تضيف مهارات من GitHub لـ Codex", // Arabic title
    title_en: "How to add Skills from GitHub to Codex", // English title
    excerpt: "أسهل طريقة: تعطي Codex رابط الريبو مع skill-installer وهو يثبّتها لك. أو انسخ المجلد بنفسك.", // summary
    body: `Codex (من [OpenAI](https://openai.com/codex)) يدعم المهارات في Codex CLI وإضافة محرر الأكواد وتطبيق Codex. والمهارة نفس الشكل: مجلد فيه SKILL.md.

## الطريقة الأسهل: خلّ Codex يثبّتها لك
Codex فيه مهارة جاهزة اسمها skill-installer، تعطيها رابط الريبو وهي تحمّل المهارة وتحطها في مكانها.

1. افتح Codex في الطرفية بكتابة codex، أو افتح تطبيق Codex.
2. اكتب طلب زي هذا، وحط رابط الريبو حقك:
\`\`\`
$skill-installer ثبّت المهارة اللي في هذا الريبو:
https://github.com/OWNER/REPO
\`\`\`
3. وافق على الأوامر اللي يطلب إذنك فيها.
4. اكتب /skills وتأكد إنها طلعت.

## الطريقة الثانية: نسخ المجلد
1. نزّل المستودع من GitHub:
\`\`\`
git clone https://github.com/OWNER/REPO.git
\`\`\`
2. انسخ مجلد المهارة إلى أحد المكانين:
- ~/.agents/skills/ عشان تشتغل في كل مشاريعك.
- .agents/skills/ داخل مشروعك عشان تشتغل فيه بس.
3. مثال:
\`\`\`
mkdir -p ~/.agents/skills
cp -r REPO/skills/my-skill ~/.agents/skills/
\`\`\`

## الطريقة الثالثة: من قائمة المهارات الجاهزة
لو المهارة من القائمة الرسمية، اكتب اسمها بس بعد skill-installer:
\`\`\`
$skill-installer linear
\`\`\`

## كيف تستخدمها؟
- اكتب /skills عشان تشوف المهارات وتختار.
- أو اكتب $ وبعدها اسم المهارة، مثل $my-skill.
- وCodex ممكن يختار المهارة لحاله إذا طلبك يناسب وصفها.

## ما طلعت المهارة؟
Codex يكتشف المهارات الجديدة تلقائيًا. إذا ما طلعت، سكّر Codex وافتحه من جديد.

## نصيحة
المهارة اللي كتبتها لـ Claude تقدر تستخدمها في Codex، بس انسخ نفس المجلد للمكان الصح.`, // full guide text
  }, // guide 4 ends
  { // guide 5 starts
    id: "notebooklm-podcast", // unique id
    cat: "Google", // category
    minutes: 7, // reading time
    title_ar: "كيف تحوّل ملفاتك إلى ملخص وبودكاست بـ Gemini Notebook", // Arabic title
    title_en: "How to turn your files into a summary and podcast with Gemini Notebook", // English title
    excerpt: "ارفع ملفات المذاكرة أو أي مستند، وGemini Notebook (NotebookLM سابقًا) يلخّصها ويجاوب على أسئلتك ويسوي منها بودكاست تسمعه.", // summary
    body: `Gemini Notebook (كان اسمها قبل NotebookLM) أداة مجانية من Google. الفرق بينها وبين أي محادثة ذكاء اصطناعي: تجاوب من الملفات اللي ترفعها أنت بس، فتصير خبيرة في مستنداتك، ومع كل جواب تقول لك من وين جابته.

الرابط: [notebook.google.com](https://notebook.google.com)

## وش تقدر تسوي فيها؟
- تلخّص كتاب أو محاضرة طويلة في نقاط.
- تسألها عن ملفاتك وتجاوبك مع المصدر.
- تسوي ملخص صوتي (بودكاست)، وفيديو، وخريطة ذهنية، وبطاقات مراجعة، واختبار.

## ١. سوّ دفتر جديد
الدفتر مثل ملف لموضوع واحد، تحط فيه كل مصادره.
1. افتح [notebook.google.com](https://notebook.google.com) وسجّل دخول بحساب Google، واضغط «دفتر ملاحظات جديد».
![اضغط «دفتر ملاحظات جديد»](/guides/nlm-1-new.png)

## ٢. أضف مصادرك
المصدر هو أي ملف أو رابط تبي الأداة تتعلم منه: PDF، أو مستندات Google، أو روابط مواقع، أو فيديوهات يوتيوب، أو نص تلصقه.
2. اضغط «إضافة مصادر» في قائمة المصادر اللي على اليمين.
3. ما عندك مصادر؟ اكتب الموضوع في «البحث في الويب عن مصادر جديدة»، وهي تدوّر لك وتضيف.
![«إضافة مصادر» أو البحث في الويب](/guides/nlm-2-add.png)
4. عشان تضيف رابط موقع أو يوتيوب، اختر «عناوين URL للمواقع الإلكترونية وYouTube».
5. الصق الرابط في الخانة. إذا أكثر من رابط، افصل بينها بمسافة أو سطر جديد.
6. اضغط «إدراج».
![الصق الرابط واضغط «إدراج»](/guides/nlm-3-url.png)

## ٣. شوف الملخص واسأل
7. المصدر بيطلع في قائمة المصادر. تقدر تضيف لين ٥٠ مصدر في الدفتر الواحد.
8. الأداة تكتب لك ملخص للمصادر تلقائيًا، وتحته أسئلة مقترحة تضغطها.
9. اكتب سؤالك في الخانة اللي تحت، مثل: «لخّص لي هذا المصدر في ٥ نقاط».
![المصدر والملخص وخانة السؤال](/guides/nlm-4-source.png)
10. كل جواب فيه أرقام صغيرة. اضغط أي رقم، ويوريك المكان اللي أخذ منه المعلومة في مصدرك.
11. على اليسار قائمة «استوديو»، فيها: ملخص صوتي، وملخص بالفيديو، ومجموعة شرائح، وخريطة ذهنية، وبطاقات تعليمية، وتقارير، ومخطط بياني، واختبار.
![الجواب مع الأرقام، وقائمة «استوديو»](/guides/nlm-5-answer.png)

## ٤. سوّ خريطة ذهنية
12. اضغط «خريطة ذهنية» في الاستوديو. تقدر تختار اللغة والمصادر وتكتب موضوع معيّن تركز عليه، ثم اضغط «الإنشاء الآن».
![اختر الإعدادات واضغط «الإنشاء الآن»](/guides/nlm-6-mindmap-create.png)
13. بتطلع لك خريطة فيها الأفكار الرئيسية، واضغط أي فرع عشان يتوسع.
![الخريطة الذهنية جاهزة](/guides/nlm-7-mindmap.png)

## ٥. سوّ ملخص صوتي (بودكاست)
14. اضغط «ملخص صوتي» في الاستوديو، وانتظر دقيقتين تقريبًا.
15. بيطلع لك حوار صوتي بين مقدّمين يشرحون مصادرك بأسلوب سوالف. تقدر تغيّر سرعة التشغيل، أو تحمّل الملف وتشاركه.
16. جرّب الوضع التفاعلي: تقاطع المقدّمين وتسألهم بصوتك وهم يردّون عليك.

## باقي أدوات الاستوديو
- ملخص بالفيديو: فيديو بشرائح وصوت يشرح المحتوى. متوفر في نسخة الموقع بس، مو في تطبيق الجوال.
- بطاقات تعليمية واختبار: تراجع وتختبر نفسك.
- تقارير: مستندات جاهزة، مثل دليل مذاكرة.
- المصادر ممكن تكون بالإنجليزي والشرح يطلع بالعربي، لأن الأداة تدعم أكثر من ٨٠ لغة.

## أفكار تستخدمها فيها
- قبل الاختبار: ارفع ملخصات المادة، واسمع الملخص الصوتي وأنت في الطريق.
- لمشروع بحث: ارفع المقالات، واطلب مقارنة بينها في جدول.
- لعرض تقديمي: سوّ خريطة ذهنية ترتّب فيها أفكارك.

## انتبه
الملخصات تعكس اللي في مصادرك بس، مو شرح كامل ومحايد للموضوع. فارجع للمصدر في المعلومات المهمة.`, // full guide text
  }, // guide 5 ends
  { // guide 6 starts
    id: "stitch-ui-design", // unique id
    cat: "Google", // category
    minutes: 3, // reading time
    title_ar: "كيف تصمم واجهة تطبيق من وصف بـ Stitch", // Arabic title
    title_en: "How to design an app screen from a description with Stitch", // English title
    excerpt: "اكتب وصف التطبيق اللي في بالك، وStitch من Google يطلّع لك تصميم الشاشات وكود الواجهة في دقايق.", // summary
    body: `Stitch تجربة من Google Labs تحوّل الوصف أو الرسمة إلى تصميم واجهة وكود جاهز.

## ١. ابدأ
1. افتح [stitch.withgoogle.com](https://stitch.withgoogle.com) وسجّل دخول بحساب Google.
2. اختر هل تبي تصمم تطبيق جوال أو موقع.

## ٢. اكتب وصف واضح
3. اكتب الوصف كأنه طلب لمصمم، مو كلمة بحث. مثال:
\`\`\`
تطبيق لتنظيم المذاكرة لطلاب الجامعة.
الشاشة الرئيسية فيها جدول اليوم، وزر لإضافة مهمة، وعدّاد ساعات المذاكرة.
الألوان هادية: كحلي وبيج.
\`\`\`
4. تقدر بعد ترفع صورة رسمة بيدك أو لقطة شاشة تبي شي يشبهها.

## ٣. عدّل بالمحادثة
5. بعد ما يطلع التصميم، اطلب تعديلات بكلامك: «خلّ الخلفية داكنة» أو «كبّر الأزرار».

## ٤. خذ الكود
6. اضغط View Code تشوف كود الواجهة (HTML وCSS)، أو استخدم Export.
7. تقدر بعد تنقل التصميم إلى Figma، أو ترسله لـ [Google AI Studio](https://aistudio.google.com) وتكمّله تطبيق شغّال.

## نصيحة
كل ما كان وصفك الأول أدق (مين المستخدم، وش الشاشات، وش الألوان)، قلّت التعديلات بعدين.`, // full guide text
  }, // guide 6 ends
  { // guide 7 starts
    id: "ai-studio-build-app", // unique id
    cat: "Google", // category
    minutes: 4, // reading time
    title_ar: "كيف تسوي تطبيق ذكاء اصطناعي من جملة وحدة بـ Google AI Studio", // Arabic title
    title_en: "How to build an AI app from one prompt in Google AI Studio", // English title
    excerpt: "في وضع Build تكتب فكرة التطبيق، وAI Studio يكتب الكود ويشغّله لك وتشوفه على طول، بدون مفاتيح ولا إعدادات.", // summary
    body: `Google AI Studio فيه وضع اسمه Build. تكتب فكرتك بكلامك، وهو يبني تطبيق كامل يستخدم ذكاء Gemini، وتشوف معاينة حية جنب المحادثة.

## ١. افتح وضع Build
1. افتح [aistudio.google.com](https://aistudio.google.com) وسجّل دخول بحساب Google.
2. اختر Build من القائمة.

## ٢. اكتب فكرتك
3. اكتب في الخانة وصف التطبيق. مثال:
\`\`\`
تطبيق ترفع فيه صورة طبخة، ويقترح لك اسمها ومكوناتها وطريقة تحضيرها.
\`\`\`
4. ما عندك فكرة؟ اضغط I'm Feeling Lucky ويقترح عليك فكرة.
5. شغّل الطلب، وبتشوف الملفات تنكتب والمعاينة تطلع على اليمين.

## ٣. طوّره
6. اطلب تعديلات في المحادثة: «أضف زر مشاركة» أو «غيّر الألوان».
7. تقدر تشوف الكود وتعدّله بنفسك من تبويب Code.

## ٤. خذه معك
8. حمّل الكود كملف ZIP، أو اربطه بـ GitHub.
9. أو ابدأ من تطبيق جاهز في المعرض (Gallery) واضغط Copy App وعدّل عليه.

## ليش هي مفيدة؟
تجرّب فكرتك في دقايق قبل ما تتعب عليها، وAI Studio يجهّز مفتاح Gemini لحاله، فما تحتاج تتعامل مع الإعدادات.`, // full guide text
  }, // guide 7 ends
  { // guide 8 starts
    id: "opal-mini-app", // unique id
    cat: "Google", // category
    minutes: 3, // reading time
    title_ar: "كيف تبني تطبيق صغير بدون برمجة بـ Opal", // Arabic title
    title_en: "How to build a mini app with no code using Opal", // English title
    excerpt: "Opal من Google يحوّل وصفك إلى تطبيق صغير يربط خطوات ذكاء اصطناعي ببعض، وتشاركه برابط.", // summary
    body: `Opal أداة تجريبية من Google Labs. تكتب وش تبي التطبيق يسوي، وهي ترسم لك «سير عمل» (workflow): خطوات مرتبة كل خطوة تسوي شغلة، وكلها بدون كود.

## ١. ابدأ
1. افتح [opal.withgoogle.com](https://opal.withgoogle.com) وسجّل دخول بحساب Google.
2. تقدر تتصفح التطبيقات الجاهزة في المعرض وتعدّل عليها، أو تبدأ من الصفر.

## ٢. صف تطبيقك
3. اكتب فكرتك. مثال:
\`\`\`
تطبيق آخذ منه رابط فيديو يوتيوب، ويطلع لي ملخص في ٥ نقاط بالعربي.
\`\`\`
4. Opal يبني الخطوات: مدخل (الرابط) ← خطوة ذكاء اصطناعي (التلخيص) ← مخرج (النص).

## ٣. جرّب وعدّل
5. اضغط Preview وجرّب التطبيق.
6. عدّل أي خطوة بالكلام، أو من المحرر المرئي مباشرة.

## ٤. شاركه
7. انشر التطبيق، وبيعطيك رابط يقدر أي أحد يستخدمه بحساب Google حقه.

## انتبه
Opal تجريبي، وانطلق أول في أمريكا بس. إذا ما فتح معك، يمكن لسا ما وصل لبلدك.`, // full guide text
  }, // guide 8 ends
  { // guide 9 starts
    id: "gemini-cli-terminal", // unique id
    cat: "Google", // category
    minutes: 4, // reading time
    title_ar: "كيف تثبّت Gemini CLI وتستخدمه في الطرفية مجانًا", // Arabic title
    title_en: "How to install and use Gemini CLI in the terminal for free", // English title
    excerpt: "Gemini CLI مساعد برمجة من Google يشتغل في الطرفية. تثبّته بأمر واحد وتسجل دخول بحساب Google.", // summary
    body: `Gemini CLI أداة مفتوحة المصدر من Google ([geminicli.com](https://geminicli.com)). تشتغل في الطرفية (Terminal)، وهي البرنامج اللي تكتب فيه أوامر بدل ما تضغط أزرار. تقدر تسأله عن كودك، أو تخليه يكتب ويعدّل ملفات.

## قبل ما تبدأ
لازم يكون عندك Node.js (نسخة ٢٠ أو أحدث). تتأكد بهذا الأمر:
\`\`\`
node --version
\`\`\`
إذا ما طلع رقم، نزّل Node.js من [nodejs.org](https://nodejs.org).

## ١. ثبّته
1. افتح الطرفية: في الماك Cmd + Space واكتب Terminal.
2. اكتب الأمر هذا:
\`\`\`
npm install -g @google/gemini-cli
\`\`\`
3. أو جرّبه بدون تثبيت:
\`\`\`
npx @google/gemini-cli
\`\`\`

## ٢. شغّله وسجّل دخول
4. اكتب gemini واضغط Enter.
5. لما يسألك عن طريقة الدخول، اختر Login with Google.
6. بيفتح لك المتصفح، سجّل دخول بحسابك، وارجع للطرفية.

## ٣. استخدمه
7. افتح الطرفية داخل مجلد مشروعك، وشغّل gemini.
8. اكتب طلبك بالعربي أو الإنجليزي، مثل: «اشرح لي وش يسوي هذا المشروع».
9. اكتب /help تشوف كل الأوامر.

## انتبه
قبل ما توافق على تعديل ملفاتك، اقرأ وش بيغيّر. واحتفظ بنسخة من مشروعك (مثلًا على GitHub).`, // full guide text
  }, // guide 9 ends
  { // guide 10 starts
    id: "claude-projects", // unique id
    cat: "Claude", // category
    minutes: 3, // reading time
    title_ar: "كيف تخلي Claude يتذكر ملفاتك بالمشاريع (Projects)", // Arabic title
    title_en: "How to make Claude remember your files with Projects", // English title
    excerpt: "بدل ما ترفع نفس الملفات كل مرة، سوّ مشروع في Claude وحط فيه ملفاتك وتعليماتك، وكل محادثة فيه تستخدمها.", // summary
    body: `المشروع (Project) مساحة خاصة في Claude لها ملفات وتعليمات ومحادثات خاصة فيها. أي ملف ترفعه للمشروع، Claude يستخدمه في كل محادثة داخله.

## ١. سوّ مشروع
1. من القائمة اللي على الجنب اختر Projects، أو افتح [claude.ai/projects](https://claude.ai/projects).
2. اضغط New Project، واكتب اسم المشروع.

## ٢. أضف ملفاتك
3. في صفحة المشروع، اضغط زر + في قسم الملفات (Knowledge).
4. ارفع ملفاتك: مستندات، أو ملفات نصية، أو كود.

## ٣. اكتب تعليمات المشروع
5. اضغط Set project instructions.
6. اكتب كيف تبي Claude يتصرف، مثل: «جاوب بالعربي، واشرح بأمثلة بسيطة».
7. احفظ، وClaude بيمشي عليها في كل محادثات المشروع.

## ٤. ابدأ المحادثة
8. ابدأ محادثة جديدة من داخل المشروع، واسأله عن ملفاتك مباشرة.

## أفكار تستخدمه فيها
- مشروع لكل مادة جامعية، فيه ملفات المحاضرات.
- مشروع لمبادرتك، فيه الخطة والهوية.
- مشروع لتطبيقك، فيه الكود والمتطلبات.

## معلومة
المشاريع متاحة لكل الحسابات، والحساب المجاني يقدر يسوي ٥ مشاريع بالكثير.`, // full guide text
  }, // guide 10 ends
  { // guide 11 starts
    id: "write-good-prompt", // unique id
    cat: "أساسيات", // category
    minutes: 3, // reading time
    title_ar: "كيف تكتب طلب واضح للذكاء الاصطناعي", // Arabic title
    title_en: "How to write a clear prompt for AI", // English title
    excerpt: "نفس الأداة تعطيك جواب ضعيف أو ممتاز حسب طريقة طلبك. ٥ أشياء تحطها في طلبك وتفرق معك.", // summary
    body: `الطلب (Prompt) هو الكلام اللي تكتبه للذكاء الاصطناعي. كل ما كان أوضح، كان الجواب أقرب للي تبيه. هذي ٥ أشياء تحطها:

## ١. السياق: مين أنت ووش الموقف
1. قل له وش خلفيتك. مثال: «أنا طالب ثاني ثانوي، وعندي عرض بكرة».

## ٢. المهمة: وش تبي بالضبط
2. استخدم فعل واضح: لخّص، اشرح، قارن، اكتب، صحّح.

## ٣. الشكل: كيف يطلع الجواب
3. حدد الطول والشكل: «في ٥ نقاط»، «جدول»، «فقرة وحدة».

## ٤. مثال: إذا عندك
4. إذا عندك نموذج تبي شي يشبهه، الصقه وقل: «على نفس الأسلوب».

## ٥. القيود: وش ما تبي
5. قل وش تتجنب: «بدون مصطلحات صعبة»، «لا تزيد عن ١٠٠ كلمة».

## قبل وبعد
طلب ضعيف:
\`\`\`
اشرح الذكاء الاصطناعي
\`\`\`
طلب أوضح:
\`\`\`
أنا طالب ثانوي وعندي عرض ٣ دقايق بكرة.
اشرح لي وش هو الذكاء الاصطناعي في ٥ نقاط بسيطة،
مع مثال من الحياة اليومية لكل نقطة، وبدون مصطلحات صعبة.
\`\`\`

## نصيحة
ما عجبك الجواب؟ لا تبدأ من جديد. قل له وش اللي ما عجبك بالضبط، وخله يعدّل.`, // full guide text
  }, // guide 11 ends
]; // end of guides list
