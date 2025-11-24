import axios, {AxiosInstance} from "axios";
import { IHttpClient } from "../interfaces/IHttpClient";

export class AxiosAdapter implements IHttpClient {
    private client: AxiosInstance;

    constructor(client?: AxiosInstance){
        this.client = client ?? axios.create()
    }

    async get<T>(url: string): Promise<T>{
        const res = await this.client.get<T>(url)
        return res.data as T
    }
}