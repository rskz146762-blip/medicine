const { questions } = require('../../utils/constitutionQuestions.js');
const config = require('../../config.js');

Page({
  data: {
    questions: questions,
    currentQuestionIndex: 0,
    currentQuestion: questions[0],
    answers: {},
    answeredCount: 0,
    progress: 0
  },

  onLoad() {
    // 尝试恢复之前的进度
    const savedAnswers = wx.getStorageSync('quiz_answers');
    if (savedAnswers) {
      const answeredCount = Object.keys(savedAnswers).length;
      this.setData({
        answers: savedAnswers,
        answeredCount: answeredCount,
        progress: Math.floor((answeredCount / 60) * 100)
      });
    }
  },

  selectOption(e) {
    const value = parseInt(e.currentTarget.dataset.value);
    const qId = 'q' + this.data.currentQuestion.id;
    const answers = { ...this.data.answers, [qId]: value };
    
    const answeredCount = Object.keys(answers).length;
    this.setData({
      answers,
      answeredCount,
      progress: Math.floor((answeredCount / 60) * 100)
    });

    // 自动跳转到下一题，延迟 300ms 增加反馈感
    if (this.data.currentQuestionIndex < 59) {
      setTimeout(() => {
        this.nextQuestion();
      }, 300);
    }
    
    // 实时保存进度
    wx.setStorage({
      key: 'quiz_answers',
      data: answers
    });
  },

  nextQuestion() {
    if (this.data.currentQuestionIndex < 59) {
      const nextIndex = this.data.currentQuestionIndex + 1;
      this.setData({
        currentQuestionIndex: nextIndex,
        currentQuestion: this.data.questions[nextIndex]
      });
    }
  },

  prevQuestion() {
    if (this.data.currentQuestionIndex > 0) {
      const prevIndex = this.data.currentQuestionIndex - 1;
      this.setData({
        currentQuestionIndex: prevIndex,
        currentQuestion: this.data.questions[prevIndex]
      });
    }
  },

  submitQuiz() {
    if (this.data.answeredCount < 60) {
      wx.showToast({
        title: '请完成所有题目',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({ title: '正在分析中...' });

    wx.request({
      url: `${config.baseUrl}/api/constitution-quiz`,
      method: 'POST',
      data: this.data.answers,
      success: (res) => {
        wx.hideLoading();
        if (res.data && res.data.code === 200) {
          // 清除缓存
          wx.removeStorageSync('quiz_answers');
          
          // 跳转到结果页，带上结果数据
          // 注意：数据量可能较大，通过 globalData 或缓存传递
          const app = getApp();
          app.globalData = app.globalData || {};
          app.globalData.constitutionResult = res.data.data;
          
          wx.navigateTo({
            url: '/pages/result/result?type=constitution_quiz'
          });
        } else {
          wx.showToast({
            title: res.data.message || '提交失败',
            icon: 'none'
          });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        });
      }
    });
  }
});
