// pages/symptom/symptom.js
const config = require('../../config.js');

Page({
  data: {
    symptoms: [],
    selectedSymptom: '',
    comparisons: [],
    disclaimer: '',
    loading: false
  },

  onLoad(options) {
    this.fetchSymptomList().then(() => {
      if (options.symptom) {
        this.selectSymptom({ currentTarget: { dataset: { symptom: options.symptom } } });
      }
    });
  },

  fetchSymptomList() {
    return new Promise((resolve) => {
      wx.request({
        url: `${config.baseUrl}/api/symptom-list`,
        success: (res) => {
          if (res.data && res.data.code === 200) {
            this.setData({
              symptoms: res.data.data
            });
          }
          resolve();
        },
        fail: () => {
          wx.showToast({
            title: '获取症状列表失败',
            icon: 'none'
          });
          resolve();
        }
      });
    });
  },

  selectSymptom(e) {
    const symptom = e.currentTarget.dataset.symptom;
    if (symptom === this.data.selectedSymptom) return;

    this.setData({
      selectedSymptom: symptom,
      loading: true,
      comparisons: []
    });

    this.fetchComparison(symptom);
  },

  fetchComparison(symptom) {
    wx.request({
      url: `${config.baseUrl}/api/symptom-comparison`,
      data: { symptom },
      success: (res) => {
        if (res.data && res.data.code === 200) {
          this.setData({
            comparisons: res.data.data.comparisons,
            disclaimer: res.data.data.disclaimer,
            loading: false
          });
        } else {
          wx.showToast({
            title: '分析失败',
            icon: 'none'
          });
          this.setData({ loading: false });
        }
      },
      fail: () => {
        wx.showToast({
          title: '网络连接失败',
          icon: 'none'
        });
        this.setData({ loading: false });
      }
    });
  }
})
