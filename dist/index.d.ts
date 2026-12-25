declare type PromiseCreator<T> = () => Promise<T>;
export declare function promiseAllLimited<A>(limit: number, promiseCreators: PromiseCreator<A>[]): Promise<A[]>;
export declare function promiseAllLimited<A>(limit: number, promiseCreators: PromiseCreator<[A]>): Promise<[A]>;
export declare function promiseAllLimited<A, B>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>]): Promise<[A, B]>;
export declare function promiseAllLimited<A, B, C>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>]): Promise<[A, B, C]>;
export declare function promiseAllLimited<A, B, C, D>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>]): Promise<[A, B, C, D]>;
export declare function promiseAllLimited<A, B, C, D, E>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>]): Promise<[A, B, C, D, E]>;
export declare function promiseAllLimited<A, B, C, D, E, F>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>]): Promise<[A, B, C, D, E, F]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>]): Promise<[A, B, C, D, E, F, G]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>]): Promise<[A, B, C, D, E, F, G, H]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>]): Promise<[A, B, C, D, E, F, G, H, I]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I, J>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>, PromiseCreator<J>]): Promise<[A, B, C, D, E, F, G, H, I, J]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I, J, K>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>, PromiseCreator<J>, PromiseCreator<K>]): Promise<[A, B, C, D, E, F, G, H, I, J, K]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I, J, K, L>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>, PromiseCreator<J>, PromiseCreator<K>, PromiseCreator<L>]): Promise<[A, B, C, D, E, F, G, H, I, J, K, L]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I, J, K, L, M>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>, PromiseCreator<J>, PromiseCreator<K>, PromiseCreator<L>, PromiseCreator<M>]): Promise<[A, B, C, D, E, F, G, H, I, J, K, L, M]>;
export declare function promiseAllLimited<A, B, C, D, E, F, G, H, I, J, K, L, M, N>(limit: number, promiseCreators: [PromiseCreator<A>, PromiseCreator<B>, PromiseCreator<C>, PromiseCreator<D>, PromiseCreator<E>, PromiseCreator<F>, PromiseCreator<G>, PromiseCreator<H>, PromiseCreator<I>, PromiseCreator<J>, PromiseCreator<K>, PromiseCreator<L>, PromiseCreator<M>, PromiseCreator<N>]): Promise<[A, B, C, D, E, F, G, H, I, J, K, L, M, N]>;
export declare type SettledResult<T> = {
    status: 'fulfilled';
    value: T;
} | {
    status: 'rejected';
    reason: any;
};
/**
 * Like `Promise.allSettled` with a limit: runs all jobs, also after a job fails.
 * A failed job does not reject the returned promise, so check the results for `rejected`.
 */
export declare function promiseAllSettledLimited<T extends unknown[] | []>(limit: number, promiseCreators: {
    [K in keyof T]: PromiseCreator<T[K]>;
}): Promise<{
    [K in keyof T]: SettledResult<T[K]>;
}>;
export {};
//# sourceMappingURL=index.d.ts.map