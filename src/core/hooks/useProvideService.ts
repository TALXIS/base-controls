import { useLayoutEffect, useRef } from 'react';
import type { IServiceRegistry } from '../services/ServiceRegistry';

/** Provides `service` under `key` while the calling component is mounted; the first render's `service` is kept. */
export const useProvideService = <TMap extends object, TKey extends keyof TMap>(registry: IServiceRegistry<TMap>, key: TKey, service: TMap[TKey]): void => {
    const removeRef = useRef<() => void>();
    //provided while rendering, so this render already reads it
    if (!removeRef.current) {
        removeRef.current = registry.provide(key, service);
    }

    useLayoutEffect(() => {
        removeRef.current ??= registry.provide(key, service);
        return () => {
            removeRef.current?.();
            removeRef.current = undefined;
        };
    }, [registry]);
};
