import { INotifier } from "../interfaces/INotifier";

export class SmsNotifier implements INotifier {
        private validatePhone(phone: string){
        const re = /^\+\d{10,15}$/;
        return re.test(phone)
    }

    async send(to: string, message: string): Promise<void> {
        if(!this.validatePhone(to)) throw new Error("SmsNotifier: formato de email invalido")

        console.log(`[SMS] Enviando a ${to}: ${message}`);
        await new Promise((r)=> setTimeout(r, 150))
        console.log("[SMS] Enviando");
    }
}
