import { version } from "../../package.json";

export const delay = parseInt(process.env.DELAY)
  ? parseInt(process.env.DELAY)
  : 120;

export const chatid = process.env.CHATID && parseInt(process.env.CHATID);
export const adminchatid =
  process.env.ADMIN_CHATID && parseInt(process.env.ADMIN_CHATID);

export const logLevel =
  process.env.DEBUG === "true"
    ? ["error", "warn", "debug", "log"]
    : ["error", "warn", "log"];

export const packageVersion = version ? version : "not_found";

// how often every feed is fetched, in minutes (default: once a day)
export const feedIntervalMinutes = parseInt(process.env.FEED_INTERVAL_MINUTES)
  ? parseInt(process.env.FEED_INTERVAL_MINUTES)
  : 1440;

// optional proxy for fetching feeds, e.g. http://user:pass@host:port or socks5://host:port
export const feedProxyUrl = process.env.FEED_PROXY_URL;
