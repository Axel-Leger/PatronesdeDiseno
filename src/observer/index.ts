import { Professor } from "./clases/Prefessor";
import { Student } from "./clases/Student";

export async function runObserver(){
    console.log("\n=== OBSERVER ===");

    const profesor = new Professor()
    const juan = new Student("Juan")
    const maria = new Student("Maria")

    profesor.subscriber(juan)
    profesor.subscriber(maria)

    profesor.publish("Tarea 1: Leer algo")
    profesor.unsubscriber(maria)
    profesor.publish("Tarea 2: Leer otra cosa")    

    console.log("==========================================");
    
}