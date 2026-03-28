import { HfInference } from "@huggingface/inference";

const client = new HfInference(import.meta.env.VITE_HF_TOKEN);

const heroModels = [
  { id: "black-forest-labs/FLUX.1-schnell", modelId: "black-forest-labs/FLUX.1-schnell", pipeline_tag: "text-to-image", downloads: 5400000, likes: 24500, lastModified: new Date().toISOString() },
  { id: "HuggingFaceH4/zephyr-7b-beta", modelId: "HuggingFaceH4/zephyr-7b-beta", pipeline_tag: "conversational", downloads: 3200000, likes: 12100, lastModified: new Date(Date.now() - 864000000).toISOString() },
  { id: "stabilityai/stable-diffusion-xl-base-1.0", modelId: "stabilityai/stable-diffusion-xl-base-1.0", pipeline_tag: "text-to-image", downloads: 9800000, likes: 31000, lastModified: new Date(Date.now() - 1564000000).toISOString() },
  { id: "mistralai/Mistral-7B-Instruct-v0.2", modelId: "mistralai/Mistral-7B-Instruct-v0.2", pipeline_tag: "text-generation", downloads: 6700000, likes: 18900, lastModified: new Date(Date.now() - 2564000000).toISOString() },
  { id: "google/gemma-2b-it", modelId: "google/gemma-2b-it", pipeline_tag: "conversational", downloads: 4100000, likes: 9500, lastModified: new Date(Date.now() - 564000000).toISOString() },
  { id: "Qwen/Qwen2.5-7B-Instruct", modelId: "Qwen/Qwen2.5-7B-Instruct", pipeline_tag: "conversational", downloads: 2800000, likes: 8200, lastModified: new Date(Date.now() - 164000000).toISOString() }
];

export const getModels = async (cat, keyword) => {
  try {
    let url = "https://huggingface.co/api/models?sort=likes&direction=-1&limit=20&other=warm";
    if (cat) url = url + "&filter=" + cat;
    if (keyword) url = url + "&search=" + keyword;

    const res = await fetch(url);
    const liveData = await res.json();
    
    let combined = [...heroModels, ...liveData];
    
    if (cat) combined = combined.filter(m => m.pipeline_tag === cat);
    if (keyword) {
      const text = keyword.toLowerCase();
      combined = combined.filter(m => 
        (m.modelId && m.modelId.toLowerCase().includes(text)) || 
        (m.pipeline_tag && m.pipeline_tag.toLowerCase().includes(text))
      );
    }
    
    const uniqueModels = Array.from(new Map(combined.map(item => [item.modelId, item])).values());
    
    return uniqueModels;
  } catch (err) {
    console.log(err);
    return heroModels; 
  }
};

export const getDatasets = async (mod, fmt, keyword) => {
  try {
    let url = "https://huggingface.co/api/datasets?sort=downloads&direction=-1&limit=24";
    if (mod) url = url + "&filter=" + mod.toLowerCase();
    if (fmt) url = url + "&filter=" + fmt.toLowerCase();
    if (keyword) url = url + "&search=" + keyword;

    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const getSpaces = async (keyword) => {
  try {
    let url = "https://huggingface.co/api/spaces?sort=likes&direction=-1&limit=24";
    if (keyword) url = url + "&search=" + keyword;

    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    console.log(err);
    return [];
  }
};