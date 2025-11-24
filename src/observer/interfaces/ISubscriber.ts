export interface ISubscriber {
    update(message: string):void;
    getName(): string;
}