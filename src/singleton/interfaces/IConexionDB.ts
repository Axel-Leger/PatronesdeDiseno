export interface IConexionDB {
    host: string;
    port: number;
    user: string;
    isConnected: boolean;
    connect(): Promise<void>
    disconnect(): Promise<void>
}