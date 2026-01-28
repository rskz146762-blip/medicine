// pages/form/form.js
Page({
  data: {
    mode: 'inquiry', // inquiry | constitution
    formData: {
      fever: '',
      chills: '',
      soreThroat: '',
      nasal: 'none',
      sweat: 'none',
      thirst: 'none',
      stool: 'normal',
      cough: 'none',
      phlegm: 'none',
      stomach: 'none',
      sleep: 'normal'
    },
    // 体质辨识专用字段
    constitutionData: {
      cold: '', // 怕冷
      sweat: 'little', // 出汗
      energy: '', // 精力
      emotion: 'stable', // 情绪
      stool: 'normal', // 大便
      phlegm: 'none', // 痰湿
      mouth: 'normal', // 口感
      skin: 'normal', // 皮肤
      tongue: '淡红薄白', // 舌象
      pulse: '有力' // 脉象
    },
    otherSymptomOptions: [
      { label: '胸闷', value: 'chestTightness', checked: false },
      { label: '恶心', value: 'nausea', checked: false },
      { label: '头痛', value: 'headache', checked: false },
      { label: '身痛', value: 'bodyAche', checked: false },
      { label: '乏力', value: 'fatigue', checked: false },
      { label: '心烦易怒', value: 'irritability', checked: false },
      { label: '腹痛喜按', value: 'abdomenPainLikePress', checked: false },
      { label: '面色少华', value: 'paleFace', checked: false }
    ],
    otherSymptoms: []
  },

  onLoad(options) {
    if (options.mode) {
      this.setData({ mode: options.mode });
      wx.setNavigationBarTitle({
        title: options.mode === 'constitution' ? '体质辨识' : '智能问诊'
      });
    }
  },

  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    const { value } = e.detail;
    
    if (this.data.mode === 'constitution') {
      this.setData({
        [`constitutionData.${field}`]: value
      });
    } else {
      this.setData({
        [`formData.${field}`]: value
      });
    }
  },

  onCheckboxChange(e) {
    const { value } = e.detail;
    const options = this.data.otherSymptomOptions.map(opt => ({
      ...opt,
      checked: value.includes(opt.value)
    }));
    this.setData({
      otherSymptoms: value,
      otherSymptomOptions: options
    });
  },

  submitForm() {
    const { formData, constitutionData, otherSymptoms, mode } = this.data;
    
    if (mode === 'constitution') {
      // 体质辨识校验
      if (!constitutionData.cold || !constitutionData.energy || !constitutionData.emotion) {
        wx.showToast({ title: '请完善体质信息', icon: 'none' });
        return;
      }
      wx.setStorageSync('symptomData', { ...constitutionData, mode: 'constitution' });
    } else {
      // 问诊校验
      if (!formData.fever || !formData.chills || !formData.soreThroat) {
        wx.showToast({ title: '请填写完整症状', icon: 'none' });
        return;
      }
      wx.setStorageSync('symptomData', { ...formData, otherSymptoms, mode: 'inquiry' });
    }

    wx.navigateTo({
      url: '/pages/result/result'
    });
  }
})