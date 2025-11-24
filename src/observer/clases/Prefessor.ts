import { IPublisher } from "../interfaces/IPublisher";
import { ISubscriber } from "../interfaces/ISubscriber";

export class Professor implements IPublisher  {
    private students: ISubscriber[] = [];


    subscriber(subscriber: ISubscriber): void {
        this.students.push(subscriber)
        console.log(`Se agrego al alumno: ${subscriber.getName()}`);
    }

    unsubscriber(subscriber: ISubscriber): void {
        this.students = this.students.filter(s => s !== subscriber)
        console.log(`Se saco al alumno: ${subscriber.getName()}`);
    }

    publish(message: string): void {
        console.log(`Profesor publico: ${message}`);
        this.students.forEach(s => s.update(message))
    }
}