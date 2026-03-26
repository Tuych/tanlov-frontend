import { CourseEditForm } from '@/components/forms/CourseEditForm';

// 1. Funksiyani async qilamiz
// 2. params tipini Promise sifatida belgilaymiz
export default async function EditCenterCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 3. params'ni await yordamida kutib olamiz
  const { id } = await params;

  return (
    // flex va justify-center orqali barcha kontentni markazga joylaymiz
    <div className="container mx-auto px-4 py-10 flex justify-center">
      {/* Formaning kengligini avvalgidek max-w-2xl bilan cheklaymiz */}
      <div className="w-full max-w-4xl">
        <CourseEditForm id={id} role="center" />
      </div>
    </div>
  );
}