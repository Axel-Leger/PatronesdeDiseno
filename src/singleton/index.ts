import { ConexionDB } from "./clases/ConexionDB";

export async function runSingleton() {
    console.log("=== SINGLETON ===");

    const conn1 = ConexionDB.getInstance("localhost1", 3306, "axel")
    await conn1.connect()
    
    const conn2 = ConexionDB.getInstance()


    console.log("¿conn1 === conn2?", conn1 === conn2);
 
    
    await conn2.disconnect()

    console.log("============================================");
    
}