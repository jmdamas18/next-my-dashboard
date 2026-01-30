'use client';

import { useAppSelector } from '@/app/store';
import { SimpleWidget } from './SimpleWidget';
import { IoCartOutline } from 'react-icons/io5';

export const WidgetsGrid = () => {
  const isCart = useAppSelector(state => state.counter.count);

  return (
    <div className="flex flex-wrap items-center justify-center w-full h-full my-3 gap-3">
      <SimpleWidget title={`${isCart}`} subTitle="Products Added" label="Counter" icon={<IoCartOutline className="text-blue-500" size={50} />} href="/dashboard/counter" />
    </div>
  );
};
