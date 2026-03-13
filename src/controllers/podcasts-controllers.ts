import { IncomingMessage, ServerResponse } from "http";
import { serverListEpisodes } from "../services/list-episode";
import { serviceFilterEpisodes } from "../services/filter-episodes";

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {

const content= await serverListEpisodes();


    res.writeHead(200, { "Content-Type": "application/json" });
    res.end (JSON.stringify(content));
    
};

export const getFilterEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
    ) => {


        const content = await serviceFilterEpisodes(req.url);
    
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end (JSON.stringify(content));
    }