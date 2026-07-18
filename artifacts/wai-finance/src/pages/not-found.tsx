export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <h1 className="text-6xl font-black text-primary mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">الصفحة غير موجودة</h2>
      <p className="text-muted-foreground max-w-md">
        عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد تكون محذوفة أو تم تغيير رابطها.
      </p>
    </div>
  );
}
