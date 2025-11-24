import { IHttpClient } from "../interfaces/IHttpClient";

export class FetchAdapter implements IHttpClient {
    async get<T>(url: string): Promise<T> {
        
        const res = await fetch(url)
        if(!res.ok) throw new Error(`FetchAdapter: HTTP ${res.status} ${res.statusText}`);
        const data = await res.json()
        return data as T
    }
}