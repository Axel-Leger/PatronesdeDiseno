import { FetchAdapter } from "./clases/FetchAdapter";
import { AxiosAdapter } from "./clases/AxiosAdaper";
import { SimpleHttpClient } from "./clases/SimpleHttpClient";

export async function runAdapter() {
    console.log("=== ADAPTER ===");

    // prueba gratuita de servicio llamado JSONPlaceholder
    const url = "https://jsonplaceholder.typicode.com/todos/1"
    
    type Todo = {userId: number,
                id: number,
                title: string,
                completed: boolean
    }


    // prueba 1
    const httpClient = new SimpleHttpClient(new FetchAdapter())


    const todoFetch = await httpClient.get<Todo>(url)
    console.log("Respuesta con FetchAdapter:", todoFetch);

    httpClient.setAdapter(new AxiosAdapter())
    const todoAxios = await httpClient.get<Todo>(url)
    console.log(" Respuesta con AxiosAdapter:", todoAxios);
    

    console.log("=======================================");
}
