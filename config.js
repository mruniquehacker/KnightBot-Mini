/**
 * Global Configuration for WhatsApp MD Bot
 */

module.exports = {
    // Bot Owner Configuration
    ownerNumber: ['9876543210'], // Add your number without + or spaces (e.g., 919876543210)
    ownerName: ['Knight Bot Mini'], // Owner names corresponding to ownerNumber array
    
    // Bot Configuration
    botName: 'Knight Bot Mini',
    prefix: '.',
    sessionName: 'session',
    sessionID: process.env.SESSION_ID || 'KnightBot!H4sIAAAAAAAAA5VV25KiSBD9l3rVGOUiXiI6YgURAQURL+jGPpRQQAFSUBQqTvjvG9jT0/OwO9v7VmRVnDx5TmbyHeQEV8hEDZh8BwXFV8hQe2RNgcAEyHUYIgq6IIAMggng17JzRqV0mifLI14L1CDWia8eI4vTSDNSqBUvwn0qor3+Bp5dUNTnDPu/AYQo6AizZMhTWFjzNCdlNmSlKV+zrLHsuysPzeWcG43GqfoGni0ixBTnkVrE6IIozEzUrCGmX6N/s4NGtdbHehl6eBRKytxMjOFmBLPECrXCmkVEP5VXygv+1+hv+lGsLOpVkXDmQxzNpdNDWFhp4s3gkcjrlZSri3EfrphA3ulXOMpRoAcoZ5g1X9ZdnwaPWW6IvavlhLeqz1ZHqS4eZrysK/1gE1oNlWj2iBr+i7rPR0zgMi9vDMstx4r7WJvhVKt0gYSDnuL31FxIffvgnXP9V+Jr+tEr6f/R/WLbbjW73awOibB3WNSbx2OKY7URhX5q7+7XE95B6Xiz987X6C/HVyGZ9dTezZwLtNwaN6tzKqrYdJyYGhsiJLvg7Ev3ZeR80oespr9jqWUKM+bLiNjpTiTOoZk5wt0xelrJRZ3YbTKx4sXx4qig6ijkdFAM7/7ZuJWqd9oPFnDLzyRbZaqq9y4X+XHKT4Efyc7bq6IUNXoAJtyzCyiKcMUoZJjkbWw86AIYXF3kU8Re6gKPOw+WyVTo9ET1lmsruOAWSugKznVt75mtErkyZ5pZeLL6BrqgoMRHVYWCBa4Yoc0KVRWMUAUmf/7VBTm6s3ff2mwC1wUhphXb5XWRERh8mPpxCX2f1Dlzm9xX2gOiYNL/DCPGcB5VrYx1Dqkf4ytSYsgqMAlhVqGfBSKKAjBhtEY/h1YhQau7sRena+O4Bl1wefmBg3a1DMRhf8CPeL4/mIjDP6pvtxYWFsW3HDHQBdnr2Vjkx9KAH3J9nuNfD9v48yfBFi9ADOKsAhOgrHrcmO401eK3g3GkadMomirRFHwW9NEY78rreZlPj94oCPVmGyvLWtkkJE71Y+GueHHvjcrYgIdEch3n7R9AwATsp3FtKHe65oYkqk+siRtRP3sI4oRTPDVqDn65uW55I6xFRt1zh7rIm/eTqaKXsZ49bKNXHSxP2TCkR/elPD1voHx7a7MF6Ip99GuyvEalQDeBwNWRJgalNByethdby8lKNT2HXr2zqaTb3T7K04tM1DKU8T5MFOo4bCuLZirP1Zu+uZYiW6p6YGt1uJKj95Z9jUz2Y1XhVze1VrWfIUavyc9ha+B/W/dOvO2w/rP7C8aPXfIv8yi7hlTctHlv4TWrVHTwMEqPkn5SNHOXWPV83zOJe8hIJ01V8Hz+1QVFBllI6KX9seQBJTgAXUBJ3basnofkN8kUZaXLTuS2lWewYtPPMdjiC6oYvBRgwg3H0mjAc2Px+TcgqkBAOwcAAA==', //Paste your session here 
    newsletterJid: '120363161513685998@newsletter', // Newsletter JID for menu forwarding
    updateZipUrl: 'https://github.com/mruniquehacker/KnightBot-Mini/archive/refs/heads/main.zip', // URL to latest code zip for .update command
    
        // Sticker Configuration
        packname: 'Knight Bot',
    
        // Bot Behavior
        selfMode: false, // Private mode - only owner can use commands
        autoRead: false,
        autoTyping: false,
        autoBio: false,
        autoSticker: false,
        autoReact: false,
        autoReactMode: 'bot',
        autoDownload: false,
        
        // Group Settings Defaults
        defaultGroupSettings: {
          antilink: false,
          antilinkAction: 'delete', // 'delete', 'kick', 'warn'
          antitag: false,
          antitagAction: 'delete',
          antiall: false, // Owner only - blocks all messages from non-admins
          antiviewonce: false,
          antibot: false,
          antibotAction: 'warn', // 'warn' | 'kick'
          anticall: false, // Anti-call feature
          antigroupmention: false, // Anti-group mention feature
          antigroupmentionAction: 'delete', // 'delete', 'kick'
          antigroupstatus: false, // Block group status posts
          antigroupstatusAction: 'delete', // 'delete', 'kick'
          antisticker: false, // Stickers not allowed in group
          antistickerAction: 'delete', // 'delete', 'kick'
          antibadword: false, // Block bad words in group
          antibadwordAction: 'delete', // 'delete', 'kick', 'warn'
          welcome: false,
          welcomeMessage: '╭╼━≪•𝙽𝙴𝚆 𝙼𝙴𝙼𝙱𝙴𝚁•≫━╾╮\n┃𝚆𝙴𝙻𝙲𝙾𝙼𝙴: @user 👋\n┃Member count: #memberCount\n┃𝚃𝙸𝙼𝙴: time⏰\n╰━━━━━━━━━━━━━━━╯\n\n*@user* Welcome to *@group*! 🎉\n*Group 𝙳𝙴𝚂𝙲𝚁𝙸𝙿𝚃𝙸𝙾𝙽*\ngroupDesc\n\n> *ᴘᴏᴡᴇʀᴇᴅ ʙʏ botName*',
          goodbye: false,
          goodbyeMessage: 'Goodbye @user 👋 We will never miss you!',
          antiSpam: false,
          antiSpamAction: 'warn', // 'warn' | 'kick'
          antidelete: false,
          detect: false,
          chatbot: false,
          suppress: false, // Members get no command reply; owner and admins still can
          autosticker: false // Auto-convert images/videos to stickers
        },
    
    // API Keys (add your own)
    apiKeys: {
      // Add API keys here if needed
      openai: '',
      deepai: '',
      remove_bg: '',
      telegram: '8834454929:AAFObZTD28Aa4w7fh3FbpPcZyPlPIkyi5ew' // @BotFather token — required for .tg / .tgsticker
    },
    
    // KnightBot Mini media API (song/video/tiktok/facebook downloaders)
    // Optional backup host via YT_API_FALLBACK_URL (none by default)
    mediaApiUrl: (process.env.YT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    mediaApiFallbackUrl: (process.env.YT_API_FALLBACK_URL || '').replace(/\/$/, ''),
    mediaApiKey: process.env.YT_API_KEY || process.env.KNIGHT_API_KEY || 'knight',
    // KnightBot public API (reactions GIFs, etc.)
    knightApiUrl: (process.env.KNIGHT_API_URL || 'https://knightbotapi.stream').replace(/\/$/, ''),
    knightApiKey: process.env.KNIGHT_API_KEY || 'knight',
    princeApiUrl: (process.env.PRINCE_API_URL || 'https://api.princetechn.com').replace(/\/$/, ''),
    princeApiKey: process.env.PRINCE_API_KEY || 'prince',

    // Message Configuration
    messages: {
      wait: '⏳ Please wait...',
      success: '✅ Success!',
      error: '❌ Error occurred!',
      ownerOnly: '👑 This command is only for bot owner!',
      adminOnly: '🛡️ This command is only for group admins!',
      groupOnly: '👥 This command can only be used in groups!',
      privateOnly: '💬 This command can only be used in private chat!',
      botAdminNeeded: '🤖 Bot needs to be admin to execute this command!',
      invalidCommand: '❓ Invalid command! Type .menu for help'
    },
    
    // Timezone
    timezone: 'Asia/Kolkata',
    
    // Limits
    maxWarnings: 3,
    
    // Social Links (optional)
    social: {
      github: 'https://github.com/mruniquehacker',
      instagram: 'https://instagram.com/kngightbotmd',
      youtube: 'http://youtube.com/@mr_unique_hacker'
    }
};
  
