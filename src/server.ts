import * as http from "http";
import { app } from "./app";


const server = http.createServer (app);

server.listen(process.env.PORT, () => {
    console.log("Servidor rodando na porta " + process.env.PORT);
})