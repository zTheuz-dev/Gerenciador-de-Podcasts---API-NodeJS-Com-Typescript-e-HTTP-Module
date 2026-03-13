import { repositoryPodcasts } from "../data/podcast-repository";

export const serverListEpisodes = async() => {

    const data = await repositoryPodcasts();

    return data;



};