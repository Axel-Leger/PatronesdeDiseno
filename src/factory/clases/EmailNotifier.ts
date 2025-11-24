import { INotifier } from "../interfaces/INotifier";

export class EmailNotifier implements INotifier {
    private validateEmail(email: string){
        const re = /^\S+@\S+\.\S+$/;
        return re.test(email)
    }

    async send(to: string, message: string): Promise<void> {
        if(!this.validateEmail(to)) throw new Error("EmailNotifier: formato de email invalido")

        console.log(`[EMAIL] Enviando a ${to}: ${message}`);
        await new Promise((r)=> setTimeout(r, 150))
        console.log("[EMAIL] Enviando");
    }
}