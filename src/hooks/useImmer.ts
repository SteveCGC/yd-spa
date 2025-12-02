import { Draft, freeze, produce } from 'immer';
import { useCallback, useState } from 'react';

export type DraftFunction<S> = (draft: Draft<S>) => void;
export type Updater<S> = (arg: S | DraftFunction<S>) => void;
export type ImmerHook<S> = [S, Updater<S>];

export function useImmer<S = unknown>(initialValue: S | (() => S)): ImmerHook<S>;
export function useImmer<T>(initialValue: T) {
  const [val, updateValue] = useState(
    // 冻结初始值 对使用immer的状态进行冻结
    freeze(
      typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue,
      true,
    ),
  );

  return [
    val,
    useCallback((updater: T | DraftFunction<T>) => {
      if (typeof updater === 'function') {
        updateValue(produce(updater as DraftFunction<T>));
      } else {
        updateValue(updater);
      }
    }, []),
  ];
}
