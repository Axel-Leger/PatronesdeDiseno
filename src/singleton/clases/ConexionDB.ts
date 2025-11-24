import { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
    private static instance: ConexionDB | null = null

    public host: string;
    public port: number;
    public user: string;
    public isConnected: boolean = false

    private constructor(host: string, port: number, user: string){
        this.host = host
        this.port = port
        this.user = user
    }

    public static getInstance(host = "localhost", port = 5432, user = "algo"): ConexionDB {
        if(!ConexionDB.instance) {
            ConexionDB.instance = new ConexionDB(host, port, user)
        }
        return ConexionDB.instance
    }

    public async connect(): Promise<void> {
        if(this.isConnected){
            console.log(`ConexionDB: ya estas conectado a ${this.host}:${this.port} como userName: ${this.user}`);
            return;
        }
        console.log(`ConexionDB: conectando a ${this.host}:${this.port}...`);

        // simulacion de que se conecto
        await new Promise((r)=> setTimeout(r,300))
        this.isConnected = true
        console.log("ConexionDB: conectado");
    }

    public async disconnect(): Promise<void> {
        if(!this.isConnected){
            console.log(`ConexionDB: ya esta desconectado`);
            return;
        }
        
        console.log(`ConexionDB: desconectando...`)

        // simulacion de desconexion
        await new Promise((r)=> setTimeout(r,300))
        this.isConnected = false
        console.log("ConexionDB: desconectado");
    }
}
