export type ProviderId = 'runway' | 'kling' | 'veo' | 'fal';
export type VideoRequest = { prompt:string; referenceImages:string[]; resolution:'1920x1080'; durationSeconds:30; seed?:number; settings:Record<string,string|number|boolean> };
export type VideoResult = { provider:ProviderId; modelVersion:string; seed:number|null; cost:number|null; outputPath:string; nondeterministic:true };
export type ProviderAdapter = { id:ProviderId; credentialEnv:string; modelVersion:string|null; generate(request:VideoRequest):Promise<VideoResult> };

/** Core benchmark intentionally has no provider network client. Implement a credentialed adapter only in the optional AI track. */
export const unconfiguredProvider=(id:ProviderId,credentialEnv:string):ProviderAdapter=>({
  id,credentialEnv,modelVersion:null,
  async generate(){throw new Error(`${id} is not configured. Core benchmark does not call paid video APIs.`);},
});

export const optionalProviders:ProviderAdapter[]=[
  unconfiguredProvider('runway','RUNWAY_API_KEY'),unconfiguredProvider('kling','KLING_API_KEY'),
  unconfiguredProvider('veo','GOOGLE_API_KEY'),unconfiguredProvider('fal','FAL_KEY'),
];
