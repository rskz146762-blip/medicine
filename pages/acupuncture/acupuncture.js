const config = require('../../config.js');

Page({
  data: {
    showModal: false,
    currentCategory: null,
    categories: [],
    filteredCategories: [],
    loading: false
  },

  onLoad() {
    this.fetchAcupunctureData();
  },

  fetchAcupunctureData() {
    this.setData({ loading: true });
    wx.request({
      url: `${config.baseUrl}/api/acupuncture-data`,
      success: (res) => {
        if (res.data && res.data.code === 200) {
          const categories = res.data.data;
          this.setData({
            categories,
            filteredCategories: categories,
            loading: false
          });
        }
      },
      fail: () => {
        wx.showToast({
          title: '加载失败，请检查网络',
          icon: 'none'
        });
        this.setData({ loading: false });
      }
    });
  },

  onSearchInput(e) {
    const keyword = e.detail.value.toLowerCase();
    const filtered = this.data.categories.filter(cat => {
      return cat.name.includes(keyword) || 
             cat.points.some(p => p.name.includes(keyword));
    });
    this.setData({
      filteredCategories: filtered
    });
  },

  showDetail(e) {
    const id = e.currentTarget.dataset.id;
    const category = this.data.categories.find(c => c.id === id);
    this.setData({
      currentCategory: category,
      showModal: true
    });
  },

  closeModal() {
    this.setData({
      showModal: false
    });
  },

  preventTouch() {
    // 阻止背景滚动的空函数
    return;
  }
});