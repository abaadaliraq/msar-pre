"use client";

import type React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  Banknote,
  Bell,
  Building2,
  CheckCircle2,
  Clock3,
  Database,
  FileArchive,
  FileCheck2,
  FileText,
  Globe2,
  LockKeyhole,
  Mail,
  MessageCircle,
  MonitorSmartphone,
  Network,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TimerReset,
  UploadCloud,
  Users,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const currentChannels = [
  {
    icon: Mail,
    title: "البريد الإلكتروني",
    text: "تصل التعليمات والمتطلبات عبر الإيميل، لكن المصرف قد يستلم خلال اليوم عشرات الرسائل من أكثر من جهة، مما يجعل الفرز والأرشفة والمتابعة عملية غير دقيقة.",
  },
  {
    icon: MessageCircle,
    title: "مجموعات واتساب",
    text: "الواتساب غير مهيأ ليكون منصة رسمية لنشر التعميمات أو إدارة مخاطبات حساسة بين البنك المركزي وموظفي المصارف.",
  },
  {
    icon: FileArchive,
    title: "البريد الرسمي الورقي",
    text: "في الحالات السرية يتم الاعتماد على ظرف رسمي، وهذه طريقة بطيئة، غير قابلة للقياس الفوري، ولا تعطي مؤشراً لحظياً عن الاستلام أو الامتثال.",
  },
  {
    icon: UploadCloud,
    title: "منصة رفع تقارير فقط",
    text: "توجد منصة لرفع التقارير، لكنها لا تعالج دورة التعميم كاملة: إصدار، استلام، متابعة، امتثال، تدقيق، إغلاق، وأرشفة.",
  },
];

const whatsappRisks = [
  "الواتساب ليس منصة رسمية مؤمنة لإدارة تعاميم ومتطلبات مصرفية حساسة.",
  "الصور والملفات المرسلة داخل المحادثات قد تُخزن تلقائياً في هواتف الموظفين.",
  "المحادثات قد تصل خارج أوقات الدوام الرسمي، وهذا يربك بيئة العمل.",
  "لا توجد صلاحيات واضحة، ولا سجل تدقيقي رسمي، ولا تحكم مؤسسي كامل.",
];

const emailRisks = [
  "الإيميل يستقبل رسائل كثيرة يومياً من البنك المركزي ومن جهات أخرى.",
  "يصعب على المصارف فرز التعميمات المهمة من بين بقية المراسلات.",
  "الأرشفة تصبح اجتهادية حسب كل موظف وكل مصرف.",
  "المتابعة المركزية لحالة الاستجابة تصبح بطيئة وغير مسيطر عليها.",
];

const platformSteps = [
  {
    title: "إصدار التعميم",
    text: "البنك المركزي ينشئ التعميم داخل المنصة ويحدد هل يرسل إلى جميع المصارف أو إلى مصارف محددة فقط.",
  },
  {
    title: "تحديد مدة الاستجابة",
    text: "يتم وضع موعد نهائي واضح للامتثال أو رفع التقرير أو إرسال المتطلب المطلوب.",
  },
  {
    title: "استلام المصرف",
    text: "يدخل المصرف بحسابه الخاص، يطّلع على التعميم، ويضغط تم الاستلام ليظهر ذلك فوراً للبنك المركزي.",
  },
  {
    title: "رفع الرد أو التقرير",
    text: "المصرف يرفع التقرير أو المرفقات المطلوبة من داخل المنصة، وترتبط مباشرة بالتعميم نفسه.",
  },
  {
    title: "تدقيق البنك المركزي",
    text: "عند وصول الرد، تظهر الحالة لدى البنك المركزي كقيد التدقيق أو قيد المعالجة.",
  },
  {
    title: "إغلاق أو إعادة تصحيح",
    text: "إذا كان الرد صحيحاً يغلق التعميم كمستجاب. وإذا كان ناقصاً يتم منحه فترة تصحيح محددة.",
  },
];

const centralBenefits = [
  "معرفة من استلم التعميم ومن لم يستلم.",
  "معرفة من امتثل ومن لم يمتثل ضمن الوقت المحدد.",
  "متابعة المصارف المتأخرة دون اتصالات ورسائل متكررة.",
  "توثيق كل رد ومرفق وتاريخ استلام داخل سجل واحد.",
  "إصدار تقارير فورية للإدارة العليا عن الالتزام.",
];

const bankProfile = [
  "معلومات المصرف الأساسية.",
  "سنة التأسيس.",
  "أرقام التواصل الرسمية.",
  "الفروع والموقع الإلكتروني.",
  "الخدمات الحالية.",
  "التعاميم المستلمة.",
  "التعاميم المستجاب لها.",
  "التعاميم المعلقة أو قيد المعالجة.",
];

export default function MasarPresentationPage() {
  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#050914] text-white"
    >
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#1d4ed855,transparent_34%),radial-gradient(circle_at_bottom_right,#0891b255,transparent_32%),linear-gradient(135deg,#050914,#07111f_45%,#020617)]" />
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:70px_70px]" />
      </div>

      {/* PAGE 1 */}
      <Slide id="start">
        <div className="grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <Badge icon={<Sparkles className="h-4 w-4" />}>
              عرض مقترح لمنصة تنظيم التعاميم المصرفية
            </Badge>

            <h1 className="mt-6 text-5xl font-black leading-[1.15] tracking-tight md:text-7xl">
              كيف تُدار تعاميم ومتطلبات البنك المركزي حالياً؟
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-slate-300 md:text-xl">
              قبل الحديث عن منصة مسار، يجب تشخيص الواقع الحالي بوضوح: التعليمات
              والمتطلبات تصل إلى المصارف عبر أكثر من وسيلة، بعضها غير مؤمن،
              وبعضها غير مخصص للمتابعة، وبعضها لا يعطي البنك المركزي صورة
              دقيقة عن الاستلام والامتثال.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#channels"
                className="rounded-full bg-cyan-300 px-7 py-3 font-bold text-slate-950 transition hover:bg-white"
              >
                عرض الواقع الحالي
              </a>
              <a
                href="#solution"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-3 font-bold text-white transition hover:bg-white/10"
              >
                الانتقال إلى الحل
              </a>
            </div>
          </motion.div>

          <HeroVisual />
        </div>

        <DownLink href="#channels" />
      </Slide>

      {/* PAGE 2 */}
      <Slide id="channels">
        <SectionTitle
          eyebrow="الواقع الحالي"
          title="أربع وسائل مستخدمة حالياً لإيصال التعليمات والمتطلبات"
          text="المشكلة ليست بوجود وسائل تواصل، المشكلة أن هذه الوسائل متفرقة، وغير مصممة لإدارة دورة رقابية كاملة من الإصدار إلى الإغلاق."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {currentChannels.map((item, index) => (
            <InfoCard
              key={item.title}
              icon={<item.icon className="h-9 w-9 text-cyan-300" />}
              title={item.title}
              text={item.text}
              delay={index * 0.08}
            />
          ))}
        </div>
      </Slide>

      {/* PAGE 3 */}
      <Slide id="risk">
        <SectionTitle
          eyebrow="مشكلة أمنية وتشغيلية"
          title="الوسائل الحالية لا تنسجم مع توجهات التحول الرقمي"
          text="البنك المركزي يدفع باتجاه التحول الرقمي والحوكمة الإلكترونية، بينما بعض آليات التعميم والمتابعة لا تزال تعتمد على أدوات غير مخصصة لهذا النوع من العمل."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <RiskBox
            title="مخاطر الاعتماد على واتساب"
            icon={<MessageCircle className="h-8 w-8 text-red-300" />}
            items={whatsappRisks}
          />

          <RiskBox
            title="تحديات الاعتماد على البريد الإلكتروني"
            icon={<Mail className="h-8 w-8 text-amber-300" />}
            items={emailRisks}
          />
        </div>
      </Slide>

      {/* PAGE 4 */}
      <Slide id="followup">
        <div className="grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="rounded-[40px] border border-red-300/20 bg-red-300/10 p-8 backdrop-blur-xl"
          >
            <ShieldAlert className="mb-6 h-14 w-14 text-red-300" />
            <h2 className="text-4xl font-black leading-[1.25] md:text-5xl">
              المشكلة الأكبر ليست في الإرسال فقط.
              <br />
              المشكلة في المتابعة.
            </h2>
            <p className="mt-6 text-lg leading-9 text-slate-300">
              عندما يكون التعميم موزعاً بين إيميل وواتساب وبريد رسمي ومنصة رفع
              تقارير فقط، يصبح من الصعب معرفة الحالة الحقيقية لكل مصرف: هل
              استلم؟ هل قرأ؟ هل امتثل؟ هل رفع التقرير؟ هل يحتاج تصحيحاً؟
            </p>
          </motion.div>

          <div className="grid gap-4">
            {[
              "لا توجد شاشة واحدة تجمع حالة كل المصارف.",
              "لا توجد مدة استجابة واضحة ومرتبطة آلياً بالتعميم.",
              "لا توجد حالة دقيقة لكل تعميم داخل كل مصرف.",
              "لا توجد أرشفة موحدة تجمع التعميم والرد والمرفقات.",
              "المتابعة تصبح يدوية وغير مسيطر عليها.",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="flex items-center gap-4 rounded-[26px] border border-white/10 bg-white/[0.055] p-5"
              >
                <AlertTriangle className="h-6 w-6 shrink-0 text-amber-300" />
                <p className="text-xl font-bold">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Slide>

      {/* PAGE 5 */}
      <Slide id="solution">
        <SectionTitle
          eyebrow="الحل المقترح"
          title="من هنا يبرز دور أبعاد العراق في تصميم منصة مسار"
          text="منصة خاصة فقط بالتعاميم والمتطلبات، تربط البنك المركزي بالمصارف عبر حسابات رسمية وصلاحيات واضحة، وتحوّل التعميم من رسالة متفرقة إلى مسار رقابي كامل."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <FeatureCard
            icon={<Banknote className="h-9 w-9 text-cyan-300" />}
            title="حساب خاص للبنك المركزي"
            text="يضيف المصارف الرسمية، ينشئ التعاميم، يحدد المصارف المشمولة، ويتابع الاستلام والامتثال."
          />
          <FeatureCard
            icon={<Building2 className="h-9 w-9 text-emerald-300" />}
            title="حساب خاص لكل مصرف"
            text="كل مصرف يدخل بلوحته الخاصة، يرى التعاميم المرسلة إليه فقط، ويرفع الردود والمرفقات المطلوبة."
          />
          <FeatureCard
            icon={<LockKeyhole className="h-9 w-9 text-violet-300" />}
            title="خصوصية كاملة للبيانات"
            text="لا يستطيع أي مصرف الاطلاع على تعاميم أو تقارير مصرف آخر. كل جهة ترى ما يخصها فقط."
          />
        </div>
      </Slide>

      {/* PAGE 6 */}
      <Slide id="workflow">
        <SectionTitle
          eyebrow="آلية العمل"
          title="من إصدار التعميم إلى إغلاقه"
          text="كل تعميم داخل مسار له دورة حياة واضحة: إصدار، استلام، استجابة، تدقيق، تصحيح عند الحاجة، ثم إغلاق."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {platformSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-[30px] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-300 text-lg font-black text-slate-950">
                {index + 1}
              </div>
              <h3 className="text-2xl font-black">{step.title}</h3>
              <p className="mt-4 leading-8 text-slate-300">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </Slide>

      {/* PAGE 7 */}
      <Slide id="status">
        <SectionTitle
          eyebrow="حالات التعميم"
          title="المتابعة تصبح قابلة للقياس"
          text="بدلاً من السؤال اليدوي والمتابعة المتكررة، تظهر حالة كل مصرف داخل لوحة البنك المركزي بشكل مباشر."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <StatusCard
            title="تم الاستلام"
            number="42"
            text="مصرف ضغط زر الاستلام"
            className="bg-cyan-300/10"
          />
          <StatusCard
            title="قيد المعالجة"
            number="18"
            text="مصارف تعمل على الرد"
            className="bg-amber-300/10"
          />
          <StatusCard
            title="قيد التدقيق"
            number="11"
            text="ردود وصلت للبنك المركزي"
            className="bg-violet-300/10"
          />
          <StatusCard
            title="مكتمل"
            number="37"
            text="تعاميم تم إغلاقها"
            className="bg-emerald-300/10"
          />
        </div>

        <div className="mt-8 rounded-[34px] border border-white/10 bg-white/[0.055] p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl font-black">في حال وجود نقص أو خطأ</h3>
              <p className="mt-3 max-w-3xl leading-8 text-slate-300">
                يستطيع البنك المركزي إعادة الحالة إلى قيد المعالجة، وتحديد مدة
                تصحيح جديدة مثل يومين أو أكثر حسب الحالة، مع توثيق سبب الإرجاع.
              </p>
            </div>
            <TimerReset className="h-14 w-14 text-amber-300" />
          </div>
        </div>
      </Slide>

      {/* PAGE 8 */}
      <Slide id="bank-profile">
        <SectionTitle
          eyebrow="بروفايل المصرف"
          title="كل مصرف يمتلك ملفاً تنظيمياً واضحاً"
          text="المنصة لا تكتفي بالتعميم فقط، بل تبني ملفاً لكل مصرف يمكن الرجوع إليه لمعرفة معلوماته وحالة التزامه."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[38px] border border-white/10 bg-[#081222]/90 p-7 shadow-2xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-300/15">
                <Building2 className="h-8 w-8 text-cyan-300" />
              </div>
              <div>
                <p className="text-sm text-slate-400">نموذج بروفايل</p>
                <h3 className="text-2xl font-black">مصرف عراقي رسمي</h3>
              </div>
            </div>

            <div className="grid gap-3">
              {[
                ["سنة التأسيس", "1993"],
                ["عدد الفروع", "14"],
                ["الموقع الإلكتروني", "bank-iq.com"],
                ["التعاميم المستلمة", "128"],
                ["المستجاب لها", "94"],
                ["المعلقة", "12"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                >
                  <span className="text-slate-400">{label}</span>
                  <span className="font-black">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {bankProfile.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-300" />
                <p className="font-bold text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </Slide>

      {/* PAGE 9 */}
      <Slide id="security">
        <SectionTitle
          eyebrow="حماية وتنظيم"
          title="كل مصرف يرى ما يخصه فقط"
          text="منصة مسار مصممة على مبدأ الصلاحيات. البنك المركزي يرى المشهد الكامل، أما المصرف فيرى التعاميم والتقارير الخاصة به فقط."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <FeatureCard
            icon={<ShieldCheck className="h-9 w-9 text-cyan-300" />}
            title="صلاحيات واضحة"
            text="لكل مستخدم دور محدد، ولا تظهر له إلا البيانات المسموح له بالوصول إليها."
          />
          <FeatureCard
            icon={<Database className="h-9 w-9 text-emerald-300" />}
            title="أرشفة منظمة"
            text="كل تعميم مرتبط بالردود والمرفقات والتواريخ والحالة النهائية داخل سجل واحد."
          />
          <FeatureCard
            icon={<Bell className="h-9 w-9 text-amber-300" />}
            title="تنبيهات ومواعيد"
            text="تذكير بالاستلام، الاستجابة، التأخير، والتصحيح ضمن أوقات واضحة ومضبوطة."
          />
        </div>
      </Slide>

      {/* PAGE 10 */}
      <Slide id="value">
        <SectionTitle
          eyebrow="القيمة للبنك المركزي"
          title="منصة رقابية وتنظيمية وليست مجرد موقع"
          text="القيمة الحقيقية في تحويل التعميم والمتابعة من إجراء مشتت إلى نظام واضح قابل للقياس والتوثيق."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {centralBenefits.map((item, index) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="flex items-start gap-4 rounded-[26px] border border-white/10 bg-white/[0.055] p-5"
            >
              <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-cyan-300" />
              <p className="text-xl font-bold leading-8">{item}</p>
            </motion.div>
          ))}
        </div>
      </Slide>

      {/* PAGE 11 */}
      <Slide id="final">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-300/15">
              <Network className="h-10 w-10 text-cyan-300" />
            </div>

            <h2 className="text-4xl font-black leading-[1.25] md:text-6xl">
              مسار تنقل التعميم من رسالة متفرقة
              <br />
              إلى مسار رقابي متكامل.
            </h2>

            <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-slate-300">
              منصة واحدة، حسابات رسمية، صلاحيات واضحة، متابعة فورية، أرشفة
              منظمة، وحالة دقيقة لكل مصرف ولكل تعميم.
            </p>

            <div className="mt-12 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-8 py-4 text-lg font-black text-cyan-100">
              <MonitorSmartphone className="h-6 w-6" />
              مقترح مقدم من أبعاد العراق لتطوير آلية التعميم والمتابعة المصرفية
            </div>
          </motion.div>
        </div>
      </Slide>
    </main>
  );
}

function Slide({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative flex min-h-screen items-center px-6 py-24 md:px-16"
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}

function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.7 }}
      className="max-w-4xl"
    >
      <p className="mb-4 text-sm font-bold tracking-[0.35em] text-cyan-300">
        {eyebrow}
      </p>
      <h2 className="text-4xl font-black leading-[1.25] md:text-6xl">
        {title}
      </h2>
      <p className="mt-6 text-lg leading-9 text-slate-300 md:text-xl">{text}</p>
    </motion.div>
  );
}

function Badge({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
      {icon}
      {children}
    </div>
  );
}

function InfoCard({
  icon,
  title,
  text,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.6, delay }}
      className="rounded-[30px] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl"
    >
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-black">{title}</h3>
      <p className="mt-4 leading-8 text-slate-300">{text}</p>
    </motion.div>
  );
}

function RiskBox({
  title,
  icon,
  items,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65 }}
      className="rounded-[36px] border border-white/10 bg-white/[0.055] p-8 backdrop-blur-xl"
    >
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
          {icon}
        </div>
        <h3 className="text-3xl font-black">{title}</h3>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3">
            <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-amber-300" />
            <p className="text-lg leading-8 text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className="rounded-[34px] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.025] p-7 backdrop-blur-xl transition hover:border-cyan-300/40"
    >
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
        {icon}
      </div>
      <h3 className="text-2xl font-black">{title}</h3>
      <p className="mt-4 text-lg leading-9 text-slate-300">{text}</p>
    </motion.div>
  );
}

function StatusCard({
  title,
  number,
  text,
  className,
}: {
  title: string;
  number: string;
  text: string;
  className: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ duration: 0.6 }}
      className={`rounded-[30px] border border-white/10 p-6 backdrop-blur-xl ${className}`}
    >
      <p className="text-sm text-slate-300">{title}</p>
      <p className="mt-3 text-5xl font-black">{number}</p>
      <p className="mt-3 leading-7 text-slate-300">{text}</p>
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, x: -30 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative"
    >
      <div className="absolute -inset-8 rounded-[48px] bg-cyan-400/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-sm text-slate-400">واقع متفرق</p>
            <h3 className="text-xl font-black">Current Communication Flow</h3>
          </div>
          <Globe2 className="h-8 w-8 text-cyan-300" />
        </div>

        <div className="grid gap-4">
          {[
            ["Email", "غير مخصص للمتابعة"],
            ["WhatsApp", "غير مناسب للتعاميم الحساسة"],
            ["Official Mail", "بطيء وغير لحظي"],
            ["Reports Portal", "رفع تقارير فقط"],
          ].map(([label, text]) => (
            <div
              key={label}
              className="rounded-3xl border border-white/10 bg-white/[0.055] p-5"
            >
              <p className="text-xl font-black">{label}</p>
              <p className="mt-2 text-slate-300">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-3xl border border-red-300/20 bg-red-300/10 p-5">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-red-300" />
            <p className="font-bold">لا توجد متابعة مركزية موحدة</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function DownLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 p-3"
    >
      <ArrowDown className="h-5 w-5 animate-bounce text-cyan-200" />
    </a>
  );
}