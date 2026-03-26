// src/app/dashboard/teacher/courses/add/page.tsx

import { CourseForm } from '@/components/forms/CourseForm'; //

export default function AddTeacherCoursePage() {
  return (
    <div className="container mx-auto px-4 py-10 flex justify-center">
      {/* w-full formaning responsivligini saqlaydi, max-w-3xl esa uni juda kengayib ketishidan to'sadi */}
      <div className="w-full max-w-4xl">
        <CourseForm role="teacher" />
      </div>
    </div>
  );
}