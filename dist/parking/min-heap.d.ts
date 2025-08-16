export declare class MinHeap {
    private heap;
    get size(): number;
    insert(value: number): void;
    peek(): number | undefined;
    extractMin(): number | undefined;
    private bubbleUp;
    private bubbleDown;
}
