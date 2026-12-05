import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ConsoleModelPage from '@/components/ConsoleModelPage';
import { CONSOLE_MODEL_SLUGS, consoleModelPath, getConsoleModel } from '@/data/consoleModels';
import { pageMetadata } from '@/lib/seo';

interface Props {
  params: Promise<{ modelo: string }>;
}

/** Only the consoles in the data exist; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return CONSOLE_MODEL_SLUGS.map((modelo) => ({ modelo }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const model = getConsoleModel((await params).modelo);
  if (!model) {
    return {};
  }
  return pageMetadata({
    title: model.metaTitle,
    description: model.metaDescription,
    path: consoleModelPath(model),
  });
}

export default async function ConsoleModelRoute({ params }: Props) {
  const model = getConsoleModel((await params).modelo);
  if (!model) {
    notFound();
  }
  return (
    <>
      <Navbar />
      <main>
        <ConsoleModelPage model={model} />
      </main>
    </>
  );
}
