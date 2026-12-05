export default function Dashboard() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Welcome Banner */}
      <section className="glass-panel p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">👋 صباح الخير، أحمد!</h2>
          <p className="text-slate-400 text-lg">لديك اليوم <span className="text-white font-medium">3 محاضرات</span> و <span className="text-white font-medium">مهمتين</span>.</p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Next Lecture */}
          <section>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                المحاضرة القادمة
              </h3>
              <a href="/schedule" className="text-sm text-blue-400 hover:text-blue-300">الجدول الكامل</a>
            </div>
            
            <div className="glass-panel glass-panel-interactive p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-l-4 border-l-blue-500">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge badge-info">CS201</span>
                  <h4 className="text-lg font-semibold">برمجة كائنية (OOP)</h4>
                </div>
                <p className="text-slate-400 text-sm flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  قاعة 304 - مبنى الحاسبات
                </p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-2xl font-bold text-white">09:00 ص</div>
                <div className="text-sm text-blue-400">تبدأ بعد 15 دقيقة</div>
              </div>
            </div>
          </section>

          {/* Today's Tasks */}
          <section>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-violet-400"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
                مهام اليوم
              </h3>
              <a href="/tasks" className="text-sm text-violet-400 hover:text-violet-300">كل المهام</a>
            </div>
            
            <div className="space-y-3">
              {/* Task 1 */}
              <div className="glass-panel glass-panel-interactive p-4 flex items-center gap-4">
                <div className="w-6 h-6 rounded-full border-2 border-slate-600 flex-shrink-0 cursor-pointer hover:border-blue-400 transition-colors"></div>
                <div className="flex-1">
                  <h4 className="font-medium">تسليم واجب قواعد البيانات (SQL)</h4>
                  <p className="text-sm text-slate-400">CS301 - متبقي 3 ساعات</p>
                </div>
                <span className="badge badge-urgent">عاجل</span>
              </div>
              
              {/* Task 2 */}
              <div className="glass-panel glass-panel-interactive p-4 flex items-center gap-4">
                <div className="w-6 h-6 rounded-full border-2 border-slate-600 flex-shrink-0 cursor-pointer hover:border-blue-400 transition-colors"></div>
                <div className="flex-1">
                  <h4 className="font-medium">Push كود مشروع الـ Backend</h4>
                  <p className="text-sm text-slate-400">CS410 - فريق العمل</p>
                </div>
                <span className="badge badge-warning">اليوم</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (Sidebar metrics) */}
        <div className="space-y-8">
          
          {/* Progress */}
          <section className="glass-panel p-6">
            <h3 className="font-semibold mb-6 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
              تقدم المواد هذا الأسبوع
            </h3>
            
            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>قواعد البيانات</span>
                  <span className="font-mono text-blue-400">80%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>برمجة كائنية</span>
                  <span className="font-mono text-violet-400">60%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-violet-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>شبكات الحاسب</span>
                  <span className="font-mono text-amber-400">30%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-amber-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Tip */}
          <section className="glass-panel p-6 bg-gradient-to-br from-slate-800/80 to-blue-900/20 border-blue-500/20">
            <h3 className="font-semibold mb-3 flex items-center gap-2 text-blue-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
              تلميحة ذكية
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              لاحظت أنك تقضي وقتاً طويلاً في مراجعة الجانب النظري من قواعد البيانات. قمت بتوليد 5 أسئلة سريعة لك لاختبار معلوماتك قبل الكويز غداً!
            </p>
            <button className="mt-4 w-full py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-sm font-medium rounded-lg transition-colors">
              ابدأ الاختبار السريع
            </button>
          </section>

        </div>
      </div>
    </div>
  );
}
