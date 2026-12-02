import { Injectable } from "@nestjs/common";
import { InjectBot } from "nestjs-telegraf";
import { adminchatid } from "../util/config";
import { Telegraf } from "telegraf";
import { InjectEventEmitter } from "nest-emitter";
import { EventEmitterType } from "../events";
import mdLoader from "../util/mdLoader";

// 400 errors meaning the bot can't post to the chat anymore
const UNREACHABLE_CHAT_ERRORS = [
  "Bad Request: chat not found",
  "Bad Request: TOPIC_CLOSED",
  "Bad Request: CHAT_WRITE_FORBIDDEN",
  "Bad Request: not enough rights to send text messages to the chat"
];

@Injectable()
export class TelegramService {
  constructor(
    @InjectBot() private bot: Telegraf<any>,
    @InjectEventEmitter()
    private readonly eventEmitter: EventEmitterType
  ) {}

  async onApplicationBootstrap() {
    const commands = (await mdLoader("help"))
      .split("\n")
      .map((line: string) => {
        if (line.startsWith("*/")) {
          const command = line.replace("* ", "*/ ").split("*/");
          const description = line.split("* ");
          return { command: command[1], description: description[1] };
        }
      })
      .filter((anyValue) => typeof anyValue !== "undefined");

    await this.bot.telegram.setMyCommands(commands);
  }

  async sendRss(chatId: number, link: string) {
    try {
      await this.bot.telegram.sendMessage(chatId, link);
    } catch (error) {
      if (error.response?.error_code === 429) {
        throw error;
      }
      if (
        error.response?.error_code === 403 ||
        UNREACHABLE_CHAT_ERRORS.includes(error.response?.description)
      ) {
        this.eventEmitter.emit("disableAllFeeds", {
          chatId: chatId,
          disable: true,
          reason: "chat"
        });
        return await this.sendAdminMessage("Disabling all feeds for " + chatId);
      } else if (error.response?.parameters?.migrate_to_chat_id) {
        const newChatId = error.response.parameters.migrate_to_chat_id;
        this.eventEmitter.emit("migrateChat", {
          chatId: chatId,
          newChatId: newChatId
        });
        await this.sendAdminMessage(
          `Migrated chat from ${chatId} to ${newChatId}`
        );
      } else {
        await this.sendAdminMessage(JSON.stringify(error));
      }
    }
  }

  async sendAdminMessage(msg: string) {
    if (!adminchatid) return;
    await this.sendRss(adminchatid, msg);
  }
}
