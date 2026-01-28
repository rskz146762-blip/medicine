const config = require('../../config.js');

Page({
  data: {
    messages: [],
    inputValue: '',
    isTyping: false,
    lastMessageId: '',
    suggestions: []
  },

  onLoad() {
    this.initChat();
  },

  initChat() {
    // 初始欢迎消息
    this.setData({ isTyping: true });
    wx.request({
      url: `${config.baseUrl}/api/chat`,
      method: 'POST',
      data: {
        messages: [{ role: 'system', content: 'init' }]
      },
      success: (res) => {
        if (res.data && res.data.code === 200) {
          const { reply, suggestions } = res.data.data;
          this.addMessage('ai', reply);
          // 在初始建议中加入舌诊脉诊选项
          const updatedSuggestions = [
            "我想进行舌诊脉诊",
            "感冒了怎么办",
            "最近失眠严重",
            "舌质红，苔黄腻",
            "舌淡有齿痕"
          ];
          this.setData({ suggestions: updatedSuggestions });
        }
      },
      complete: () => {
        this.setData({ isTyping: false });
      }
    });
  },

  onInput(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  addMessage(role, content) {
    const messages = this.data.messages;
    messages.push({ role, content });
    this.setData({
      messages,
      lastMessageId: `msg-${messages.length - 1}`
    });
  },

  selectSuggestion(e) {
    const value = e.currentTarget.dataset.value;
    this.sendMessage(value);
  },

  sendMessage(manualContent) {
    const content = typeof manualContent === 'string' ? manualContent : this.data.inputValue.trim();
    if (!content || this.data.isTyping) return;

    this.addMessage('user', content);
    this.setData({ inputValue: '', isTyping: true, suggestions: [] });

    wx.request({
      url: `${config.baseUrl}/api/chat`,
      method: 'POST',
      data: {
        messages: this.data.messages
      },
      success: (res) => {
        if (res.data && res.data.code === 200) {
          const { reply, suggestions, shouldEnd } = res.data.data;
          this.addMessage('ai', reply);
          this.setData({ suggestions: suggestions || [] });
          
          if (shouldEnd && manualContent === "去智能问诊") {
            wx.showModal({
              title: '提示',
              content: '为了更精准的辨证，建议前往智能问诊填写详细表单',
              confirmText: '去问诊',
              success: (res) => {
                if (res.confirm) {
                  wx.navigateTo({ url: '/pages/form/form?mode=inquiry' });
                }
              }
            });
          }
        } else {
          this.addMessage('ai', '抱歉，我现在有点累了，请稍后再咨询。');
        }
      },
      fail: () => {
        this.addMessage('ai', '连接失败，请确保后端服务已启动。');
      },
      complete: () => {
        this.setData({ isTyping: false });
      }
    });
  }
})