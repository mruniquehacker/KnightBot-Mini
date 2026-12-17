/**
 * vv2 — reveal a view-once message into the command user's DM.
 * .vv still reveals it in the same chat.
 */

const { unwrapViewOnce, logNoKey, NO_KEY_TEXT, getViewOnceMedia } = require('../../utils/viewOnce');

function dmJid(extra, msg) {
  let jid = extra?.sender || msg.key.participant || msg.key.remoteJid || '';
  if (String(jid).endsWith('@g.us')) {
    jid = msg.key.participant || '';
  }
  return String(jid).replace(/:\d+@/, '@');
}

module.exports = {
  name: 'vv2',
  category: 'general',
  description: 'Reveal a view-once message into your DM',
  usage: '.vv2 (reply to view-once message)',

  async execute(sock, msg, args, extra) {
    const chatId = msg.key.remoteJid;
    const fail = (text) => sock.sendMessage(chatId, { text }, { quoted: msg });

    try {
      const ctx = msg.message?.extendedTextMessage?.contextInfo
        || msg.message?.imageMessage?.contextInfo
        || msg.message?.videoMessage?.contextInfo
        || msg.message?.buttonsResponseMessage?.contextInfo
        || msg.message?.listResponseMessage?.contextInfo;

      if (!ctx?.quotedMessage || !ctx?.stanzaId) {
        return fail('🗑️ Reply to a *view-once* message.\nIt will be sent to your DM.');
      }

      const quotedMsg = ctx.quotedMessage;
      const hasViewOnce =
        !!quotedMsg.viewOnceMessageV2 ||
        !!quotedMsg.viewOnceMessageV2Extension ||
        !!quotedMsg.viewOnceMessage ||
        !!quotedMsg.viewOnce ||
        !!quotedMsg?.imageMessage?.viewOnce ||
        !!quotedMsg?.videoMessage?.viewOnce ||
        !!quotedMsg?.audioMessage?.viewOnce;

      if (!hasViewOnce) {
        return fail('❌ This is not a view-once message!');
      }

      const { actualMsg, mtype: quotedType } = unwrapViewOnce(quotedMsg);

      const dest = dmJid(extra, msg);
      if (!dest || dest.endsWith('@g.us') || dest.endsWith('@broadcast')) {
        return fail('❌ Could not find your DM.');
      }

      const got = await getViewOnceMedia(ctx, actualMsg, quotedType);
      if (!got && !quotedType) {
        return fail('❌ Unsupported view-once message type.');
      }
      if (!got) {
        logNoKey('vv2', msg, ctx, actualMsg[quotedType]);
        return fail(NO_KEY_TEXT.replace('.vv', '.vv2'));
      }

      const { buffer, mtype, caption } = got;
      const payload = /video/.test(mtype)
        ? { video: buffer, caption, mimetype: 'video/mp4' }
        : /image/.test(mtype)
          ? { image: buffer, caption, mimetype: 'image/jpeg' }
          : { audio: buffer, ptt: true, mimetype: 'audio/ogg; codecs=opus' };

      await sock.sendMessage(dest, payload);

      if (dest !== chatId) {
        await sock.sendMessage(chatId, { text: '✅ Sent to your DM.' }, { quoted: msg });
      }
    } catch (error) {
      console.error('Error in vv2 command:', error);
      await fail('❌ Error processing view-once message: ' + (error.message || 'Unknown error'));
    }
  }
};
