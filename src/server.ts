import * as http from "http";
import {getFilterEpisodes, getListEpisodes} from "./controllers/podcasts-controllers";
import { Routes } from "./routes/routes";

const server = http.createServer (async(req: http.IncomingMessage, res: http.ServerResponse) => {

const [baseUrl, queryString] = req.url?.split('?') ?? ["", ""];

    if(req.method === "GET" && baseUrl === Routes.LIST_EPISODES){
       await getListEpisodes(req, res)
    }

     if(req.method === "GET" && baseUrl === Routes.FILTER_EPISODES){
        await getFilterEpisodes(req, res)
    }
});

server.listen(process.env.PORT, () => {
    console.log("Servidor rodando na porta " + process.env.PORT);
})