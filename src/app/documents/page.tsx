import Header from '@/components/layout/header';
import DocumentProcessor from '@/components/documents/document-processor';

export default function DocumentsPage() {
  return (
    <div className="flex flex-col h-full">
      <Header>
        <h1 className="text-xl font-semibold md:text-2xl font-headline">
          Document Processing
        </h1>
      </Header>
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
        <DocumentProcessor />
      </main>
    </div>
  );
}
