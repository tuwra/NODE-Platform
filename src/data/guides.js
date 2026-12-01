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
    body: `المهارة تعلّم Claude يسوي شغلة معيّنة بطريقتك. هذي الخطوات من تطبيق Claude على الكمبيوتر (نفس الشي على المتصفح).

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
بعض المستودعات على GitHub مجهّزة كـ«سوق» (marketplace) فيه مجموعات مهارات. مثال: مستودع Anthropic الرسمي anthropics/skills.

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
    body: `Codex (من OpenAI) يدعم المهارات في Codex CLI وإضافة محرر الأكواد وتطبيق Codex. والمهارة نفس الشكل: مجلد فيه SKILL.md.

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
]; // end of guides list
