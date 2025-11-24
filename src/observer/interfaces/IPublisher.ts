import { ISubscriber } from "./ISubscriber";

export interface IPublisher {
    subscriber(subscriber: ISubscriber):void;
    unsubscriber(subscriber: ISubscriber): void;
    publish(message: string):void
}