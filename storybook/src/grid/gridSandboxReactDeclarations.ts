/** Typings of the parts of React example code calls, so typed hooks such as `useState<T>()` check in the editor. */
export const gridSandboxReactDeclarations = `
declare module 'react' {
    namespace React {
        type ReactNode = any;
        type ReactElement = any;
        type CSSProperties = { [property: string]: any };
        type Key = string | number;
        type FC<P = {}> = (props: P & { children?: ReactNode }) => ReactElement | null;
        type ComponentType<P = {}> = (props: P) => ReactElement | null;
        type PropsWithChildren<P = {}> = P & { children?: ReactNode };
        type ComponentProps<T> = T extends (props: infer P, ...rest: any[]) => any ? P : any;
        type HTMLAttributes<T = any> = { [attribute: string]: any };
        type SetStateAction<S> = S | ((previous: S) => S);
        type Dispatch<A> = (value: A) => void;
        type DependencyList = readonly unknown[];
        interface MutableRefObject<T> { current: T }
        interface RefObject<T> { readonly current: T | null }
        interface Context<T> { Provider: any; Consumer: any; displayName?: string }
        interface SyntheticEvent<T = any, E = any> { target: any; currentTarget: T; nativeEvent: E; preventDefault(): void; stopPropagation(): void }
        type ChangeEvent<T = any> = SyntheticEvent<T> & { target: T & { value: string; checked: boolean } };
        type MouseEvent<T = any> = SyntheticEvent<T> & { clientX: number; clientY: number; button: number; shiftKey: boolean; ctrlKey: boolean; metaKey: boolean };
        type KeyboardEvent<T = any> = SyntheticEvent<T> & { key: string; shiftKey: boolean; ctrlKey: boolean; metaKey: boolean };
        type FormEvent<T = any> = SyntheticEvent<T>;
        type FocusEvent<T = any> = SyntheticEvent<T>;
        function useState<S>(initial: S | (() => S)): [S, Dispatch<SetStateAction<S>>];
        function useState<S = undefined>(): [S | undefined, Dispatch<SetStateAction<S | undefined>>];
        function useReducer<S, A>(reducer: (state: S, action: A) => S, initial: S): [S, Dispatch<A>];
        function useRef<T>(initial: T): MutableRefObject<T>;
        function useRef<T>(initial: T | null): RefObject<T>;
        function useRef<T = undefined>(): MutableRefObject<T | undefined>;
        function useMemo<T>(factory: () => T, deps: DependencyList | undefined): T;
        function useCallback<T extends (...args: any[]) => any>(callback: T, deps: DependencyList): T;
        function useEffect(effect: () => void | (() => void), deps?: DependencyList): void;
        function useLayoutEffect(effect: () => void | (() => void), deps?: DependencyList): void;
        function useContext<T>(context: Context<T>): T;
        function useId(): string;
        function createContext<T>(value: T): Context<T>;
        function createElement(type: any, props?: any, ...children: any[]): ReactElement;
        function forwardRef<T, P = {}>(render: (props: P, ref: any) => ReactElement | null): FC<P & { ref?: any }>;
        function memo<P>(component: FC<P>): FC<P>;
        function cloneElement(element: ReactElement, props?: any, ...children: any[]): ReactElement;
        function isValidElement(value: any): boolean;
        const Fragment: any;
        const StrictMode: any;
        const Children: { map(children: any, fn: (child: any, index: number) => any): any[]; toArray(children: any): any[]; count(children: any): number };
    }
    export = React;
}
`
