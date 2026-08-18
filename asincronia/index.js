/*callbalck
-> llamarse de vuelta. es una funcion que se envia como argumento dentro de otra funcion 
*/
import { primeraFuncion, segundaFuncion, terceraFuncion} from "./src/controllers/funciones.js"

function main(primeraFuncion, segundaFuncion, terceraFuncion){
    setTimeout(()=>{
        primeraFuncion() 
    }, 2000)
    setTimeout(()=>{
        terceraFuncion()
    }, 1000)
    setTimeout(()=>{
        segundaFuncion() 
    }, 600)

}

main(primeraFuncion, segundaFuncion, terceraFuncion)