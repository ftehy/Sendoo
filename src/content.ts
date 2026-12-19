export type Lang = 'ar' | 'en';

export const brand = 'Sendoo';
export const waHref = 'https://wa.me/201060040222';
export const demoHref = 'https://sendoo.online/web/login?db=odoo';
export const phoneDisplay = '01060040222';
export const phoneIntl = '+20 106 004 0222';

export type WorkItem = { key: string; title: string; line: string };

export type Copy = {
    dir: 'rtl' | 'ltr';
    langLabel: string;
    nav: { services: string; sectors: string; process: string; why: string; faq: string };
    navCta: string;
    hero: {
        eyebrow: string;
        titleA: string;
        titleAccent: string;
        titleB: string;
        sub: string;
        primary: string;
        secondary: string;
        chips: string[];
        note: string;
        portraitAlt: string;
    };
    caps: { label: string; items: string[] };
    services: {
        eyebrow: string;
        title: string;
        intro: string;
        items: { tag: string; name: string; desc: string; points: string[] }[];
    };
    work: { eyebrow: string; title: string; intro: string; hint: string; items: WorkItem[]; prev: string; next: string };
    process: { eyebrow: string; title: string; intro: string; steps: { name: string; desc: string }[] };
    why: { eyebrow: string; title: string; items: { title: string; desc: string }[] };
    faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
    cta: { title: string; sub: string; button: string; alt: string };
    footer: { tagline: string; rights: string; lang: string; theme: string };
};

const workKeys = ['factory', 'pharmacy', 'warehouse', 'retail', 'workshop', 'restaurant', 'clinic', 'ops', 'trading'];

export const copy: Record<Lang, Copy> = {
    ar: {
        dir: 'rtl',
        langLabel: 'EN',
        nav: { services: 'الخدمات', sectors: 'القطاعات', process: 'منهجية العمل', why: 'لماذا Sendoo', faq: 'أسئلة' },
        navCta: 'واتساب',
        hero: {
            eyebrow: 'Odoo ERP',
            titleA: 'تنفيذ Odoo',
            titleAccent: 'وتخصيصه لشركتك',
            titleB: 'مبيعات ومخزون ومشتريات ومحاسبة على نظام واحد.',
            sub: 'بنبدأ من عملياتك: نراجع دورة البيع والشراء والمخزون، نضبط وحدات Odoo عليها، نرحّل بياناتك من Excel أو من نظامك الحالي، وندرّب كل دور على شاشته. تنفيذ على مراحل، ودعم بعد التشغيل، على Odoo Online أو على سيرفرات تملكها.',
            primary: 'كلّمنا على واتساب',
            secondary: 'شوف القطاعات',
            chips: ['Odoo Online', 'سيرفرات خاصة', 'تخصيص كامل'],
            note: 'شركة واحدة تمسك المشروع من التحليل للتشغيل',
            portraitAlt: 'موظف ثلاثي الأبعاد واقف بيفتح لابتوب Sendoo',
        },
        caps: {
            label: 'وحدات نغطيها',
            items: ['المبيعات', 'المشتريات', 'المخزون', 'المحاسبة', 'التصنيع', 'نقاط البيع', 'الموارد البشرية', 'المشاريع', 'التجارة الإلكترونية', 'الأصول', 'الصيانة', 'التقارير'],
        },
        services: {
            eyebrow: 'الخدمات',
            title: 'من التحليل للتشغيل، بمسار يناسب شركتك',
            intro: 'اختار المسار اللي يناسب حجم عملك وطريقة إدارتك للبيانات، وإحنا نمسك الباقي.',
            items: [
                {
                    tag: 'اشتراك مُدار',
                    name: 'Odoo Online',
                    desc: 'قاعدة بيانات خاصة على سحابة Odoo. نضبطها لك بالكامل، وOdoo بتتولى الاستضافة والتحديثات.',
                    points: ['إعداد كامل للوحدات', 'ترحيل بياناتك', 'تدريب فريقك'],
                },
                {
                    tag: 'تحكم كامل',
                    name: 'Odoo على سيرفراتك',
                    desc: 'نسخة Odoo كاملة على سيرفر تملكه أو على سحابة تختارها. البيانات والصلاحيات والنسخ الاحتياطي في إيدك.',
                    points: ['سيرفر خاص أو سحابة', 'وحدات مخصّصة بالكود', 'نسخ احتياطي وصلاحيات'],
                },
                {
                    tag: 'من الألف للياء',
                    name: 'تنفيذ وتخصيص',
                    desc: 'فريق واحد يمسك المشروع: تصميم العملية، تطوير الوحدات، التقارير، والربط مع الأنظمة اللي عندك.',
                    points: ['تحليل وتصميم', 'تطوير وربط', 'دعم بعد التشغيل'],
                },
            ],
        },
        work: {
            eyebrow: 'القطاعات',
            title: 'حلول لكل قطاع',
            intro: 'كل قطاع له تفاصيله: الوحدات والتقارير بتتبني على طريقة شغلك، مش العكس.',
            hint: 'اسحب الدايرة بإيدك، أو استخدم الأسهم',
            prev: 'السابق',
            next: 'التالي',
            items: [
                { key: 'factory', title: 'مصانع', line: 'تصنيع وقوائم مواد وتكلفة إنتاج' },
                { key: 'pharmacy', title: 'صيدليات', line: 'نقاط بيع وصلاحية أدوية ومخزون' },
                { key: 'warehouse', title: 'مخازن وتوزيع', line: 'باركود وجرد ومسارات تسليم' },
                { key: 'retail', title: 'تجزئة', line: 'كاشير وعروض وربط المتجر' },
                { key: 'workshop', title: 'ورش ومصانع صغيرة', line: 'أوامر تشغيل ومتابعة إنتاج' },
                { key: 'restaurant', title: 'مطاعم', line: 'طلبات ومطبخ وتكلفة أصناف' },
                { key: 'clinic', title: 'عيادات', line: 'مواعيد وملفات وفواتير' },
                { key: 'ops', title: 'مكاتب تشغيل', line: 'تقارير لحظية وقرار أسرع' },
                { key: 'trading', title: 'شركات جملة', line: 'أسعار وعروض وتحصيل' },
            ],
        },
        process: {
            eyebrow: 'منهجية العمل',
            title: 'خمس خطوات، من غير مفاجآت',
            intro: 'كل مرحلة بتسلمك حاجة تشوفها، قبل ما نبدأ اللي بعدها.',
            steps: [
                { name: 'اكتشاف', desc: 'جلسة نفهم فيها شغلك: الفروع، الأدوار، والعمليات اللي بتتكرر كل يوم.' },
                { name: 'تصميم', desc: 'نرسم الحل على Odoo: الوحدات، الصلاحيات، والتقارير المطلوبة.' },
                { name: 'تنفيذ', desc: 'نضبط الوحدات، نطوّر اللي محتاج كود، ونربط الأنظمة التانية.' },
                { name: 'ترحيل وتدريب', desc: 'ننقل بياناتك، نختبر مع فريقك، وندرّب كل دور على شغله.' },
                { name: 'تشغيل ودعم', desc: 'نطلق النظام، ونتابع معاك بعد التشغيل.' },
            ],
        },
        why: {
            eyebrow: 'لماذا Sendoo',
            title: 'شغل هندسي، مش تركيب نظام',
            items: [
                { title: 'شريك واحد', desc: 'مسؤول واحد عن المشروع من أول يوم، مش عدة أطراف بتتنقل بينهم.' },
                { title: 'على مقاس عملك', desc: 'بنبدأ من عمليتك، وبعدين نظبط النظام عليها.' },
                { title: 'عربي وإنجليزي', desc: 'واجهة وتقارير ودعم باللغتين، من أول يوم.' },
                { title: 'قناة مباشرة', desc: 'واتساب على طول، من غير تذاكر بتلف بين الإدارات.' },
            ],
        },
        faq: {
            eyebrow: 'أسئلة',
            title: 'اللي بيتسأل قبل ما نبدأ',
            items: [
                {
                    q: 'إيه الفرق بين Odoo Online وسيرفر خاص؟',
                    a: 'Odoo Online قاعدة بيانات مُدارة على سحابة Odoo: بداية أسرع وتحديثات تلقائية، لكنها لا تقبل وحدات مخصّصة بالكود. السيرفر الخاص يسمح بوحدات مخصّصة وتحكم كامل في البيانات والنسخ الاحتياطي.',
                },
                {
                    q: 'ينفع أخصّص على Odoo Online؟',
                    a: 'التخصيص بدون كود مخصّص نعم: الحقول، النماذج، التقارير، والأتمتة. لو محتاج وحدات بالكود، المسار هو سيرفر خاص.',
                },
                {
                    q: 'التنفيذ بياخد وقت قد إيه؟',
                    a: 'بيختلف حسب عدد الوحدات والفروع وحجم البيانات. بنحدد المدة في خطة بعد جلسة التحليل، ومقسمة على مراحل تشوف فيها نتيجة كل مرحلة.',
                },
                {
                    q: 'وبعد التشغيل؟',
                    a: 'دعم ومتابعة، تحسينات على ما يظهر في التشغيل الفعلي، وتدريب لأي عضو جديد في فريقك.',
                },
            ],
        },
        cta: {
            title: 'خلّي نظامك يشتغل معاك.',
            sub: 'ابعتلنا على واتساب وقولنا على شركتك وعدد الفروع، وهنبدأ بجلسة تحليل.',
            button: 'افتح واتساب',
            alt: 'أو كلّمنا على',
        },
        footer: { tagline: 'تنفيذ وتخصيص Odoo', rights: '© 2026 Sendoo', lang: 'اللغة', theme: 'الوضع' },
    },
    en: {
        dir: 'ltr',
        langLabel: 'ع',
        nav: { services: 'Services', sectors: 'Sectors', process: 'Process', why: 'Why Sendoo', faq: 'FAQ' },
        navCta: 'WhatsApp',
        hero: {
            eyebrow: 'Odoo ERP',
            titleA: 'Odoo implementation',
            titleAccent: 'and customization',
            titleB: 'Sales, stock, purchasing and accounting on one system.',
            sub: 'We start from how you operate: we map your sales, purchasing and stock cycles, configure the Odoo modules to match, migrate the data you keep in Excel or in your current system, and train each role on its own screens. Delivered in stages, with support after go-live, on Odoo Online or on servers you own.',
            primary: 'Message us on WhatsApp',
            secondary: 'See the sectors',
            chips: ['Odoo Online', 'Own servers', 'Full customization'],
            note: 'One team owns the project from analysis to go-live',
            portraitAlt: 'A 3D character standing and opening a Sendoo laptop',
        },
        caps: {
            label: 'Modules we cover',
            items: ['Sales', 'Purchase', 'Inventory', 'Accounting', 'Manufacturing', 'Point of Sale', 'HR', 'Projects', 'eCommerce', 'Assets', 'Maintenance', 'Reporting'],
        },
        services: {
            eyebrow: 'Services',
            title: 'From analysis to go-live, on the path that fits',
            intro: 'Pick the path that matches your size and how you want your data handled. We take the rest.',
            items: [
                {
                    tag: 'Managed subscription',
                    name: 'Odoo Online',
                    desc: 'A private database on Odoo’s cloud. We set it up end to end; Odoo handles hosting and updates.',
                    points: ['Full module setup', 'Your data migrated', 'Your team trained'],
                },
                {
                    tag: 'Full control',
                    name: 'Odoo on your servers',
                    desc: 'A complete Odoo instance on a server you own or any cloud you choose. Data, permissions and backups stay in your hands.',
                    points: ['Private server or cloud', 'Custom code modules', 'Backups and permissions'],
                },
                {
                    tag: 'End to end',
                    name: 'Implementation & customization',
                    desc: 'One team owns the project: process design, custom modules, reports, and integration with the systems you already run.',
                    points: ['Analysis and design', 'Build and integrate', 'Support after go-live'],
                },
            ],
        },
        work: {
            eyebrow: 'Sectors',
            title: 'Built for the sector you work in',
            intro: 'Every sector has its details. Modules and reports are built around your operation, not the other way round.',
            hint: 'Drag the circle, or use the arrows',
            prev: 'Previous',
            next: 'Next',
            items: [
                { key: 'factory', title: 'Factories', line: 'Manufacturing, bills of materials, costing' },
                { key: 'pharmacy', title: 'Pharmacies', line: 'Point of sale, expiry, stock' },
                { key: 'warehouse', title: 'Warehousing', line: 'Barcodes, counts, delivery routes' },
                { key: 'retail', title: 'Retail', line: 'Checkout, promotions, online store' },
                { key: 'workshop', title: 'Workshops', line: 'Work orders and production tracking' },
                { key: 'restaurant', title: 'Restaurants', line: 'Orders, kitchen, item costing' },
                { key: 'clinic', title: 'Clinics', line: 'Appointments, records, invoices' },
                { key: 'ops', title: 'Operations', line: 'Live reports, faster decisions' },
                { key: 'trading', title: 'Wholesale', line: 'Pricing, quotations, collection' },
            ],
        },
        process: {
            eyebrow: 'Process',
            title: 'Five steps, no surprises',
            intro: 'Every stage hands you something you can see, before the next one starts.',
            steps: [
                { name: 'Discover', desc: 'A session to learn your operation: branches, roles, and the tasks that repeat every day.' },
                { name: 'Design', desc: 'We map the solution on Odoo: modules, permissions, and the reports you need.' },
                { name: 'Build', desc: 'We configure the modules, write the code where needed, and connect your other systems.' },
                { name: 'Migrate & train', desc: 'We move your data, test with your team, and train each role on its own work.' },
                { name: 'Go live & support', desc: 'We launch the system and stay with you after go-live.' },
            ],
        },
        why: {
            eyebrow: 'Why Sendoo',
            title: 'Engineering work, not a system install',
            items: [
                { title: 'One partner', desc: 'One owner for the project from day one, not several parties handing you around.' },
                { title: 'Built around you', desc: 'We start from your operation, then fit the system to it.' },
                { title: 'Arabic and English', desc: 'Interface, reports and support in both languages, from day one.' },
                { title: 'A direct line', desc: 'WhatsApp, straight to the people doing the work.' },
            ],
        },
        faq: {
            eyebrow: 'FAQ',
            title: 'What people ask before we start',
            items: [
                {
                    q: 'What is the difference between Odoo Online and a private server?',
                    a: 'Odoo Online is a managed database on Odoo’s cloud: a faster start and automatic updates, but it does not accept custom code modules. A private server allows custom modules and full control over data and backups.',
                },
                {
                    q: 'Can we customize on Odoo Online?',
                    a: 'Customization without custom code, yes: fields, views, reports and automation. If you need modules written in code, the path is a private server.',
                },
                {
                    q: 'How long does an implementation take?',
                    a: 'It depends on the number of modules, branches and the size of your data. We set the timeline in a plan after the analysis session, split into stages so you see a result at each one.',
                },
                {
                    q: 'And after go-live?',
                    a: 'Support, improvements for what shows up in real use, and training for anyone new on your team.',
                },
            ],
        },
        cta: {
            title: 'Put your system to work.',
            sub: 'Message us on WhatsApp with your company and how many branches you run, and we will start with an analysis session.',
            button: 'Open WhatsApp',
            alt: 'Or call us on',
        },
        footer: { tagline: 'Odoo implementation & customization', rights: '© 2026 Sendoo', lang: 'Language', theme: 'Theme' },
    },
};

export { workKeys };
