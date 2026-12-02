import { HttpsProxyAgent } from "https-proxy-agent";
import { SocksProxyAgent } from "socks-proxy-agent";
import { proxyConfig } from "./axios";

describe("proxyConfig", () => {
  it("uses no proxy when FEED_PROXY_URL is not set", () => {
    expect(proxyConfig(undefined)).toEqual({});
    expect(proxyConfig("")).toEqual({});
  });

  it("uses an http(s) proxy agent for http urls", () => {
    const config = proxyConfig("http://user:pass@proxy.example:8080");

    expect(config.httpsAgent).toBeInstanceOf(HttpsProxyAgent);
    expect(config.httpAgent).toBe(config.httpsAgent);
    expect(config.proxy).toBe(false);
  });

  it("uses a socks proxy agent for socks urls", () => {
    const config = proxyConfig("socks5://user:pass@proxy.example:1080");

    expect(config.httpsAgent).toBeInstanceOf(SocksProxyAgent);
    expect(config.httpAgent).toBe(config.httpsAgent);
    expect(config.proxy).toBe(false);
  });
});
