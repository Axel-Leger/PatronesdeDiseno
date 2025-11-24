import { NotifierFactory } from "./clases/NotifierFactory";
import { Channel } from "./interfaces/channel";

export async function runFactory() {
    console.log("=== FACTORY ===");

    const channels: Channel[] = ["email","sms","whatsapp"]

    const examples = {
        email: { to: "axel@ejemplo.com", msg: "Hola, Email de prueba." },
        sms: { to: "+541112223333", msg: "Hola — SMS de prueba." },
        whatsapp: { to: "+541112223333", msg: "Hola — WhatsApp de prueba." },
    };
    
    for(const ch of channels){
        const notifier = NotifierFactory.create(ch)
        const { to,msg} = ( examples as any)[ch]
        try {
            await notifier.send(to,msg)
        }catch( err){
            console.error(`Error enviado por ${ch}: `,(err as Error). message);        
        }
    }

    console.log("======================================");
    
}