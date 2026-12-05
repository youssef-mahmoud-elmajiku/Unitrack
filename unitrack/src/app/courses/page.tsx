export default function Courses() {
  const courses = [
    {
      id: "cs301",
      code: "CS301",
      name: "قواعد البيانات",
      prof: "د. أحمد محمد",
      color: "from-blue-500 to-cyan-400",
      progress: 80,
      tasks: 2,
    },
    {
      id: "cs201",
      code: "CS201",
      name: "برمجة كائنية",
      prof: "د. سارة خالد",
      color: "from-violet-500 to-fuchsia-400",
      progress: 60,
      tasks: 1,
    },
    {
      id: "cs410",
      code: "CS410",
      name: "شبكات الحاسب",
      prof: "د. عمر محمود",
      color: "from-amber-500 to-orange-400",
      progress: 30,
      tasks: 0,
    }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2 text-white">المواد الدراسية</h2>
          <p className="text-slate-400">الفصل الدراسي: خريف 2026</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          إضافة مادة
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <a href={`/courses/${course.id}`} key={course.id} className="glass-panel glass-panel-interactive block overflow-hidden group">
            <div className={`h-2 w-full bg-gradient-to-r ${course.color}`}></div>
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <span className="badge bg-slate-800 text-slate-300 border-slate-700">{course.code}</span>
                {course.tasks > 0 && (
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-red-500/20 text-red-400 text-xs font-bold">
                    {course.tasks}
                  </span>
                )}
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{course.name}</h3>
                <p className="text-sm text-slate-400">{course.prof}</p>
              </div>

              <div className="pt-4 border-t border-slate-700/50">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-400">التقدم الإجمالي</span>
                  <span className="font-mono">{course.progress}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full bg-gradient-to-r ${course.color}`} style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
