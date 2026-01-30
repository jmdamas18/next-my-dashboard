import { WidgetsGrid } from '@/app/components';

export const metadata = {
  title: 'Dashboard Main',
  description: 'Main page of the dashboard'
};

export default function MainPage() {
  return (
    <div className="flex flex-col h-full w-full">
      <h1 className="text-3xl my-2">
        Dashboard <small className="text-blue-500">(General Information)</small>
      </h1>

      <WidgetsGrid />
    </div>
  );
}
