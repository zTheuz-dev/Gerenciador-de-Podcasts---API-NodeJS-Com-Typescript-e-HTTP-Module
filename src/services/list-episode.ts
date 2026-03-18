import { repositoryPodcasts } from "../data/podcast-repository";
import { StatusCodes } from "../utils/status-code";
import { FilterPodcastModel } from "../models/filter-podcast-model";

export const serverListEpisodes = async() => {
    let reponseFormat: FilterPodcastModel = {
        statusCode: 0,
        body: []
    }

    const data = await repositoryPodcasts();
    
      reponseFormat.statusCode = data.length !== 0 ? StatusCodes.OK : StatusCodes.NoContent;
      reponseFormat.body = data;    

    return reponseFormat;



};