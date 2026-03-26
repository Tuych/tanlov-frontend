// src/app/dashboard/teacher/courses/edit/[id]/page.tsx

import { CourseEditForm } from '@/components/forms/CourseEditForm';

export default async function EditTeacherCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="container mx-auto px-4 py-10 flex justify-center">
      <div className="w-full max-w-4xl">
        <CourseEditForm id={id} role="teacher" />
      </div>
    </div>
  );
}