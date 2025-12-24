export default defineBackground(() => {
  browser.contextMenus.create({
    id: 'ai-analyze-link', 
    title: 'Deep read 🚀',
    contexts: ['link'], 
  });

  // 2. 监听右键菜单项的点击事件
  browser.contextMenus.onClicked.addListener(async (info, tab) => {
    // 检查是否是我们创建的菜单项
    if (info.menuItemId === 'ai-analyze-link' && tab?.id) {
      
      const targetUrl = info.linkUrl; 

      await browser.sidePanel.open({ tabId: tab.id });

      browser.runtime.sendMessage({
        action: 'PUSH_ANALYSIS_START'
      });

      const response = await fetch('https://deepread.link/', {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          url: targetUrl
        })
      });

      if (!response.body) return;
      
      try {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            browser.runtime.sendMessage({
              action: 'PUSH_ANALYSIS_END'
            });
            break;
          };

          const data = decoder.decode(value, { stream: true });

          browser.runtime.sendMessage({
            action: 'PUSH_ANALYSIS_RESULT',
            data
          });
        }
      } catch (e) {
        
      }
    }
  });
});
