// pages/result/result.js
const config = require('../../config.js');

Page({
  data: {
    loading: true,
    result: null
  },

  onLoad(options) {
    if (options.type === 'constitution_quiz') {
      const app = getApp();
      if (app.globalData && app.globalData.constitutionResult) {
        const raw = app.globalData.constitutionResult;
        // 转换格式以兼容旧版 UI
        const normalizedResult = {
          primary_constitution: raw.main_constitutions[0].name + '(' + raw.main_constitutions[0].status + ')',
          secondary_constitution: raw.main_constitutions.length > 1 ? raw.main_constitutions[1].name + '(' + raw.main_constitutions[1].status + ')' : '',
          evidence_summary: `您的主要体质判定结果为：${raw.summary}。`,
          lifestyle_factors: '基于 60 项标准体质量表多维度分析得出。',
          adjustment_direction: raw.advice,
          disclaimer: '本评估基于《中医体质分类与判定》标准，仅供参考。',
          all_scores: raw.all_scores // 保留原始分值以备后用
        };
        
        this.setData({
          result: normalizedResult,
          loading: false
        });
        return;
      }
    }

    const symptomData = wx.getStorageSync('symptomData');
    if (!symptomData) {
      wx.reLaunch({
        url: '/pages/index/index'
      });
      return;
    }

    // 调用服务器接口进行分析并同步数据
    this.syncAnalysisWithServer(symptomData);
  },

  syncAnalysisWithServer(symptomData) {
    this.setData({ loading: true });
    
    // 优先尝试从服务器获取分析结果，实现数据同步
    wx.request({
      url: `${config.baseUrl}/api/analyze`,
      method: 'POST',
      data: symptomData,
      success: (res) => {
        if (res.data && res.data.code === 200) {
          this.setData({
            result: res.data.data,
            loading: false
          });
        } else {
          // 服务器失败则降级使用本地分析
          this.useLocalAnalysis(symptomData);
        }
      },
      fail: () => {
        // 网络失败则降级使用本地分析
        this.useLocalAnalysis(symptomData);
      }
    });
  },

  useLocalAnalysis(symptomData) {
    let analysis;
    if (symptomData.mode === 'constitution') {
      analysis = this.analyzeConstitution(symptomData);
    } else {
      analysis = this.analyzeSymptoms(symptomData);
    }
    this.setData({
      result: analysis,
      loading: false
    });
  },

  analyzeConstitution(data) {
    const { cold, energy, sweat, emotion } = data;
    let primary = '平和体质';
    let secondary = '';
    let evidence = [];

    if (cold === 'cold') {
      primary = '阳虚体质';
      evidence.push('怕冷');
    } else if (cold === 'heat') {
      primary = '阴虚体质';
      evidence.push('易上火');
    }

    if (energy === 'low') {
      if (primary === '平和体质') primary = '气虚体质';
      else secondary = '气虚体质';
      evidence.push('易疲劳');
    }

    if (emotion === 'depressed' || emotion === 'anxious') {
      if (primary === '平和体质') primary = '气郁体质';
      else if (!secondary) secondary = '气郁体质';
      evidence.push('情绪波动');
    }

    return {
      primary_constitution: primary + (primary === '平和体质' ? '' : '倾向'),
      secondary_constitution: secondary ? secondary + '倾向' : '',
      evidence_summary: evidence.length > 0 ? `主要表现为${evidence.join('、')}。` : '整体状态较为平衡。',
      lifestyle_factors: '受近期环境与生活习惯影响。',
      adjustment_direction: '建议保持作息规律，适度运动，饮食平衡。',
      disclaimer: '本评估仅用于中医体质倾向参考，不作为医疗诊断建议。'
    };
  },

  analyzeSymptoms(data) {
    let result = {
      syndrome: '身心平衡状态',
      syndromeDesc: '当前状态显示您阴阳气血较为调和，身体机能处于相对平稳的水平。',
      prescriptions: [],
      treatment: '建议继续保持良好的生活习惯，根据四时节气变化适度调整饮食与作息。如有不适，请咨询专业中医师。',
      lifestyle: [
        '饮食有节，不宜过饥过饱',
        '起居有常，保证充足睡眠',
        '情绪稳定，保持心情舒畅',
        '适度运动，如八段锦、太极拳'
      ]
    };

    // 风寒感冒逻辑 -> 寒性状态倾向
    if (
      data.chills === 'severe' &&
      data.sweat === 'none' &&
      data.nasal === 'clear' || data.cough === 'clearPhlegm'
    ) {
      result = {
        syndrome: '风寒袭表倾向',
        syndromeDesc: '当前状态显示您可能受到外界寒气影响，卫阳之气受阻，导致身体出现怕冷、无汗等反应。',
        prescriptions: [],
        treatment: '建议注意避风保暖，可尝试温热饮食（如姜汤）以辅助身体排汗散寒。本建议仅供参考，具体调理方案请遵医嘱。',
        lifestyle: [
          '注意保暖，避免再次受凉',
          '充分休息，避免过度劳累',
          '可适当饮用温热生姜水',
          '饮食清淡温热，避免生冷',
          '保持室内空气流通'
        ]
      };
    } 
    // 风热感冒逻辑 -> 热性状态倾向
    else if (
      (data.fever === 'high' || data.fever === 'low') &&
      data.soreThroat !== 'none' &&
      (data.nasal === 'yellow' || data.cough === 'yellowPhlegm')
    ) {
      result = {
        syndrome: '风热犯肺倾向',
        syndromeDesc: '当前状态显示您可能受到外界热邪影响，肺卫失宣，表现为发热、咽干或咳吐黄痰等情况。',
        prescriptions: [],
        treatment: '建议多饮温水，饮食宜清淡疏凉。注意观察体温变化，如症状持续请及时就医。',
        lifestyle: [
          '多喝温开水，保持咽喉湿润',
          '饮食清淡，忌辛辣刺激及油腻',
          '保持充足睡眠，增强身体防御力',
          '室内保持适宜的湿度和通风',
          '减少外出到人群密集处'
        ]
      };
    }
    // 暑湿感冒逻辑
    else if (
      data.otherSymptoms?.includes('chestTightness') &&
      data.otherSymptoms?.includes('nausea') &&
      data.stool === 'loose'
    ) {
      result = {
        syndrome: '暑湿感冒',
        syndromeDesc: '暑湿困脾，气机不畅',
        prescriptions: ['藿香正气散', '新加香薷饮'],
        treatment: '清暑解表，化湿和中。适用于暑湿外感，胸闷恶心，大便稀溏等症状。暑天多见，注意祛湿化浊。',
        lifestyle: [
          '避免高温潮湿环境',
          '饮食清淡，少食油腻肥甘',
          '可食用绿豆汤、冬瓜等清暑食物',
          '保持情绪舒畅，避免郁闷',
          '规律作息，避免暑气侵袭'
        ]
      };
    }
    // 痰热郁肺 (咳嗽)
    else if (data.cough === 'heavy' && data.phlegm === 'yellow') {
      result = {
        syndrome: '痰热郁肺',
        syndromeDesc: '痰热交结，肺气上逆',
        prescriptions: ['清金化痰汤'],
        treatment: '清热肃肺，豁痰止咳。',
        lifestyle: [
          '饮食宜清淡，忌辛辣、肥甘厚味',
          '多喝水，可适量食用梨、枇杷',
          '戒烟酒，避免吸入刺激性气体'
        ]
      };
    }
    // 肝气犯胃 (胃痛)
    else if (data.stomach === 'bloating') {
      result = {
        syndrome: '肝气犯胃',
        syndromeDesc: '肝郁化火，横逆犯胃',
        prescriptions: ['柴胡疏肝散'],
        treatment: '疏肝解郁，理气止痛。',
        lifestyle: [
          '保持心情舒畅，避免情绪激动',
          '饮食有节，忌生冷及易产气食物',
          '饭后适当散步，促进胃肠蠕动'
        ]
      };
    }
    // 心脾两虚 (失眠)
    else if (data.sleep === 'dreamy') {
      result = {
        syndrome: '心脾两虚',
        syndromeDesc: '气血不足，心神失养',
        prescriptions: ['归脾汤'],
        treatment: '补益心脾，养血安神。',
        lifestyle: [
          '睡前避免兴奋活动，可用温水泡脚',
          '饮食宜补益心脾，如桂圆、莲子',
          '白天适当活动，增加疲倦感'
        ]
      };
    }
    // 脾胃虚寒 (腹痛)
    else if (data.stomach === 'coldPain' || data.otherSymptoms?.includes('abdomenPainLikePress')) {
      result = {
        syndrome: '脾胃虚寒',
        syndromeDesc: '中阳不振，寒湿内停',
        prescriptions: ['小建中汤', '理中丸'],
        treatment: '温中健脾，和里缓急。',
        lifestyle: [
          '注意腹部保暖，忌食生冷',
          '少食多餐，细嚼慢咽',
          '可适量饮用姜枣茶'
        ]
      };
    }
    // 肝火上炎 (头痛)
    else if (data.otherSymptoms?.includes('headache') && data.otherSymptoms?.includes('irritability')) {
      result = {
        syndrome: '肝火上炎',
        syndromeDesc: '肝经火盛，上扰清窍',
        prescriptions: ['龙胆泻肝汤'],
        treatment: '清肝泻火，熄风止痛。',
        lifestyle: [
          '保持心情平和，规律作息',
          '忌食辛辣烟酒，多吃新鲜蔬菜',
          '避免强光和嘈杂环境'
        ]
      };
    }

    return result;
  },

  reassess() {
    wx.navigateBack();
  }
})