import { useCallback, useState } from 'react';
import { readStorage, writeStorage } from '../core/storage';
import type { StorageKey } from '../core/storage';

/** useState that is loaded from and saved to localStorage. `load` must accept anything (including undefined). */
export function usePersistentState<T>(key: StorageKey, load: (raw: string | undefined) => T, save: (value: T) => string = String) {
  const [value, setValue] = useState<T>(() => load(readStorage(key)));

  const update = useCallback(
    (next: T) => {
      setValue(next);
      writeStorage(key, save(next));
    },
    [key, save]
  );

  return [value, update] as const;
}
