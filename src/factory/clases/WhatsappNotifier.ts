import { INotifier } from "../interfaces/INotifier";

export class WhatsappNotifier implements INotifier {
        private validatePhone(phone: string){
        const re = /^\+\d{10,15}$/;
        return re.test(phone)
    }

    async send(to: string, message: string): Promise<void> {
        if(!this.validatePhone(to)) throw new Error("WhatsappNotifier: formato de email invalido")

        console.log(`[WHATSAPP] Enviando a ${to}: ${message}`);
        await new Promise((r)=> setTimeout(r, 150))
        console.log("[WHATSAPP] Enviando");
    }
}
