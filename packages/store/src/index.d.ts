export interface GarmentState {
    currentTextureUrl: string | null;
    garmentColor: string;
}
export interface GarmentActions {
    setTextureUrl: (url: string | null) => void;
    setGarmentColor: (color: string) => void;
    reset: () => void;
}
export declare const useGarmentStore: import("zustand").UseBoundStore<Omit<import("zustand").StoreApi<GarmentState & GarmentActions>, "subscribe"> & {
    subscribe: {
        (listener: (selectedState: GarmentState & GarmentActions, previousSelectedState: GarmentState & GarmentActions) => void): () => void;
        <U>(selector: (state: GarmentState & GarmentActions) => U, listener: (selectedState: U, previousSelectedState: U) => void, options?: {
            equalityFn?: ((a: U, b: U) => boolean) | undefined;
            fireImmediately?: boolean;
        } | undefined): () => void;
    };
}>;
