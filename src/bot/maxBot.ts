import { Bot, ShareAttachment } from "@maxhub/max-bot-api";
import { log } from "../core/logger";

if (!process.env.MAX_BOT_TOKEN) throw new Error("MAX_BOT_TOKEN is missing!");

export const bot = new Bot(process.env.MAX_BOT_TOKEN);

export async function sendMessageToMax(text: string, media: string[], post_id: number) {
  const chatId = Number(process.env.MAX_CHANNEL_ID);

  const attachments = media.map(url => {
    const att = new ShareAttachment({ url });
    return att.toJson();
  });

  try {
    await bot.api.sendMessageToChat(chatId, text, { attachments });
    log.info("➡ Sent message to MAX");
  }
  catch (err) {
    log.error(`Ошибка отправки, пост id ${post_id}: `, err);
  }
}
