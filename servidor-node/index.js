 /* promesas -> */

import { request } from "express";

 let nueva_promesa = new Promise((request, reponse)=> {
    let estado = true
    if(estado){
        resolve(()=> {
        console.log("la promesa o peticion se desarrollo de forma correcta")})
    } else{
        reject(()=>{
            console.log("la promesa o peticion no se cumplio...")

        })
    }
 })

 nueva_promesa
 .then((status)=>{
    consule.log(status)
 })
 .catch((status)=> {
    consule.log(status)
 })

 /* try - catch*/ 