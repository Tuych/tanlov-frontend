// src/app/dashboard/center/courses/add/page.tsx
import { CourseForm } from '@/components/forms/CourseForm';

export default function AddCenterCoursePage() {
  return (
    <div className="container mx-auto px-4 py-10 flex justify-center">
      {/* Formaning kengligini max-w-2xl (yoki 3xl) orqali cheklaymiz */}
      <div className="w-full max-w-4xl">
        <CourseForm role="center" />
      </div>
    </div>
  );
}