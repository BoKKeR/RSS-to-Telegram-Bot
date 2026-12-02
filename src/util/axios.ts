import axios, { AxiosRequestConfig, AxiosResponse } from "axios";
import { HttpsProxyAgent } from "https-proxy-agent";
import { SocksProxyAgent } from "socks-proxy-agent";
import { feedProxyUrl } from "./config";

export const axiosInstance = axios.create();

// route feed requests through FEED_PROXY_URL (http(s):// or socks5://)
export const proxyConfig = (proxyUrl?: string): AxiosRequestConfig => {
  if (!proxyUrl) return {};

  const agent = proxyUrl.startsWith("socks")
    ? new SocksProxyAgent(proxyUrl)
    : new HttpsProxyAgent(proxyUrl);
  // axios' own proxy option has to be off, otherwise it ignores the agent
  return { httpAgent: agent, httpsAgent: agent, proxy: false };
};

const feedRequestConfig = proxyConfig(feedProxyUrl);

export const getFeedData = async (
  url: string
): Promise<AxiosResponse<string>> => {
  const { data } = await axios.get(url, feedRequestConfig);
  return data;
};
