'use client';

import { useAppDispatch, useAppSelector } from '@/app/store';
import { addOne, initCounterState, removeOne } from '@/app/store/counter/counterSlice';
import { useEffect } from 'react';

interface Props {
  value?: number;
}

export interface CounterResponse {
  method: string;
  count: number;
}

const getApiCounter = async (): Promise<CounterResponse> => {
  const data = await fetch('/api/counter').then(response => response.json());
  return data;
};

export const CartCounter = ({ value = 0 }: Props) => {
  const count = useAppSelector(state => state.counter.count);
  const dispatch = useAppDispatch();

  // useEffect(() => {
  //   dispatch(initCounterState(value));
  // }, [dispatch, value]);

  useEffect(() => {
    getApiCounter().then(({ count }) => {
      dispatch(initCounterState(count));
    });
  }, [dispatch]);

  return (
    <>
      <span className="text-9xl">{count}</span>

      <div className="flex flex-row gap-3">
        <button type="button" className="flex flex-row justify-center cursor-pointer rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-24 p-2" onClick={() => dispatch(addOne())}>
          +1
        </button>

        <button type="button" className="flex flex-row justify-center cursor-pointer rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-24 p-2" onClick={() => dispatch(removeOne())}>
          -1
        </button>
      </div>
    </>
  );
};
