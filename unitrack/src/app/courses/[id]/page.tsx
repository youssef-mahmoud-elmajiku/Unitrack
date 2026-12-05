type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function CourseDetails({ params }: PageProps) {
  const resolvedParams = await params;
  const courseId = resolvedParams.id;
  
  // Mock course data
  const course = {
    id: courseId,
    code: "CS301",
    name: "قواعد البيانات",
    prof: "د. أحمد محمد",
    room: "القاعة 304",
    description: "مقدمة في تصميم وبناء قواعد البيانات العلائقية باستخدام SQL.",
    color: "from-blue-500 to-cyan-400",
  };

  const materials = [
    { id: 1, title: "محاضرة 1 - SQL Basics", type: "pdf", date: "منذ يومين", hasAiSummary: true },
    { id: 2, title: "محاضرة 2 - Joins & Queries", type: "video", date: "منذ أسبوع", hasAiSummary: true },
    { id: 3, title: "شيت التمارين الأول", type: "doc", date: "منذ أسبوعين", hasAiSummary: false },
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      
      {/* Course Header */}
      <section className="glass-panel overflow-hidden relative">
        <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${course.color}`}></div>
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="p-8 relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="badge bg-blue-500/20 text-blue-400 border-blue-500/30">{course.code}</span>
              <h2 className="text-3xl font-bold text-white">{course.name}</h2>
            </div>
            <p className="text-slate-400 flex items-center gap-2 mt-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              {course.prof}
              <span className="mx-2">•</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              {course.room}
            </p>
          </div>
          
          <div className="flex gap-3">
             <button className="glass-panel hover:bg-slate-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
               الجدول
             </button>
             <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
               رفع محتوى
             </button>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex border-t border-slate-700/50 px-4">
          <button className="px-6 py-4 text-sm font-medium text-blue-400 border-b-2 border-blue-400">المحتوى الدراسي</button>
          <button className="px-6 py-4 text-sm font-medium text-slate-400 hover:text-slate-300">المهام (2)</button>
          <button className="px-6 py-4 text-sm font-medium text-slate-400 hover:text-slate-300">المشروع</button>
          <button className="px-6 py-4 text-sm font-medium text-slate-400 hover:text-slate-300">الدرجات</button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content: Materials */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">المحتوى المرفوع</h3>
          </div>
          
          <div className="space-y-4">
            {materials.map((item) => (
              <div key={item.id} className="glass-panel p-5">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                      <p className="text-xs text-slate-400">{item.date}</p>
                    </div>
                  </div>
                  <button className="text-slate-400 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                  </button>
                </div>
                
                {item.hasAiSummary && (
                  <div className="mt-4 pt-4 border-t border-slate-700/50 flex gap-2">
                    <button className="flex-1 bg-violet-500/10 hover:bg-violet-500/20 text-violet-400 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                      ملخص الذكاء الاصطناعي
                    </button>
                    <button className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                      توليد أسئلة
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: AI Summary preview */}
        <div className="space-y-6">
          <div className="glass-panel p-6 border-violet-500/30 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10 text-violet-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
             </div>
             
             <h3 className="font-semibold text-violet-400 mb-4 flex items-center gap-2 relative z-10">
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
               آخر ملخص ذكي
             </h3>
             
             <div className="space-y-3 text-sm text-slate-300 relative z-10">
               <p className="font-medium text-white mb-2">محاضرة 1 - SQL Basics</p>
               <ul className="space-y-2 list-disc list-inside">
                 <li>أنواع الـ Joins الأساسية (Inner, Left, Right).</li>
                 <li>أهمية الـ Normalization في تصميم الجداول.</li>
                 <li>كيفية عمل الـ Indexing لتسريع الاستعلامات.</li>
               </ul>
               
               <button className="w-full mt-4 py-2 text-center text-violet-400 border border-violet-500/30 hover:bg-violet-500/10 rounded-lg transition-colors">
                 قراءة الملخص كاملاً
               </button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
