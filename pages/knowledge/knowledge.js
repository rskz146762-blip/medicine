const config = require('../../config.js');

Page({
  data: {
    knowledgeData: [],
    loading: true
  },

  onLoad() {
    this.fetchKnowledge();
  },

  fetchKnowledge() {
    console.log('Fetching knowledge from:', `${config.baseUrl}/api/knowledge`);
    wx.request({
      url: `${config.baseUrl}/api/knowledge`,
      success: (res) => {
        console.log('Knowledge API response:', res);
        if (res.statusCode === 200 && res.data && res.data.code === 200) {
          this.setData({
            knowledgeData: res.data.data,
            loading: false
          });
        } else {
          console.error('Failed to fetch knowledge:', res);
          wx.showToast({
            title: '获取数据失败',
            icon: 'none'
          });
          this.setData({ loading: false });
        }
      },
      fail: (err) => {
        console.error('Knowledge API request failed:', err);
        wx.showToast({
          title: '网络连接失败',
          icon: 'none'
        });
        this.setData({ loading: false });
      }
    });
  },

  onPullDownRefresh() {
    this.fetchKnowledge();
    wx.stopPullDownRefresh();
  }
})