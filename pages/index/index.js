// pages/index/index.js
const config = require('../../config.js');

Page({
  data: {
    statusBarHeight: 20,
    showSolarModal: false,
    solarTerm: null,
    goldSentence: null,
    nightReminder: null,
    dailyStatus: {
      fatigue: null,
      cold: null,
      sleep: null
    },
    dailyAnalysis: null,
    canSubmitDaily: false
  },

  startInquiry() {
    wx.navigateTo({
      url: '/pages/form/form?mode=inquiry'
    });
  },

  startConstitution() {
    wx.navigateTo({
      url: '/pages/quiz/quiz'
    });
  },

  startChat() {
    wx.navigateTo({
      url: '/pages/chat/chat'
    });
  },

  startAcupuncture() {
    wx.navigateTo({
      url: '/pages/acupuncture/acupuncture'
    });
  },

  startSymptomCheck() {
    wx.navigateTo({
      url: '/pages/symptom/symptom'
    });
  },

  startKnowledge() {
    console.log('Attempting to navigate to knowledge page...');
    wx.navigateTo({
      url: '/pages/knowledge/knowledge',
      success: () => {
        console.log('Navigation to knowledge page successful');
      },
      fail: (err) => {
        console.error('Navigation to knowledge page failed:', err);
        wx.showToast({
          title: '跳转失败',
          icon: 'none'
        });
      }
    });
  },

  onLoad() {
    const info = wx.getSystemInfoSync();
    this.setData({
      statusBarHeight: info.statusBarHeight
    });

    // 检查本地缓存是否有今日打卡记录
    const today = new Date().toDateString();
    const lastCheck = wx.getStorageSync('daily_check_date');
    if (lastCheck === today) {
      const lastAnalysis = wx.getStorageSync('daily_check_analysis');
      if (lastAnalysis) {
        this.setData({ dailyAnalysis: lastAnalysis });
      }
    }

    // 获取节气建议
    this.getSolarTermAdvice();
    // 获取 AI 上下文信息
    this.getAIHealthContext();
  },

  toggleDailyStatus(e) {
    const { key, value } = e.currentTarget.dataset;
    const dailyStatus = { ...this.data.dailyStatus, [key]: value };
    
    // 检查是否所有项都已选择
    const canSubmitDaily = dailyStatus.fatigue !== null && 
                          dailyStatus.cold !== null && 
                          dailyStatus.sleep !== null;
    
    this.setData({
      dailyStatus,
      canSubmitDaily
    });
  },

  submitDailyStatus() {
    if (!this.data.canSubmitDaily) return;

    wx.showLoading({ title: '分析中...' });
    
    // 调试日志
    console.log('Submitting daily status:', this.data.dailyStatus);

    wx.request({
      url: `${config.baseUrl}/api/daily-status`,
      method: 'POST',
      data: this.data.dailyStatus,
      header: {
        'content-type': 'application/json'
      },
      success: (res) => {
        wx.hideLoading();
        console.log('Daily status response:', res);
        if (res.data && res.data.code === 200) {
          const analysis = res.data.data;
          this.setData({ dailyAnalysis: analysis });
          
          // 存入缓存，今日不再重复打卡
          wx.setStorageSync('daily_check_date', new Date().toDateString());
          wx.setStorageSync('daily_check_analysis', analysis);
        } else {
          wx.showToast({ 
            title: res.data.message || '分析失败', 
            icon: 'none' 
          });
        }
      },
      fail: (err) => {
        wx.hideLoading();
        console.error('Daily status request failed:', err);
        wx.showToast({ 
          title: '网络请求失败，请检查服务器是否启动', 
          icon: 'none',
          duration: 3000
        });
      }
    });
  },

  resetDailyStatus() {
    this.setData({
      dailyAnalysis: null,
      dailyStatus: {
        fatigue: null,
        cold: null,
        sleep: null
      },
      canSubmitDaily: false
    });
    wx.removeStorageSync('daily_check_date');
    wx.removeStorageSync('daily_check_analysis');
  },

  getAIHealthContext() {
    wx.request({
      url: `${config.baseUrl}/api/ai/health-context`,
      method: 'GET',
      success: (res) => {
        if (res.data && res.data.code === 200) {
          const { goldSentence, nightReminder } = res.data.data;
          this.setData({
            goldSentence,
            nightReminder
          });
          
          // 如果有夜间关怀且未显示过节气弹窗，可以考虑弹出或显示
          if (nightReminder) {
            wx.showToast({
              title: nightReminder,
              icon: 'none',
              duration: 4000
            });
          }
        }
      }
    });
  },

  getSolarTermAdvice() {
    wx.request({
      url: `${config.baseUrl}/api/solar-term`,
      method: 'GET',
      success: (res) => {
        if (res.data && res.data.code === 200) {
          this.setData({
            solarTerm: res.data.data,
            showSolarModal: true
          });
        }
      }
    });
  },

  closeSolarModal() {
    this.setData({
      showSolarModal: false
    });
  }
})