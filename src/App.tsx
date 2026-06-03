import React, { useState } from 'react';
import { 
  Search, Home, Scale, BookOpen, Layers, 
  PlayCircle, FileCheck, HelpCircle, Bot, 
  GraduationCap, FileText, Award, Menu, 
  Settings, User, Bell, LayoutTemplate, 
  MousePointer2, Type, Image as ImageIcon, 
  Share2, Play, Download, Headphones, CheckCircle, ChevronDown, ChevronLeft,
  Crown, Landmark, CheckSquare
} from 'lucide-react';

export default function App() {
  const [activeMenu, setActiveMenu] = useState('home');
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    'laws': true,
    'royal': false,
    'admin': false,
    'elections': false
  });

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50 text-right font-sans" dir="rtl">
      <div className="flex flex-1 overflow-hidden">
        {/* Main Workspace */}
        <main className="flex-1 bg-[#e9ebee] flex items-center justify-center p-6 lg:p-8 overflow-auto">
          
          {/* THE ACTUAL SLIDE / WEBSITE MOCKUP */}
          <div className="relative w-full max-w-[1200px] h-[780px] bg-[#fafafa] rounded-lg shadow-2xl overflow-hidden flex ring-1 ring-black/5 transform transition-transform hover:scale-[1.01] duration-300">
            
            {/* WEBSITE: Sidebar Menu */}
            <div className="w-64 bg-[#0a192f] text-gray-300 flex flex-col pt-6 z-20 shadow-xl overflow-y-auto">
              {/* Logo / Project Title */}
              <div className="px-6 mb-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-amber-500/20">
                  <Scale className="w-8 h-8 text-[#0a192f]" />
                </div>
                <h1 className="text-white font-bold text-base leading-relaxed">
                  منصة حكامة الجماعات الترابية
                </h1>
                <p className="text-amber-400 text-[11px] mt-1 font-bold">واجهة المنتخب التفاعلية</p>
              </div>

              {/* Tree Menu */}
              <nav className="flex-1 px-3 pb-6 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
                <MenuSection title="القائمة الرئيسية">
                  <MenuItem 
                    icon={Home} 
                    label="الرئيسية" 
                    active={activeMenu === 'home'} 
                    onClick={() => setActiveMenu('home')} 
                  />
                  
                  <div className="mb-1">
                    <MenuToggle 
                      label="الخطب الملكية والدستور" 
                      icon={Crown} 
                      isOpen={openMenus.royal} 
                      isActive={activeMenu.startsWith('royal')}
                      onClick={() => toggleMenu('royal')} 
                    />
                    {openMenus.royal && (
                      <div className="pr-11 flex flex-col gap-1 mt-1 border-r border-white/10 mr-7">
                        <SubMenuItem label="الدستور" active={activeMenu === 'royal-const'} onClick={() => setActiveMenu('royal-const')} />
                        <SubMenuItem label="الخطب الملكية" active={activeMenu === 'royal-speeches'} onClick={() => setActiveMenu('royal-speeches')} />
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <MenuToggle 
                      label="القانون الإداري" 
                      icon={Landmark} 
                      isOpen={openMenus.admin} 
                      isActive={activeMenu.startsWith('admin')}
                      onClick={() => toggleMenu('admin')} 
                    />
                    {openMenus.admin && (
                      <div className="pr-11 flex flex-col gap-1 mt-1 border-r border-white/10 mr-7">
                        <SubMenuItem label="النشاط الإداري" active={activeMenu === 'admin-activity'} onClick={() => setActiveMenu('admin-activity')} />
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <MenuToggle 
                      label="القوانين التنظيمية" 
                      icon={BookOpen} 
                      isOpen={openMenus.laws} 
                      isActive={activeMenu.startsWith('law')}
                      onClick={() => toggleMenu('laws')} 
                    />
                    {openMenus.laws && (
                      <div className="pr-11 flex flex-col gap-1 mt-1 border-r border-white/10 mr-7">
                        <SubMenuItem label="قانون 111.14 (الجهات)" active={activeMenu === 'law-111'} onClick={() => setActiveMenu('law-111')} />
                        <SubMenuItem label="قانون 112.14 (العمالات)" active={activeMenu === 'law-112'} onClick={() => setActiveMenu('law-112')} />
                        <SubMenuItem label="قانون 113.14 (الجماعات)" active={activeMenu === 'law-113'} onClick={() => setActiveMenu('law-113')} />
                      </div>
                    )}
                  </div>

                  <div className="mb-1">
                    <MenuToggle 
                      label="قوانين الانتخابات" 
                      icon={CheckSquare} 
                      isOpen={openMenus.elections} 
                      isActive={activeMenu.startsWith('elec')}
                      onClick={() => toggleMenu('elections')} 
                    />
                    {openMenus.elections && (
                      <div className="pr-11 flex flex-col gap-1 mt-1 border-r border-white/10 mr-7">
                        <SubMenuItem label="قانون 59.11 (الأعضاء)" active={activeMenu === 'elec-59'} onClick={() => setActiveMenu('elec-59')} />
                      </div>
                    )}
                  </div>

                  <MenuItem icon={GraduationCap} label="دورات تكوينية" />
                  <MenuItem icon={PlayCircle} label="مكتبة الفيديوهات" />
                  <MenuItem icon={FileCheck} label="اختبارات QCM" />
                  <MenuItem icon={HelpCircle} label="أسئلة شائعة" />
                </MenuSection>
              </nav>

              {/* User Profile */}
              <div className="p-4 border-t border-white/5 mt-auto bg-black/20 flex items-center gap-3 shrink-0">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center border-2 border-amber-500 shrink-0">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-white text-sm font-semibold truncate">محمد العلوي</p>
                  <p className="text-xs text-gray-400 truncate">رئيس جماعة</p>
                </div>
                <Settings className="w-4 h-4 text-gray-400 hover:text-white cursor-pointer shrink-0" />
              </div>
            </div>

            {/* WEBSITE: Main Content Area */}
            <div className="flex-1 flex flex-col bg-[#f8f9fa] relative overflow-hidden">
              
              {/* Top Search Bar (Fixed shared component across views) */}
              <div className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-10 shadow-sm shrink-0">
                <div className="relative w-full max-w-xl">
                  <input 
                    type="text" 
                    placeholder="بحث سريع: أدخل رقم المادة، الموضوع، أو الدورية..." 
                    className="w-full pr-12 pl-4 py-2.5 rounded-full bg-gray-100/80 border border-gray-200 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-gray-700 transition shadow-inner font-medium text-sm"
                  />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-600 w-5 h-5" />
                </div>

                <div className="flex items-center gap-3">
                  <button className="w-9 h-9 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 transition relative">
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-amber-500 rounded-full border border-white"></span>
                  </button>
                </div>
              </div>

              {/* Dynamic Views Rendering Component */}
              {activeMenu === 'home' && <DashboardView />}
              {activeMenu === 'law-113' && <Law113View />}
              {activeMenu === 'law-111' && <PlaceholderView title="القانون التنظيمي رقم 111.14 (الجهات)" />}
              {activeMenu === 'law-112' && <PlaceholderView title="القانون التنظيمي رقم 112.14 (العمالات والأقاليم)" />}
              {activeMenu === 'elec-59' && <PlaceholderView title="القانون التنظيمي رقم 59.11 المتعلق بانتخاب أعضاء الجماعات الترابية" />}
              {activeMenu === 'royal-const' && <PlaceholderView title="دستور المملكة المغربية" />}
              {activeMenu === 'royal-speeches' && <PlaceholderView title="الخطب والرسائل الملكية السامية" />}
              {activeMenu === 'admin-activity' && <PlaceholderView title="النشاط الإداري" />}
              
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// --- Views Components ---

function Law113View() {
  return (
    <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
      <div className="max-w-[1000px] mx-auto animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header Module */}
        <div className="bg-white rounded-2xl p-8 mb-8 shadow-sm border border-gray-100 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute left-0 top-0 w-64 h-64 bg-emerald-50 rounded-br-full opacity-60 pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500 mb-4 z-10 w-fit px-3 py-1 bg-gray-100 rounded-lg">
            <span>القائمة الجانبية</span>
            <ChevronLeft className="w-3 h-3" />
            <span>القوانين التنظيمية</span>
            <ChevronLeft className="w-3 h-3" />
            <span className="text-emerald-600">قانون الجماعات</span>
          </div>

          <div className="flex flex-col md:flex-row items-start justify-between gap-8 z-10 relative">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-3xl font-extrabold text-[#0a192f] leading-tight font-sans tracking-tight">
                  القانون التنظيمي رقم <span className="text-emerald-600">113.14</span>
                </h2>
                <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-1 rounded ml-2 mt-1">مرجع أساسي</span>
              </div>
              <p className="text-xl text-gray-600 mb-4 font-semibold">المتعلق بالجماعات الترابية</p>
              <p className="text-gray-500 leading-relaxed text-sm max-w-2xl">
                يمثل هذا القانون الإطار الدستوري المنظم لاختصاصات الجماعات وفق مبدأ التدبير الحر. 
                قمنا بتطويع لغته القانونية المعقدة إلى مسارات مبسطة، مقاطع فيديو تفاعلية، ووثائق تطبيقية صُممت خصيصاً لتسهيل استيعابك للمقتضيات وتطبيقها كمنتخب.
              </p>
            </div>
            
            <div className="flex-shrink-0 flex flex-col gap-3 w-full md:w-64">
               <div className="bg-emerald-50 text-emerald-800 px-4 py-3 rounded-xl border border-emerald-100 flex items-center justify-between gap-4 shadow-sm">
                 <span className="text-sm font-bold">نسبة التقدم بالمقاطع</span>
                 <span className="text-lg font-extrabold">25%</span>
               </div>
               <button className="bg-[#0a192f] hover:bg-emerald-600 text-white transition-colors duration-300 px-4 py-3 rounded-xl shadow-md font-bold text-sm flex items-center justify-center gap-2">
                 متابعة حيث توقفت (الباب 3) <Play className="w-4 h-4 fill-current" />
               </button>
            </div>
          </div>
        </div>

        {/* --- Modules Grid --- */}
        <div className="space-y-10 pb-12">
          
          {/* Section: النصوص */}
          <section>
            <SectionHeader title="النص القانوني والمرجعيات المكتوبة" icon={FileText} color="emerald" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <ResourceCard 
                icon={BookOpen}
                title="النص التفاعلي المبسط"
                description="مقسم إلى أبواب ومواد قابلة للبحث المباشر، ومكتوب بلغة إدارية واضحة ومبسطة للمتصفحين."
                tags={['نص تفاعلي', 'مبسط', 'متوافق مع الجوال']}
                action="تصفح النص"
                actionIcon={MousePointer2}
                color="blue"
              />
              <ResourceCard 
                icon={Download}
                title="النسخة الأصلية (الجريدة الرسمية)"
                description="النص القانوني المرجعي كاملاً كما صدر بالجريدة الرسمية رقم 6440 بتاريخ 18 فبراير 2016."
                tags={['ملف PDF', 'مرجع رسمي', '34 صفحة']}
                action="تحميل الملف"
                actionIcon={Download}
                color="gray"
              />
            </div>
          </section>

          {/* Section: الشروحات المتعددة الوسائط */}
          <section>
            <div className="flex items-center justify-between mb-5 mt-2">
              <SectionHeader title="المكتبة المرئية والصوتية (حسب الأبواب)" icon={PlayCircle} color="blue" noMargin />
              <button className="text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition border border-blue-200 shrink-0">استكشف الكل (12 شرح)</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <MediaCard 
                title="الباب الثاني: أجهزة الجماعة (تكوين المجلس والرئيس)"
                duration="15:30"
                type="شرح فيديو صانع محتوى"
                thumbnailClass="bg-gradient-to-br from-[#0a192f] to-[#1e3a6a]"
                progress={100}
                BotIcon={false}
              />
              <MediaCard 
                title="الباب الثالث: الاختصاصات الذاتية، المشتركة، والمنقولة"
                duration="22:15"
                type="فيديو مدعوم بالذكاء الاصطناعي"
                thumbnailClass="bg-gradient-to-br from-indigo-500 to-purple-600"
                progress={40}
                BotIcon={true}
              />
              <MediaCard 
                title="الباب الخامس: النظام المالي (الميزانية، والمداخيل)"
                duration="12:00"
                type="شرح صوتي (بودكاست AI)"
                thumbnailClass="bg-gradient-to-br from-amber-500 to-orange-600"
                progress={0}
                BotIcon={true}
                audioOnly={true}
              />
            </div>
          </section>

          {/* Section: أدوات وتنزيلات */}
          <section>
            <SectionHeader title="المراسيم والنماذج التطبيقية ذات الصلة" icon={Layers} color="amber" />
            
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <ListResourceItem 
                title="المرسوم رقم 2.16.301 المتعلق بمسطرة إعداد برنامج عمل الجماعة وتتبعه"
                date="يوليوز 2016"
                type="مرسوم تطبيقي"
                fileType="PDF"
              />
              <ListResourceItem 
                title="دليل مبسط لتدبير الممتلكات الجماعية وتثمينها (مديرية الجماعات الترابية)"
                date="إصدار 2022"
                type="دليل إرشادي"
                fileType="PDF"
              />
              <ListResourceItem 
                title="نموذج ورقة تقديم: مقرر تنظيمي يوافق بموجبه المجلس على الميزانية"
                date="محدث وقابل للتحرير"
                type="نموذج عملي"
                fileType="Word"
                isLast={true}
              />
            </div>
          </section>

          {/* Section: QCM */}
          <section>
            <div className="bg-gradient-to-l from-[#1e1e2d] to-indigo-900 rounded-2xl p-8 text-white shadow-xl overflow-hidden relative">
              <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
              <div className="absolute left-12 bottom-0 top-0 flex items-center">
                <div className="hidden lg:flex w-28 h-28 bg-white/10 rounded-full items-center justify-center backdrop-blur-sm border border-white/20 shadow-inner">
                  <Award className="w-12 h-12 text-amber-400 drop-shadow-md" />
                </div>
              </div>
              <div className="relative z-10 max-w-xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-amber-400 text-indigo-900 text-xs font-bold px-2 py-0.5 rounded">تقييم المكتسبات</span>
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">اختبار المعرفة (QCM): قـانون 113.14</h3>
                <p className="text-indigo-200 text-sm mb-7 leading-relaxed font-medium">
                  تأكد من استيعابك لمفصلات القانون التنظيمي باجتياز هذا الاختبار التفاعلي. 
                  يحاكي الاختبار حالات تدبيرية واقعية لمهام المنتخب. يشترط معدل (80%) لاجتيازه والوصول لشهادة الإتمام الرقمية.
                </p>
                <div className="flex gap-4">
                  <button className="bg-amber-400 hover:bg-amber-300 text-indigo-900 px-6 py-3 rounded-xl font-bold shadow-md transition-colors flex items-center gap-2 text-sm z-20">
                    بدء الاختبار المدمج (15 سؤال) <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

function DashboardView() {
  return (
    <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
      <div className="max-w-[1000px] mx-auto animate-in fade-in zoom-in-95 duration-300">
        <div className="mb-10">
          <h2 className="text-3xl font-extrabold text-[#0a192f] mb-3 font-sans tracking-tight">اللوحة القيادية للمنتخب</h2>
          <p className="text-gray-500 text-base">نظام تكوين مستمر وقاعدة بيانات معرفية رهن إشارتك لقرارات أفضل.</p>
        </div>

        {/* Categories Section */}
        <div className="mb-12">
          <h3 className="text-[19px] font-extrabold text-[#0a192f] mb-6 flex items-center gap-2">
             <div className="w-1.5 h-6 bg-amber-500 rounded-full"></div>
             المحاور والأقسام المرجعية الرئيسية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
             <CategoryCard 
                title="الخطب الملكية والدستور" 
                items={['الدستور', 'الخطب الملكية']} 
                icon={Crown} 
                color="amber" 
             />
             <CategoryCard 
                title="القانون الإداري" 
                items={['النشاط الإداري والتنظيم']} 
                icon={Landmark} 
                color="blue" 
             />
             <CategoryCard 
                title="القوانين التنظيمية للمجالس" 
                items={['111.14 (الجهات)', '112.14 (العمالات)', '113.14 (الجماعات)']} 
                icon={BookOpen} 
                color="emerald" 
             />
             <CategoryCard 
                title="قوانين الانتخابات" 
                items={['قانون 59.11 أعضاء الجماعات']} 
                icon={CheckSquare} 
                color="purple" 
             />
          </div>
        </div>

        {/* Interactive Features Grid */}
        <div>
          <h3 className="text-[19px] font-extrabold text-[#0a192f] mb-6 flex items-center gap-2">
             <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
             الخدمات والموارد التفاعلية
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <DashboardCard 
            title="الفيديوهات التعليمية المدعمة"
            description="شروحات بصرية وصوتية مفصلة مولدة بالذكاء الاصطناعي لتبسيط المفاهيم المعقدة."
            icon={Bot}
            color="blue"
            highlight={
              <div className="mt-4 flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white ring-4 ring-blue-100 flex-shrink-0 relative overflow-hidden">
                     <Bot className="w-6 h-6 z-10" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-900">مساعدك الذكي</p>
                    <p className="text-xs text-blue-700">شرح "الصفقات العمومية"</p>
                  </div>
                </div>
                <button className="text-blue-600 bg-white p-2 rounded-full shadow-sm hover:bg-blue-600 hover:text-white transition shrink-0">
                  <Play className="w-4 h-4 fill-current" />
                </button>
              </div>
            }
          />

          <DashboardCard 
            title="الدورات التكوينية المستمرة"
            description="مسارات تكوين مصنفة تغطي كافة مجالات التدبير الإداري والمالي للجماعات."
            icon={GraduationCap}
            color="emerald"
            highlight={
              <div className="mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
                <div className="flex justify-between text-xs mb-1.5 font-bold text-gray-700">
                  <span>دورة: مالية الجماعات الترابية</span>
                  <span className="text-emerald-600">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full transition-all" style={{ width: '75%' }}></div>
                </div>
              </div>
            }
          />

          <DashboardCard 
            title="الوثائق والمستندات القانونية"
            description="مكتبة شاملة ومصنفة تضم كافة المراسيم القوانين التنظيمية، والدوريات الجاهزة للتحميل."
            icon={FileText}
            color="amber"
            highlight={
              <div className="mt-4 flex flex-wrap gap-2">
                 <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-bold border border-amber-200">المرجع التنظيمي 113.14</span>
                 <span className="bg-amber-100 text-amber-800 text-xs px-2.5 py-1 rounded-md font-bold border border-amber-200">دورية الداخلية</span>
              </div>
            }
          />

          <DashboardCard 
            title="اجتياز الاختبارات وإصدار الشهادات"
            description="نظام محاكاة تفاعلي لتقييم المكتسبات مع إصدار تلقائي لشهادات النجاح المعتمدة."
            icon={Award}
            color="purple"
            highlight={
              <div className="mt-4 flex items-center gap-4 bg-purple-50 px-3 py-3 rounded-lg border border-purple-100">
                 <div className="bg-white p-2 rounded shadow-sm shrink-0">
                   <Award className="w-6 h-6 text-purple-600" />
                 </div>
                 <div className="flex-1">
                   <p className="text-sm font-bold text-purple-900">شهادة التدبير المالي</p>
                   <p className="text-xs text-purple-700">جاهزة للتحميل الآن</p>
                 </div>
                 <button className="text-[11px] text-white bg-purple-600 px-3 py-1.5 rounded-md font-bold hover:bg-purple-700 transition shadow-sm shrink-0">تنزيل</button>
              </div>
            }
          />

        </div>
        </div>
      </div>
    </div>
  );
}

function PlaceholderView({ title }: { title: string }) {
  return (
    <div className="flex-1 flex items-center justify-center flex-col text-gray-400 p-8 h-full bg-[#f8f9fa]">
      <div className="bg-white p-8 rounded-full border border-gray-100 shadow-sm mb-4">
        <Layers className="w-16 h-16 text-gray-300" />
      </div>
      <h2 className="text-2xl font-bold text-[#0a192f] mb-2">{title}</h2>
      <p className="text-sm text-gray-500 font-medium max-w-md text-center leading-relaxed">
        يتم حالياً تجهيز الموارد الرقمية، الفيديوهات التفاعلية، والنصوص المبسطة الخاصة بهذا القسم من طرف فريق إعداد المحتوى.
      </p>
    </div>
  );
}


// --- Helper Components ---

function CategoryCard({title, items, icon: Icon, color, onClick}: any) {
  const colorStyles: any = {
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  };
  const theme = colorStyles[color];

  return (
     <div onClick={onClick} className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md cursor-pointer transition-shadow group flex flex-col">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-transform group-hover:scale-110 shrink-0 ${theme}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h4 className="font-extrabold text-[#0a192f] text-[15px] mb-4 leading-tight">{title}</h4>
        <ul className="flex flex-col gap-2.5 mt-auto">
           {items.map((item: string) => (
             <li key={item} className="text-[12px] text-gray-500 font-bold flex items-center gap-2 before:content-[''] before:w-1.5 before:h-1.5 before:bg-gray-300 before:rounded-full group-hover:before:bg-emerald-500 before:transition-colors">
               {item}
             </li>
           ))}
        </ul>
     </div>
  );
}

function MenuToggle({ label, icon: Icon, isOpen, isActive, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-2.5 mx-2 rounded-lg transition-colors text-right relative ${
        isActive || isOpen ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
      style={{ width: 'calc(100% - 16px)' }}
    >
      <div className="flex items-center gap-3">
        <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-amber-400' : 'text-gray-400'}`} />
        <span className={`text-[13px] font-bold truncate ${isActive ? 'text-white' : ''}`} title={label}>{label}</span>
      </div>
      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </button>
  );
}

function MenuSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <h3 className="px-4 text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-wider">{title}</h3>
      <div className="flex flex-col gap-1">
        {children}
      </div>
    </div>
  );
}

function MenuItem({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg transition-colors text-right relative ${
        active 
          ? 'bg-gradient-to-r from-emerald-600/20 to-emerald-600/5 text-emerald-400' 
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
      style={{ width: 'calc(100% - 16px)' }}
    >
      {active && <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-emerald-500 rounded-l-full shadow-sm shadow-emerald-500"></div>}
      <Icon className={`w-5 h-5 ${active ? 'text-emerald-400' : 'text-gray-400'}`} />
      <span className={`text-sm font-semibold ${active ? 'text-white' : ''}`}>{label}</span>
    </button>
  );
}

function SubMenuItem({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors text-right text-[13px] font-semibold
      ${active ? 'bg-amber-500/10 text-amber-400' : 'text-gray-400 hover:bg-white/5 hover:text-gray-100'}`}
    >
      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? 'bg-amber-400 shadow-[0_0_5px_rgba(251,191,36,0.6)]' : 'bg-gray-600'}`}></div>
      <span className="truncate">{label}</span>
    </button>
  );
}

function SectionHeader({ title, icon: Icon, color, noMargin = false }: { title: string, icon: any, color: 'emerald'|'blue'|'amber'|'purple', noMargin?: boolean }) {
  const colorMap = {
    emerald: 'text-emerald-600 bg-emerald-100',
    blue: 'text-blue-600 bg-blue-100',
    amber: 'text-amber-600 bg-amber-100',
    purple: 'text-purple-600 bg-purple-100',
  };
  const iconStyle = colorMap[color];
  
  return (
    <h3 className={`text-[19px] font-extrabold text-[#0a192f] flex items-center gap-3 ${noMargin ? '' : 'mb-5'}`}>
      <div className={`p-2 rounded-lg shrink-0 ${iconStyle}`}>
        <Icon className="w-5 h-5" />
      </div>
      {title}
    </h3>
  );
}

function ResourceCard({ icon: Icon, title, description, tags, action, actionIcon: ActionIcon, color }: any) {
  const colorMap:any = {
    gray: 'text-gray-600 bg-gray-50 border-gray-200 hover:border-gray-300',
    blue: 'text-blue-600 bg-blue-50 border-blue-200 hover:border-blue-300',
  };
  const c = colorMap[color];
  return (
    <div className={`p-6 rounded-2xl border transition-all ${c} cursor-pointer group flex flex-col h-full bg-white hover:shadow-md`}>
      <div className="flex items-start gap-4 mb-4">
        <div className={`p-3.5 rounded-xl shrink-0 ${color === 'gray' ? 'bg-gray-100 text-gray-700' : 'bg-blue-100 text-blue-700'}`}>
           <Icon className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-extrabold text-[#0a192f] text-lg mb-1.5">{title}</h4>
          <p className="text-gray-500 text-[13px] leading-relaxed font-medium">{description}</p>
        </div>
      </div>
      <div className="mt-auto pt-5 flex items-center justify-between border-t border-gray-100/60">
        <div className="flex gap-1.5 flex-wrap">
          {tags.map((t: string) => <span key={t} className="text-[10px] px-2 py-0.5 bg-gray-100/80 text-gray-600 rounded font-bold border border-gray-200/50">{t}</span>)}
        </div>
        <button className={`text-[13px] font-extrabold flex items-center gap-1.5 ${color === 'gray' ? 'text-gray-700 group-hover:text-black' : 'text-blue-700 group-hover:text-blue-900'} shrink-0`}>
           {action} <ActionIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function MediaCard({ title, duration, type, thumbnailClass, progress, BotIcon, audioOnly = false }: any) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm group cursor-pointer hover:shadow-md transition">
      <div className={`h-[140px] ${thumbnailClass} relative flex items-center justify-center w-full overflow-hidden`}>
        {audioOnly ? (
           <Headphones className="w-12 h-12 text-white opacity-80" />
        ) : (
           <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
        )}
        
        {BotIcon && (
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur text-blue-800 text-[10px] px-2 py-1 rounded flex items-center gap-1 font-extrabold shadow-sm">
            <Bot className="w-3 h-3" />
            شرح AI
          </div>
        )}
        <div className="absolute bottom-3 left-3 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded font-mono font-bold tracking-widest backdrop-blur-sm">
          {duration}
        </div>
      </div>
      <div className="p-5 flex flex-col items-start min-h-[140px]">
        <div className="text-[11px] font-extrabold text-blue-600 mb-1.5 bg-blue-50 px-2 py-0.5 rounded">{type}</div>
        <h4 className="font-extrabold text-[#0a192f] text-[14px] leading-snug mb-3 flex-1">{title}</h4>
        
        {progress !== undefined && (
          <div className="flex items-center gap-2 w-full mt-auto">
            <div className="flex-1 bg-gray-100 rounded-full h-1.5 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-700 ${progress === 100 ? 'bg-emerald-500' : progress > 0 ? 'bg-amber-400' : 'bg-transparent'}`} 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className="text-[10px] font-bold text-gray-500 w-8 text-left">{progress}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ListResourceItem({ title, date, type, fileType = "PDF", isLast = false }: any) {
  const isWord = fileType.toLowerCase() === 'word';
  return (
    <div className={`flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition cursor-pointer group ${!isLast ? 'border-b border-gray-100' : ''}`}>
      <div className="flex items-start gap-4">
        <div className={`mt-0.5 flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${isWord ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-500'}`}>
          <FileText className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-[#0a192f] text-[14px] group-hover:text-emerald-700 transition-colors leading-relaxed">{title}</h4>
          <div className="flex gap-2 items-center text-[11px] text-gray-500 mt-1.5 font-bold">
            <span className={`px-2 py-0.5 rounded ${isWord ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`}>
              {fileType}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{type}</span>
            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
            <span>{date}</span>
          </div>
        </div>
      </div>
      <button className="text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 p-2.5 rounded-full transition shrink-0 opacity-50 group-hover:opacity-100">
        <Download className="w-4 h-4" />
      </button>
    </div>
  );
}

function DashboardCard({ 
  title, 
  description, 
  icon: Icon, 
  color, 
  highlight 
}: any) {
  
  const colorMap: any = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', hover: 'hover:border-blue-300' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', hover: 'hover:border-emerald-300' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-500', hover: 'hover:border-amber-300' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-600', hover: 'hover:border-purple-300' }
  };

  const theme = colorMap[color];

  return (
    <div className={`bg-white border border-gray-100 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md ${theme.hover} group cursor-pointer flex flex-col h-full`}>
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center ${theme.bg} ${theme.text} transition-transform group-hover:scale-110`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 mt-1">
          <h3 className="text-[17px] font-extrabold text-[#0a192f] mb-1.5 leading-tight">{title}</h3>
          <p className="text-gray-500 text-[13px] leading-relaxed font-medium">{description}</p>
        </div>
      </div>
      <div className="mt-auto pt-2">
        {highlight}
      </div>
    </div>
  );
}

