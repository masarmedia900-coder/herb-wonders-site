'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useSpring } from 'motion/react';
import Lenis from 'lenis';
import { Marquee } from '@/components/magicui/marquee';
import { NumberTicker } from '@/components/magicui/number-ticker';
import { BlurFade } from '@/components/magicui/blur-fade';
import { BorderBeam } from '@/components/magicui/border-beam';
import { AnimatedShinyText } from '@/components/magicui/animated-shiny-text';

const hero = '/photos/hero.jpg';
const hibiscus = '/photos/hibiscus.jpg';
const marjoram = '/photos/marjoram.jpg';
const seeds = '/photos/seeds.jpg';
const calendula = '/photos/calendula.jpg';
const farm = '/photos/farm.jpg';
const pack = '/photos/pack.jpg';
const bulk = '/photos/bulk.jpg';
const port = '/photos/port.jpg';
const europe = '/photos/europe.jpg';
const about = '/photos/about.jpg';
const drying = '/photos/drying.jpg';
const logoDark = '/photos/logo-dark.png';
const logoWhite = '/photos/logo-white.png';

const PROFILE_URL = 'https://files.instinct.com/lpsiju1fhpfy-herb-wonders-company-profile';
type Lang = 'ar' | 'en';
type B = { ar: string; en: string };
const b = (ar: string, en: string): B => ({ ar, en });

const NAV: { id: string; l: B }[] = [
    { id: 'about', l: b('من نحن', 'About') },
    { id: 'farms', l: b('مزارعنا', 'Farms') },
    { id: 'products', l: b('منتجاتنا', 'Products') },
    { id: 'process', l: b('رحلة الشحنة', 'Process') },
    { id: 'markets', l: b('الأسواق', 'Markets') },
    { id: 'profile', l: b('الملف التعريفي', 'Profile') },
    { id: 'company', l: b('بيانات الشركة', 'Company data') },
];

const TICKER: B[] = [b('البابونج', 'Chamomile'), b('الكركديه', 'Hibiscus'), b('النعناع', 'Mint'), b('المردقوش', 'Marjoram'), b('الريحان', 'Basil'), b('اليانسون', 'Anise'), b('الشمر', 'Fennel'), b('الكراوية', 'Caraway'), b('القطيفة', 'Calendula'), b('الكسبرة', 'Coriander'), b('الحلبة', 'Fenugreek'), b('العرقسوس', 'Liquorice')];

type Cat = 'herbs' | 'flowers' | 'seeds' | 'roots';
const CATS: { id: Cat; t: B; d: B; forms: B; img: string; pos: string }[] = [
    { id: 'herbs', t: b('أعشاب وأوراق', 'Herbs & leaves'), d: b('النعناع والريحان والمردقوش والزعتر والبقدونس وغيرها.', 'Mint, basil, marjoram, thyme, parsley and more.'), forms: b('أوراق كاملة · مفرومة · مطحونة', 'Whole leaf · cut · ground'), img: marjoram, pos: '50% 50%' },
    { id: 'flowers', t: b('أزهار', 'Flowers'), d: b('البابونج والكركديه والقطيفة وغيرها.', 'Chamomile, hibiscus, calendula and more.'), forms: b('كاملة · مفرومة · بودرة', 'Whole · cut · powder'), img: hibiscus, pos: '50% 40%' },
    { id: 'seeds', t: b('بذور وتوابل', 'Seeds & spices'), d: b('اليانسون والشمر والكسبرة والكراوية والكمون وغيرها.', 'Anise, fennel, coriander, caraway, cumin and more.'), forms: b('بذور نظيفة · مطحونة', 'Cleaned seed · ground'), img: seeds, pos: '50% 50%' },
    { id: 'roots', t: b('جذور وأصناف أخرى', 'Roots & others'), d: b('العرقسوس والسنا والحناء والليمون الأسود وغيرها.', 'Liquorice, senna, henna, black lime and more.'), forms: b('حسب الصنف', 'Depending on the item'), img: pack, pos: '50% 50%' },
];

type Item = { c: Cat; ar: string; en: string; la: string; part: B };
const Lv = b('الأوراق', 'Leaves'), Fl = b('الأزهار', 'Flowers'), Sd = b('البذور', 'Seeds');
const ITEMS: Item[] = [
    { c: 'herbs', ar: 'الريحان', en: 'Basil', la: 'Ocimum basilicum', part: Lv },
    { c: 'herbs', ar: 'المردقوش', en: 'Marjoram', la: 'Origanum majorana', part: Lv },
    { c: 'herbs', ar: 'البقدونس', en: 'Parsley (flat and curly)', la: 'Petroselinum crispum', part: Lv },
    { c: 'herbs', ar: 'النعناع البلدي', en: 'Spearmint', la: 'Mentha spicata', part: Lv },
    { c: 'herbs', ar: 'النعناع الفلفلي', en: 'Peppermint', la: 'Mentha piperita', part: Lv },
    { c: 'herbs', ar: 'الزعتر', en: 'Thyme', la: 'Thymus vulgaris', part: Lv },
    { c: 'herbs', ar: 'الشبت', en: 'Dill', la: 'Anethum graveolens', part: Lv },
    { c: 'herbs', ar: 'إكليل الجبل', en: 'Rosemary', la: 'Rosmarinus officinalis', part: Lv },
    { c: 'herbs', ar: 'حشيشة الليمون', en: 'Lemongrass', la: 'Cymbopogon', part: Lv },
    { c: 'herbs', ar: 'المريمية', en: 'Sage', la: 'Salvia officinalis', part: Lv },
    { c: 'herbs', ar: 'الميليسا', en: 'Lemon balm', la: 'Melissa officinalis', part: Lv },
    { c: 'herbs', ar: 'الأوريجانو', en: 'Oregano', la: 'Origanum vulgare', part: Lv },
    { c: 'herbs', ar: 'ورق الغار', en: 'Bay leaves', la: 'Laurus nobilis', part: Lv },
    { c: 'herbs', ar: 'المورينجا', en: 'Moringa', la: 'Moringa oleifera', part: Lv },
    { c: 'herbs', ar: 'الملوخية', en: 'Molokhia', la: 'Corchorus olitorius', part: Lv },
    { c: 'herbs', ar: 'الشرفيل', en: 'Chervil', la: 'Anthriscus cerefolium', part: Lv },
    { c: 'herbs', ar: 'الثوم المعمّر (شيفز)', en: 'Chives', la: 'Allium schoenoprasum', part: Lv },
    { c: 'herbs', ar: 'الكرفس الجبلي', en: 'Lovage', la: 'Levisticum officinale', part: Lv },
    { c: 'flowers', ar: 'البابونج', en: 'Chamomile', la: 'Matricaria chamomilla', part: Fl },
    { c: 'flowers', ar: 'الكركديه', en: 'Hibiscus', la: 'Hibiscus sabdariffa', part: b('الأكواب', 'Calyces') },
    { c: 'flowers', ar: 'القطيفة (الكاليندولا)', en: 'Calendula (marigold)', la: 'Calendula officinalis', part: Fl },
    { c: 'flowers', ar: 'ذنب الثور', en: 'Mullein', la: 'Verbascum thapsus', part: Fl },
    { c: 'seeds', ar: 'اليانسون', en: 'Anise', la: 'Pimpinella anisum', part: Sd },
    { c: 'seeds', ar: 'الشمر', en: 'Fennel', la: 'Foeniculum vulgare', part: Sd },
    { c: 'seeds', ar: 'الكسبرة', en: 'Coriander', la: 'Coriandrum sativum', part: Sd },
    { c: 'seeds', ar: 'الكراوية', en: 'Caraway', la: 'Carum carvi', part: Sd },
    { c: 'seeds', ar: 'الكمون', en: 'Cumin', la: 'Cuminum cyminum', part: Sd },
    { c: 'seeds', ar: 'حبة البركة', en: 'Black cumin', la: 'Nigella sativa', part: Sd },
    { c: 'seeds', ar: 'الحلبة', en: 'Fenugreek', la: 'Trigonella foenum-graecum', part: Sd },
    { c: 'seeds', ar: 'السمسم', en: 'Sesame', la: 'Sesamum indicum', part: Sd },
    { c: 'roots', ar: 'العرقسوس', en: 'Liquorice', la: 'Glycyrrhiza glabra', part: b('الجذور', 'Roots') },
    { c: 'roots', ar: 'السنا', en: 'Senna', la: 'Cassia acutifolia', part: b('الأوراق والقرون', 'Leaves and pods') },
    { c: 'roots', ar: 'الحناء', en: 'Henna', la: 'Lawsonia inermis', part: Lv },
    { c: 'roots', ar: 'الليمون الأسود', en: 'Black lime', la: 'Citrus limon', part: b('الثمار', 'Fruit') },
    { c: 'roots', ar: 'البصل', en: 'Onion', la: 'Allium cepa', part: b('البصلة', 'Bulb') },
    { c: 'roots', ar: 'الثوم', en: 'Garlic', la: 'Allium sativum', part: b('الفص', 'Cloves') },
    { c: 'roots', ar: 'الكراث', en: 'Leek', la: 'Allium ampeloprasum', part: b('الساق', 'Stem') },
];


const GAL: Record<Cat, { img: string; t: B }[]> = {
    herbs: [
        { img: '/photos/prod/marjoram.jpg', t: b('المردقوش', 'Marjoram') },
        { img: '/photos/prod/mint.jpg', t: b('النعناع', 'Mint') },
        { img: '/photos/prod/thyme.jpg', t: b('الزعتر', 'Thyme') },
        { img: '/photos/prod/rosemary.jpg', t: b('إكليل الجبل', 'Rosemary') },
    ],
    flowers: [
        { img: '/photos/prod/chamomile.jpg', t: b('البابونج', 'Chamomile') },
        { img: '/photos/prod/hibiscus.jpg', t: b('الكركديه', 'Hibiscus') },
        { img: '/photos/prod/calendula.jpg', t: b('القطيفة (الكاليندولا)', 'Calendula (marigold)') },
    ],
    seeds: [
        { img: '/photos/prod/anise.jpg', t: b('اليانسون', 'Anise') },
        { img: '/photos/prod/fennel.jpg', t: b('الشمر', 'Fennel') },
        { img: '/photos/prod/cumin.jpg', t: b('الكمون', 'Cumin') },
        { img: '/photos/prod/sesame.jpg', t: b('السمسم', 'Sesame') },
    ],
    roots: [
        { img: '/photos/prod/liquorice.jpg', t: b('العرقسوس', 'Liquorice') },
        { img: '/photos/prod/henna.jpg', t: b('الحناء', 'Henna') },
        { img: '/photos/prod/blacklime.jpg', t: b('الليمون الأسود', 'Black lime') },
        { img: '/photos/prod/garlic.jpg', t: b('الثوم', 'Garlic') },
    ],
};

const FARM_PTS: { t: B; d: B }[] = [
    { t: b('بيئة نظيفة', 'A clean environment'), d: b('مزارعنا في محافظة بني سويف، في منطقة زراعية بعيدًا عن المصانع والتلوث، هواؤها ومياهها نظيفة.', 'Our farms are in Beni Suef governorate, in a farming area away from factories and pollution, with clean air and water.') },
    { t: b('تربة خصبة وعناية يومية', 'Fertile soil, daily care'), d: b('تربة وادي النيل التي اشتهرت بها الأعشاب المصرية، وإشراف مباشر منا من البذرة إلى الحصاد.', 'The Nile valley soil Egyptian herbs are known for, with our own hands on the crop from sowing to harvest.') },
    { t: b('حصاد في موعده', 'Harvested on time'), d: b('لكل نبات موعد حصاد يحفظ زيته العطري ولونه، ونلتزم به.', 'Each plant has a harvest window that keeps its aroma and colour, and we keep to it.') },
    { t: b('تتبع من الحقل', 'Traced to the field'), d: b('كل دفعة مسجلة بحقلها وتاريخ حصادها، فيصلك منتج تعرف أصله.', 'Every batch is recorded with its field and harvest date, so the product you receive has a known origin.') },
];

const EU: { t: B; d: B }[] = [
    { t: b('بقايا المبيدات', 'Pesticide residues'), d: b('نتابع كل حقل بما يناسب الحدود الأوروبية، ونجهّز المستندات التي يطلبها المستورد.', 'We manage each field with EU limits in mind and prepare the documents your importer asks for.') },
    { t: b('الملوثات والمعادن', 'Contaminants and metals'), d: b('نبني الشحنة من البداية على حدود المعادن الثقيلة وسموم الفطريات في لوائح الغذاء الأوروبية.', 'We build every shipment around the heavy-metal and mycotoxin limits in EU food rules.') },
    { t: b('نظافة ميكروبية', 'Microbial hygiene'), d: b('فرز وتعبئة في بيئة نظيفة، وعينة تحليل من كل دفعة قبل الشحن.', 'Sorting and packing in a clean environment, with an analysis sample from every batch before shipping.') },
    { t: b('تتبّع كامل', 'Full traceability'), d: b('رقم دفعة على كل عبوة يربطها بالحقل وتاريخ الحصاد.', 'A batch number on every pack links it to the field and harvest date.') },
    { t: b('مستندات الشحن', 'Shipping documents'), d: b('شهادة منشأ وشهادة صحة نباتية وشهادة تحليل وقائمة تعبئة مع الشحنة.', 'Certificate of origin, phytosanitary certificate, analysis certificate and packing list with the shipment.') },
    { t: b('تعبئة حسب السوق', 'Packing by market'), d: b('أجولة وكراتين وعبوات تجزئة بعلامتك وبمواصفات التغليف التي يطلبها مشتريك.', 'Bags, cartons and retail packs under your brand, to your buyer’s packaging specification.') },
];

const MARKETS: { t: B; d: B }[] = [
    { t: b('أوروبا', 'Europe'), d: b('أولويتنا: جودة تناسب مصنعي الأغذية والمكملات ومستحضرات العناية والأدوية العشبية.', 'Our priority: quality for food, supplement, personal-care and herbal-medicine manufacturers.') },
    { t: b('الخليج والشرق الأوسط', 'Gulf and Middle East'), d: b('شحنات قريبة وسريعة.', 'Short, fast shipping lanes.') },
    { t: b('آسيا', 'Asia'), d: b('أعشاب وبذور لمصنعي الأغذية والمشروبات.', 'Herbs and seeds for food and beverage makers.') },
    { t: b('الأمريكتان وأفريقيا', 'Americas and Africa'), d: b('توريد منتظم للمستوردين والموزعين.', 'Regular supply for importers and distributors.') },
];

const JOURNEY: { n: string; t: B; d: B; img: string }[] = [
    { n: '01', t: b('الزراعة والحصاد', 'Growing and harvest'), d: b('نزرع ونحصد كل نبات عند النضج المناسب، لأن جودة المنتج تبدأ من الحقل.', 'We grow and harvest each plant at the right maturity, because product quality starts in the field.'), img: farm },
    { n: '02', t: b('التجفيف', 'Drying'), d: b('نجفف النبات بعيدًا عن التراب للحفاظ على اللون والرائحة.', 'We dry the crop away from the soil to hold its colour and aroma.'), img: drying },
    { n: '03', t: b('الفرز والتعبئة', 'Sorting and packing'), d: b('نفرز ونزيل الشوائب ونعبّئ وفق مواصفات كل عميل: أجولة أو كراتين أو عبوات تجزئة.', 'We sort, remove impurities and pack to each customer’s specification: bags, cartons or retail packs.'), img: bulk },
    { n: '04', t: b('التخزين', 'Storage'), d: b('نخزن المحصول المجفف في عبوات محكمة بعيدًا عن الرطوبة حتى موعد الشحن.', 'We store the dried crop in sealed packs away from moisture until it ships.'), img: pack },
    { n: '05', t: b('الشحن إلى ميناء الوصول', 'Shipping to the port of arrival'), d: b('نجهّز المستندات ونحمّل الحاويات ونتابع الشحنة حتى تصل: بحرًا للكميات الكبيرة وجوًا للعينات والطلبات العاجلة.', 'We prepare documents, load containers and follow the shipment until it arrives: sea for volume, air for samples and urgent orders.'), img: port },
];

const COMPANY: { l: B; v: B }[] = [
    { l: b('الاسم التجاري', 'Trade name'), v: b('هيرب واندرز (Herb Wonders)', 'Herb Wonders (هيرب واندرز)') },
    { l: b('النشاط', 'Activity'), v: b('تصدير النباتات العطرية والمحاصيل الزراعية', 'Export of aromatic plants and agricultural crops') },
    { l: b('الكيان القانوني', 'Legal form'), v: b('منشأة فردية', 'Sole proprietorship') },
    { l: b('المقر', 'Head office'), v: b('بني سويف، مركز الفشن، مصر', 'Markaz El-Fashn, Beni Suef, Egypt') },
    { l: b('رقم السجل التجاري', 'Commercial registry no.'), v: b('10340000021863', '10340000021863') },
    { l: b('رقم التسجيل الضريبي', 'Tax registration no.'), v: b('757151574', '757151574') },
    { l: b('القيد في سجل المصدرين', 'Exporters register no.'), v: b('600020112', '600020112') },
    { l: b('صلاحية القيد', 'Register validity'), v: b('من 7 ديسمبر 2023 حتى 5 نوفمبر 2028', '7 December 2023 to 5 November 2028') },
];

const FAQ: { q: B; a: B }[] = [
    { q: b('هل تصدّرون إلى أوروبا؟', 'Do you export to Europe?'), a: b('نعم، السوق الأوروبي أولويتنا. نجهّز المنتج والمستندات التي يطلبها المستورد الأوروبي، ونتفق معك على المواصفات مسبقًا.', 'Yes, Europe is our priority. We prepare the product and documents a European importer asks for, and agree the specification with you up front.') },
    { q: b('ما الكمية الدنيا للطلب؟', 'What is the minimum order?'), a: b('تختلف حسب المنتج وطريقة الشحن. أرسل لنا ما تحتاجه وسنخبرك بأنسب كمية، سواء حاوية كاملة أو شحنة مجمّعة.', 'It depends on the product and shipping method. Tell us what you need and we will advise the best quantity, full container or consolidated.') },
    { q: b('هل أستطيع طلب عينة؟', 'Can I request a sample?'), a: b('نعم. نرسل عينة من المنتج الذي يهمك، ونتفق معك على تكلفة الشحن قبل إرسالها.', 'Yes. We send a sample of the product you need and agree the shipping cost before sending.') },
    { q: b('هل تقدمون عبوات بعلامتي التجارية؟', 'Do you offer private-label packing?'), a: b('نعم. نعبّئ بعلامتك وبالأحجام التي تحتاجها، من الأكياس الصغيرة إلى الأجولة الكبيرة.', 'Yes. We pack under your brand in the sizes you need, from small pouches to large bags.') },
    { q: b('ما أشكال المنتج المتاحة؟', 'Which forms are available?'), a: b('كامل أو مفروم أو مجروش أو مطحون، حسب استخدامك.', 'Whole, cut, crushed or ground, depending on your use.') },
    { q: b('كيف يتم الشحن والدفع؟', 'How do shipping and payment work?'), a: b('نتفق على شروط الشحن والدفع في عرض السعر قبل التأكيد، بما يناسب بلد الوصول.', 'We agree shipping and payment terms in the quotation before confirmation, to suit the destination country.') },
    { q: b('هل شركتكم مسجلة رسميًا؟', 'Is the company officially registered?'), a: b('نعم. هيرب واندرز مقيدة في سجل المصدرين بمصر، وبياناتها الرسمية معروضة في قسم بيانات الشركة.', 'Yes. Herb Wonders is entered in Egypt’s exporters register and its official data is shown in the company data section.') },
];

function useReveal(dep: unknown) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const root = ref.current;
        if (!root) return;
        const items = Array.from(root.querySelectorAll<HTMLElement>('.hw-rv:not([data-rv])'));
        const show = (i: HTMLElement) => { i.style.opacity = '1'; i.style.transform = 'none'; i.classList.add('hw-in'); };
        if (typeof IntersectionObserver === 'undefined') { items.forEach(show); return; }
        items.forEach((i) => i.setAttribute('data-rv', '1'));
        const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target as HTMLElement); io.unobserve(e.target); } }), { threshold: 0.1 });
        items.forEach((i) => io.observe(i));
        const t = setTimeout(() => items.forEach(show), 4000);
        return () => { io.disconnect(); clearTimeout(t); };
    }, [dep]);
    return ref;
}
export default function Site({ initialLang }: { initialLang: Lang }) {
    const router = useRouter();
    const [lang, setLang] = useState<Lang>(initialLang);
    const ref = useReveal(lang);
    const [open, setOpen] = useState<number | null>(0);
    const [cat2, setCat2] = useState(false);
    const [sel, setSel] = useState<Cat | null>(null);
    const t = (x: B) => x[lang];
    const ar = lang === 'ar';
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as HTMLElement).closest('a[href*="#"]');
            if (!a) return;
            let id = '';
            try { id = new URL(a.getAttribute('href') || '', location.href).hash; } catch { return; }
            if (!id || id.length < 2) return;
            const el = document.querySelector(id);
            if (el) { if (id === '#catalog') setCat2(true); e.preventDefault(); if (lenisRef.current) lenisRef.current.scrollTo(el as HTMLElement, { offset: -72 }); else el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);
    useEffect(() => {
        const nav = document.querySelector('.hw-nav');
        if (!nav) return;
        const on = () => nav.classList.toggle('is-scrolled', window.scrollY > 60);
        on();
        window.addEventListener('scroll', on, { passive: true });
        return () => window.removeEventListener('scroll', on);
    }, [lang]);
    const { scrollYProgress } = useScroll();
    const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
    const lenisRef = useRef<Lenis | null>(null);
    useEffect(() => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const l = new Lenis({ lerp: 0.1 });
        lenisRef.current = l;
        let raf = 0;
        const loop = (t: number) => { l.raf(t); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
        return () => { cancelAnimationFrame(raf); l.destroy(); lenisRef.current = null; };
    }, []);
    useEffect(() => {
        if (!window.matchMedia || !matchMedia('(pointer:fine)').matches) return;
        const btns = Array.from(document.querySelectorAll<HTMLElement>('.hw-btn'));
        const move = (e: Event) => { const b = e.currentTarget as HTMLElement; const m = e as MouseEvent; const r = b.getBoundingClientRect(); const x = (m.clientX - r.left - r.width / 2) / (r.width / 2); const y = (m.clientY - r.top - r.height / 2) / (r.height / 2); b.style.transform = 'translate(' + (x * 5).toFixed(1) + 'px,' + (y * 4).toFixed(1) + 'px)'; };
        const leave = (e: Event) => { (e.currentTarget as HTMLElement).style.transform = ''; };
        btns.forEach((b) => { b.addEventListener('mousemove', move); b.addEventListener('mouseleave', leave); });
        return () => btns.forEach((b) => { b.removeEventListener('mousemove', move); b.removeEventListener('mouseleave', leave); });
    }, [lang, cat2]);
    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;
        const els = Array.from(document.querySelectorAll<HTMLElement>('.hw-img,.hw-step-img'));
        const th = Array.from({ length: 21 }, (_, i) => i / 20);
        const io = new IntersectionObserver((ents) => ents.forEach((en) => (en.target as HTMLElement).style.setProperty('--pp', (25 + en.intersectionRatio * 50).toFixed(0) + '%')), { threshold: th });
        els.forEach((p) => io.observe(p));
        return () => io.disconnect();
    }, [lang]);
    return <div lang={lang} dir={ar ? 'rtl' : 'ltr'}>
        <motion.div className="hw-progress" style={{ scaleX: bar }} />
        <div className={'hw ' + (ar ? 'hw-ar' : 'hw-en')} ref={ref}>
            <header className="hw-nav">
                <img className="hw-logo hw-logo-w" src={logoWhite} alt="Herb Wonders" /><img className="hw-logo hw-logo-d" src={logoDark} alt="Herb Wonders" />
                <nav aria-label="sections">{NAV.map((n) => <a key={n.id} href={'#' + n.id}>{t(n.l)}</a>)}</nav>
                <div className="hw-nav-r">
                    <button type="button" className="hw-lang" onClick={() => { const n = ar ? 'en' : 'ar'; setLang(n); router.replace('/' + n, { scroll: false }); }} aria-label="Language">{ar ? 'EN' : 'عربي'}</button>
                    <a className="hw-btn hw-btn-p hw-btn-sm" href="#contact">{ar ? 'اطلب عرض سعر' : 'Request a quote'}</a>
                </div>
            </header>

            <section className="hw-hero" style={{ backgroundImage: `linear-gradient(180deg, rgba(7,39,26,.9) 0%, rgba(7,39,26,.55) 30%, rgba(7,39,26,.52) 58%, rgba(7,39,26,.88) 100%), url(${hero})` }}>
                <div className="hw-hero-in">
                    <BlurFade delay={0.05} inView>
                        <div className="hw-chip"><i />
                            <AnimatedShinyText shimmerWidth={140}>{ar ? 'مصدّر مصري للأعشاب والنباتات الطبية والعطرية' : 'Egyptian exporter of medicinal and aromatic plants'}</AnimatedShinyText>
                        </div>
                    </BlurFade>
                    <BlurFade delay={0.15} inView>
                        <h1>{ar ? <>أعشاب مصرية،<br /><strong>بمعايير أوروبا.</strong></> : <>Egyptian herbs,<br /><strong>to European standards.</strong></>}</h1>
                    </BlurFade>
                    <BlurFade delay={0.25} inView>
                        <p className="hw-lead" style={{ margin: '0 auto' }}>{ar ? 'تصنع الغذاء أو المكملات أو مستحضرات العناية، وتريد مورد أعشاب يلتزم بمواصفتك في كل شحنة. نحن نزرع ونجفّف ونفرز ونعبّئ ونشحن، وترى العينة والمواصفات المكتوبة قبل أي التزام. منتجاتنا مجففة فقط.' : 'You make food, supplements or personal care, and you want a herb supplier who meets your specification on every shipment. We grow, dry, sort, pack and ship, and you see a sample and a written spec before you commit. Dried products only.'}</p>
                    </BlurFade>
                    <BlurFade delay={0.35} inView>
                        <div className="hw-cta">
                            <a className="hw-btn hw-btn-p" href="#products">{ar ? 'استعرض المنتجات' : 'Explore products'}</a>
                            <a className="hw-btn hw-btn-ow" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">{ar ? 'افتح الملف التعريفي' : 'Open company profile'}</a>
                        </div>
                    </BlurFade>
                </div>
                <div className="hw-hero-stats hw-grid">
                    <a className="hw-stat hw-rv" href="#catalog"><b><NumberTicker value={ITEMS.length} /></b><span>{ar ? 'صنفًا في الكتالوج' : 'products in the catalog'}</span></a>
                    <a className="hw-stat hw-rv" href="#process"><b><NumberTicker value={5} /></b><span>{ar ? 'خطوات من الحقل للميناء' : 'steps from farm to port'}</span></a>
                    <a className="hw-stat hw-rv" href="#markets"><b>EU</b><span>{ar ? 'مستندات جاهزة لكل سوق' : 'documents ready for every market'}</span></a>
                    <a className="hw-stat hw-rv" href="#contact"><b><NumberTicker value={1} /></b><span>{ar ? 'عينة قبل أي التزام' : 'sample before any commitment'}</span></a>
                </div>
            </section>

            <div className="hw-ticker" aria-hidden="true">
                <Marquee pauseOnHover repeat={3} className="[--duration:36s] [--gap:0rem]">
                    {TICKER.map((x, i) => <span key={i} className="hw-ticker-item">{t(x)}<i>✦</i></span>)}
                </Marquee>
            </div>

            <section id="about" className="hw-sec">
                <div className="hw-wrap hw-about">
                    <div className="hw-img hw-rv" style={{ backgroundImage: `url(${about})` }}><span className="hw-img-cap">{ar ? 'فرز وتجهيز المحصول' : 'Sorting and preparing the crop'}</span></div>
                    <div>
                        <p className="hw-kick hw-rv">{ar ? '01 · من نحن' : '01 · Who we are'}</p>
                        <h2 className="hw-rv">{ar ? 'مورّد واحد يتحمل المسؤولية، من الحقل إلى الحاوية.' : 'One supplier answers for everything, from field to container.'}</h2>
                        <p className="hw-rv">{ar ? 'هيرب واندرز شركة مصرية تصدّر الأعشاب والنباتات الطبية والعطرية: بابونج وكركديه ونعناع ومردقوش ويانسون وشمر وغيرها. كلها تُجفف وتُفرز وتُعبأ في أيدينا، فتستلم منتجًا نعرف مصدره حقلًا بحقل.' : 'Herb Wonders is an Egyptian exporter of herbs and medicinal and aromatic plants: chamomile, hibiscus, mint, marjoram, anise, fennel and more. Everything is dried, sorted and packed in our hands, so you receive a product we can trace field by field.'}</p>
                        <p className="hw-rv">{ar ? 'عملاؤنا مستوردون ومصنعو أغذية ومكملات وأدوية عشبية ومستحضرات عناية وتوابل. يبدأون معنا بعينة، ثم شحنة، ثم توريد منتظم؛ لأن المواصفة التي نكتبها هي ما يصلهم.' : 'Our customers are importers and food, supplement, herbal-medicine, personal-care and spice manufacturers. They start with a sample, then a shipment, then regular supply, because the specification we write is what arrives.'}</p>
                        <div className="hw-tags hw-rv"><span>{ar ? 'عينة قبل الصفقة' : 'Sample before the deal'}</span><span>{ar ? 'مواصفات مكتوبة' : 'Written specifications'}</span><span>{ar ? 'مقيدون في سجل المصدرين' : 'Registered exporter'}</span></div>
                    </div>
                </div>
            </section>

            <section id="farms" className="hw-sec hw-sec--tint">
                <div className="hw-wrap">
                    <p className="hw-kick hw-rv">{ar ? '02 · مزارعنا' : '02 · Our farms'}</p>
                    <h2 className="hw-rv" style={{ marginBottom: 20 }}>{ar ? 'مزارعنا في محافظة بني سويف.' : 'Our farms in Beni Suef governorate.'}</h2>
                    <p className="hw-lead hw-rv" style={{ marginBottom: 40 }}>{ar ? 'أرضنا في منطقة زراعية نظيفة بعيدًا عن التلوث الصناعي، تربتها طينية خصبة عرفتها الأعشاب المصرية منذ القدم. نعتني بمزارعنا عناية شديدة؛ لأن جودة ما يصل إلى مصنعك يبدأ من هنا.' : 'Our land sits in a clean farming area, away from industrial pollution, on the fertile soil Egyptian herbs have grown in for generations. We take great care of these farms, because the quality that reaches your factory starts here.'}</p>
                    <div className="hw-farms-grid">
                        <div className="hw-img hw-rv" style={{ backgroundImage: `url(${calendula})` }}><span className="hw-img-cap">{ar ? 'مزارعنا في بني سويف' : 'Our farms, Beni Suef'}</span></div>
                        <div className="hw-pts hw-grid">
                            {FARM_PTS.map((f, i) => <div key={i} className="hw-pt hw-rv"><b>0{i + 1}</b><div><h3>{t(f.t)}</h3><p>{t(f.d)}</p></div></div>)}
                        </div>
                    </div>
                </div>
            </section>

            <section id="products" className="hw-sec">
                <div className="hw-wrap">
                    <p className="hw-kick hw-rv">{ar ? '03 · منتجاتنا' : '03 · Our products'}</p>
                    <h2 className="hw-rv" style={{ marginBottom: 48 }}>{ar ? 'أربع مجموعات تغطي ما يحتاجه خط إنتاجك.' : 'Four groups to cover your production line.'}</h2>
                    <div className="hw-cats hw-grid">
                        {CATS.map((c) => <React.Fragment key={c.id}>
                            <button type="button" aria-expanded={sel === c.id} className={'hw-catc hw-rv' + (sel === c.id ? ' is-sel' : '')} onClick={() => setSel(sel === c.id ? null : c.id)} style={{ backgroundImage: `url(${c.img})`, backgroundPosition: c.pos }}>
                                <div><h3>{t(c.t)}</h3><p>{t(c.d)}</p><small>{t(c.forms)}</small><em>{sel === c.id ? (ar ? 'إغلاق الصور' : 'Close photos') : (ar ? 'شاهد صور المنتجات' : 'See product photos')}</em></div>
                            </button>
                            {sel === c.id && <div className="hw-gal" ref={(el) => { if (el) setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 120); }}>
                                <div className="hw-gal-head"><h3>{t(c.t)}</h3><button type="button" className="hw-gal-close" onClick={() => setSel(null)}>{ar ? 'إغلاق' : 'Close'}</button></div>
                                <div className="hw-gal-grid">
                                    {GAL[c.id].map((g) => <div key={g.img} className="hw-gal-i"><div className="hw-gal-img" style={{ backgroundImage: `url(${g.img})` }} /><div className="hw-gal-lbl"><b>{t(g.t)}</b><small>{ar ? 'منتج مجفف جاهز للتصدير' : 'Dried product, ready for export'}</small></div></div>)}
                                </div>
                                <div className="hw-gal-foot"><a className="hw-btn hw-btn-o hw-btn-sm" href="#catalog">{ar ? 'افتح الكتالوج الكامل' : 'Open the full catalog'}</a></div>
                            </div>}
                        </React.Fragment>)}
                    </div>
                </div>
            </section>

            <section id="catalog" className="hw-sec hw-sec--tint">
                <div className="hw-wrap">
                    <div className="hw-cat-head hw-rv">
                        <div><p className="hw-kick">{ar ? 'كتالوج المنتجات' : 'Product catalog'}</p><h2 style={{ marginBottom: 12 }}>{ar ? 'الكتالوج الكامل.' : 'The full catalog.'}</h2>
                            <p className="hw-lead">{ar ? `${ITEMS.length} صنفًا بالاسم العربي والإنجليزي والعلمي والجزء المستخدم.` : `${ITEMS.length} products with Arabic, English and botanical names and the part used.`}</p></div>
                        <button type="button" className="hw-btn hw-btn-p" aria-expanded={cat2} onClick={() => setCat2(!cat2)}>{cat2 ? (ar ? 'إغلاق الكتالوج' : 'Close catalog') : (ar ? 'افتح الكتالوج' : 'Open catalog')}<i aria-hidden="true" style={{ fontStyle: 'normal' }}>{cat2 ? '−' : '+'}</i></button>
                    </div>
                    {cat2 && <div>
                        {CATS.map((c) => <div key={c.id} className="hw-cat-grp">
                            <div className="hw-cat-gh"><h3>{t(c.t)}</h3><small>{t(c.forms)}</small></div>
                            <div className="hw-cat-rows">
                                {ITEMS.filter((i) => i.c === c.id).map((i, ri) => <div key={i.en} className="hw-cat-r" style={{ animationDelay: (ri * 26) + 'ms' }}><span><b>{ar ? i.ar : i.en}</b><small>{ar ? i.en : i.ar}</small></span><span className="hw-lat">{i.la}</span><span>{t(i.part)}</span></div>)}
                            </div>
                        </div>)}
                        <p className="hw-cat-foot">{ar ? 'الأصناف والمواصفات الدقيقة تُؤكَّد في عرض السعر.' : 'Exact specifications are confirmed in the quotation.'}</p>
                        <a className="hw-btn hw-btn-p" href="#contact">{ar ? 'اطلب عرض سعر' : 'Request a quote'}</a>
                    </div>}
                </div>
            </section>

            <section id="process" className="hw-sec">
                <div className="hw-wrap">
                    <p className="hw-kick hw-rv">{ar ? '04 · رحلة الشحنة' : '04 · From farm to port'}</p>
                    <h2 className="hw-rv" style={{ marginBottom: 64 }}>{ar ? 'خمس خطوات، ومسؤولية واحدة أمامك.' : 'Five steps, one party accountable to you.'}</h2>
                    <div className="hw-steps">
                        {JOURNEY.map((s, i) => <div key={s.n} className={'hw-step hw-rv' + (i % 2 ? ' is-flip' : '')}>
                            <div className="hw-step-img" style={{ backgroundImage: `url(${s.img})` }} />
                            <div className="hw-step-t"><span>{s.n}</span><h3>{t(s.t)}</h3><p>{t(s.d)}</p></div>
                        </div>)}
                    </div>
                </div>
            </section>

            <section id="markets" className="hw-sec hw-dark">
                <div className="hw-wrap">
                    <p className="hw-kick hw-kick--gold hw-rv">{ar ? '05 · الأسواق' : '05 · Markets'}</p>
                    <h2 className="hw-rv">{ar ? 'المستورد الأوروبي يسأل عن التفاصيل. نجيب قبل أن يسأل.' : 'European importers ask about detail. We answer before they ask.'}</h2>
                    <p className="hw-lead hw-rv">{ar ? 'أوروبا من أكثر الأسواق تدقيقًا في سلامة الأعشاب. لذلك نبني الشحنة من البداية على ما يطلبه المشتري هناك.' : 'Europe is one of the strictest markets for herb safety, so we build every shipment around what buyers there require.'}</p>
                    <div className="hw-eu-grid hw-grid">
                        {EU.map((e, i) => <div key={i} className="hw-eu-i hw-rv"><span>0{i + 1}</span><h3>{t(e.t)}</h3><p>{t(e.d)}</p></div>)}
                    </div>
                    <h3 className="hw-sub hw-rv">{ar ? 'وكل أسواق العالم' : 'And every market worldwide'}</h3>
                    <div className="hw-mk hw-grid">
                        {MARKETS.map((m, i) => <div key={i} className="hw-mk-i hw-rv"><b>{t(m.t)}</b><span>{t(m.d)}</span></div>)}
                    </div>
                </div>
            </section>

            <section id="profile" className="hw-sec hw-sec--sand">
                <div className="hw-wrap">
                    <div className="hw-prof-in hw-rv" style={{ backgroundImage: `linear-gradient(90deg, rgba(7,39,26,.94), rgba(7,39,26,.7)), url(${bulk})` }}>
                        <BorderBeam size={220} duration={9} borderWidth={2} colorFrom="#d9a441" colorTo="#1f9d5f" />
                        <div><p className="hw-kick hw-kick--gold">{ar ? 'الملف التعريفي' : 'Company profile'}</p>
                            <h2>{ar ? 'تعرّف على هيرب واندرز في ملف واحد.' : 'Get to know Herb Wonders in one document.'}</h2>
                            <p className="hw-lead">{ar ? 'قصة الشركة ومزارعها ومنتجاتها وخطوات الشحن وبياناتها الرسمية، بتصميم جاهز للقراءة والطباعة.' : 'Our story, farms, products, shipping steps and official data, ready to read and print.'}</p></div>
                        <a className="hw-btn hw-btn-gold" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">{ar ? 'افتح الملف التعريفي' : 'Open the profile'}</a>
                    </div>
                </div>
            </section>

            <section id="company" className="hw-sec">
                <div className="hw-wrap">
                    <p className="hw-kick hw-rv">{ar ? '06 · بيانات الشركة' : '06 · Company data'}</p>
                    <h2 className="hw-rv">{ar ? 'شركة مسجلة رسميًا، وبياناتها أمامك.' : 'Officially registered, with the data in front of you.'}</h2>
                    <p className="hw-lead hw-rv">{ar ? 'هذه البيانات من بطاقة القيد في سجل المصدرين وبطاقة السجل التجاري.' : 'This data comes from the exporters register card and the commercial registry card.'}</p>
                    <dl className="hw-co hw-rv">{COMPANY.map((c, i) => <div key={i}><dt>{t(c.l)}</dt><dd>{t(c.v)}</dd></div>)}</dl>
                </div>
            </section>

            <section id="faq" className="hw-sec hw-sec--tint">
                <div className="hw-wrap">
                    <p className="hw-kick hw-rv">{ar ? 'أسئلة المستوردين' : 'Importer questions'}</p>
                    <h2 className="hw-rv" style={{ marginBottom: 44 }}>{ar ? 'إجابات قبل أن تسأل.' : 'Answers before you ask.'}</h2>
                    <div className="hw-faq hw-grid">
                        {FAQ.map((f, i) => <div key={i} className={'hw-faq-i hw-rv' + (open === i ? ' is-open' : '')}>
                            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>{t(f.q)}</span><i aria-hidden="true">{open === i ? '−' : '+'}</i></button>
                            {open === i && <p>{t(f.a)}</p>}
                        </div>)}
                    </div>
                </div>
            </section>

            <section id="contact" className="hw-sec">
                <div className="hw-wrap hw-center">
                    <p className="hw-kick hw-kick--gold hw-rv">{ar ? 'تواصل معنا' : 'Contact'}</p>
                    <h2 className="hw-rv">{ar ? 'أخبرنا بما تحتاجه، ونرد بعرض سعر.' : 'Tell us what you need and we will reply with a quote.'}</h2>
                    <p className="hw-lead hw-rv">{ar ? 'اكتب لنا اسم المنتج والكمية التقريبية وبلد الوصول، وسنرجع إليك بالمواصفات والسعر وموعد الشحن.' : 'Send the product, approximate quantity and destination country, and we will come back with specification, price and shipping date.'}</p>
                    <ol className="hw-contact-steps hw-grid" style={{ textAlign: 'start' }}>
                        {(ar ? ['ترسل طلبك', 'نرسل المواصفات وعرض السعر', 'عينة للموافقة', 'إنتاج وشحن'] : ['You send your request', 'We send specification and quote', 'Sample for approval', 'Production and shipping']).map((x, i) => <li key={i} className="hw-rv"><b>{i + 1}</b>{x}</li>)}
                    </ol>
                    <div className="hw-cta hw-rv">
                        <a className="hw-btn hw-btn-p" href="https://wa.me/201118079616" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ marginInlineEnd: 8, verticalAlign: '-3px' }}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>{ar ? 'واتساب' : 'WhatsApp'}</a>
                        <a className="hw-btn hw-btn-o" href="tel:+201118079616" dir="ltr">+20 111 807 9616</a>
                        <span className="hw-btn hw-btn-o is-inert" aria-disabled="true">{ar ? 'البريد الإلكتروني · قريبًا' : 'Email · soon'}</span>
                    </div>
                    <p className="hw-addr hw-rv">{ar ? 'اتصل أو راسلنا على واتساب في أي وقت.' : 'Call or message us on WhatsApp any time.'}</p>
                </div>
            </section>

            <footer className="hw-foot"><img className="hw-logo" src={logoWhite} alt="Herb Wonders" /><p>{ar ? 'هيرب واندرز · تصدير الأعشاب والنباتات الطبية والعطرية · مصر' : 'Herb Wonders · Export of herbs and medicinal and aromatic plants · Egypt'}</p><small>{ar ? 'الصور من Pexels وهي صور توضيحية للمنتجات والمراحل، وليست صور منشآت الشركة.' : 'Photos are illustrative stock from Pexels, not images of the company’s facilities.'}</small></footer>
        </div>
    </div>;
}
