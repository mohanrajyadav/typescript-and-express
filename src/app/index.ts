import Express  from "express";
import type { Application } from "express";
 import todoRouter from './todo/routes.js'



export function createServerApplication(): Application {
    const app = Express()

    app.use(Express.json())

 app.use('/todos', todoRouter)
    
    
    return app

}