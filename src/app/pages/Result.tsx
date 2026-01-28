import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Card, NavBar } from 'antd-mobile';

interface SymptomData {
  fever: string;
  chills: string;
  soreThroat: string;
  nasal: string;
  sweat: string;
  thirst: string;
  stool: string;
  cough: string;
  headache?: string;
  otherSymptoms?: string[];
}

interface AnalysisResult {
  syndrome: string;
  syndromeDesc: string;
  prescriptions: string[];
  treatment: string;
  lifestyle: string[];
}

export default function Result() {
  const navigate = useNavigate();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const dataStr = sessionStorage.getItem('symptomData');
    if (!dataStr) {
      navigate('/');
      return;
    }

    const data: SymptomData = JSON.parse(dataStr);
    const analysis = analyzeSymptoms(data);
    setResult(analysis);
    
    // 延迟显示内容，制造分析效果
    setTimeout(() => setShowContent(true), 300);
  }, [navigate]);

  const analyzeSymptoms = (data: SymptomData): AnalysisResult => {
    let syndrome = '';
    let syndromeDesc = '';
    let prescriptions: string[] = [];
    let treatment = '';
    let lifestyle: string[] = [];

    if (
      data.chills === 'severe' &&
      data.sweat === 'none' &&
      data.nasal === 'clear' &&
      data.cough === 'clearPhlegm'
    ) {
      syndrome = '风寒感冒';
      syndromeDesc = '外感风寒，卫阳被遏';
      prescriptions = ['荆防败毒散', '麻黄汤'];
      treatment = '疏风散寒，宣肺解表。适用于风寒外感，恶寒明显，无汗，鼻流清涕等症状。建议在医师指导下选择合适的中成药或汤剂。';
      lifestyle = [
        '注意保暖，避免再次受凉',
        '充分休息，避免过度劳累',
        '可适当饮用生姜红糖水',
        '饮食清淡温热，避免生冷',
        '保持室内空气流通'
      ];
    } else if (
      (data.fever === 'high' || data.fever === 'low') &&
      data.soreThroat !== 'none' &&
      data.thirst === 'cold' &&
      (data.nasal === 'yellow' || data.cough === 'yellowPhlegm')
    ) {
      syndrome = '风热感冒';
      syndromeDesc = '外感风热，肺卫失宣';
      prescriptions = ['银翘散', '桑菊饮'];
      treatment = '疏风清热，宣肺解表。适用于风热外感，发热，咽痛，口渴喜冷饮，黄痰黄涕等症状。宜早期使用清热解毒中成药。';
      lifestyle = [
        '饮食清淡，多喝温开水',
        '可食用清热食物如梨、菊花茶',
        '保持室内通风，湿度适宜',
        '避免辛辣刺激性食物',
        '充足睡眠，避免熬夜'
      ];
    } else if (
      data.otherSymptoms?.includes('chestTightness') &&
      data.otherSymptoms?.includes('nausea') &&
      data.stool === 'loose'
    ) {
      syndrome = '暑湿感冒';
      syndromeDesc = '暑湿困脾，气机不畅';
      prescriptions = ['藿香正气散', '新加香薷饮'];
      treatment = '清暑解表，化湿和中。适用于暑湿外感，胸闷恶心，大便稀溏等症状。暑天多见，注意祛湿化浊。';
      lifestyle = [
        '避免高温潮湿环境',
        '饮食清淡，少食油腻肥甘',
        '可食用绿豆汤、冬瓜等清暑食物',
        '保持情绪舒畅，避免郁闷',
        '适当运动，促进代谢'
      ];
    } else if (
      data.otherSymptoms?.includes('weakConstitution') &&
      data.otherSymptoms?.includes('fatigue') &&
      data.sweat === 'spontaneous'
    ) {
      syndrome = '气虚感冒';
      syndromeDesc = '正气不足，卫表不固';
      prescriptions = ['玉屏风散', '参苏饮'];
      treatment = '益气解表，扶正祛邪。适用于体虚易感，动则汗出，反复感冒等症状。注重扶正固本，增强体质。';
      lifestyle = [
        '加强营养，规律作息',
        '适当运动，循序渐进增强体质',
        '可食用黄芪、党参等补气食材',
        '避免过度劳累和熬夜',
        '保持心情愉悦，调畅情志'
      ];
    } else {
      syndrome = '普通感冒';
      syndromeDesc = '外邪侵袭，卫表不和';
      prescriptions = ['感冒清热颗粒', '板蓝根颗粒'];
      treatment = '清热解表，疏风散寒。建议根据具体症状选择合适的治疗方案，如症状持续或加重，请及时就医。';
      lifestyle = [
        '充足休息，多喝温开水',
        '保持室内空气流通',
        '饮食清淡易消化',
        '注意保暖，避免受凉',
        '如症状持续3天以上请及时就医'
      ];
    }

    return { syndrome, syndromeDesc, prescriptions, treatment, lifestyle };
  };

  if (!result || !showContent) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#f8faf9' }}>
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
            animation: 'pulse 2s infinite'
          }}>
            <span style={{ color: '#ffffff', fontSize: '24px' }}>⚡</span>
          </div>
          <div style={{ color: '#5a7567', fontSize: '15px' }}>AI 正在分析中...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: '#f8faf9' }}>
      <NavBar
        onBack={() => navigate(-1)}
        style={{
          background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
          '--height': '56px'
        }}
      >
        <span style={{ color: '#ffffff', fontSize: '17px', fontWeight: '500' }}>分析结果</span>
      </NavBar>

      <div className="px-4 pt-4 pb-32">
        {/* 分析完成状态卡片 */}
        <div className="mb-6 p-5 rounded-2xl text-center" style={{
          background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
          boxShadow: '0 4px 16px rgba(107, 158, 120, 0.25)'
        }}>
          <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center" style={{
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)'
          }}>
            <span style={{ fontSize: '32px' }}>✓</span>
          </div>
          <div style={{ color: '#ffffff', fontSize: '18px', fontWeight: '600', marginBottom: '6px' }}>
            分析完成
          </div>
          <div style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '13px' }}>
            已为您生成健康评估报告
          </div>
        </div>

        {/* 证型结果卡片 */}
        <div className="mb-5 p-6 rounded-2xl" style={{
          background: '#ffffff',
          boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)',
          border: '2px solid #e1ebe5'
        }}>
          <div className="mb-3" style={{ color: '#8b9e94', fontSize: '13px', fontWeight: '500' }}>
            中医证型
          </div>
          <div className="mb-2" style={{ color: '#2c4a3a', fontSize: '28px', fontWeight: '700', letterSpacing: '0.5px' }}>
            {result.syndrome}
          </div>
          <div className="px-4 py-2 inline-block rounded-full" style={{
            background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.1) 0%, rgba(124, 185, 146, 0.1) 100%)',
            color: '#6b9e78',
            fontSize: '13px',
            fontWeight: '500'
          }}>
            {result.syndromeDesc}
          </div>
        </div>

        {/* 推荐方剂卡片 */}
        <div className="mb-5 p-6 rounded-2xl" style={{
          background: '#ffffff',
          boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
        }}>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontSize: '20px' }}>💊</span>
            <div style={{ color: '#2c4a3a', fontSize: '17px', fontWeight: '600' }}>
              推荐参考方剂
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {result.prescriptions.map((prescription, index) => (
              <div
                key={index}
                className="px-5 py-4 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.06) 0%, rgba(124, 185, 146, 0.06) 100%)',
                  border: '1px solid rgba(107, 158, 120, 0.15)'
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: '#2c4a3a', fontSize: '15px', fontWeight: '500' }}>
                    {prescription}
                  </span>
                  <span style={{ color: '#6b9e78', fontSize: '18px' }}>🌿</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 用药思路卡片 */}
        <div className="mb-5 p-6 rounded-2xl" style={{
          background: '#ffffff',
          boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
        }}>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontSize: '20px' }}>📋</span>
            <div style={{ color: '#2c4a3a', fontSize: '17px', fontWeight: '600' }}>
              用药思路说明
            </div>
          </div>
          <div style={{ 
            color: '#5a7567', 
            fontSize: '14px', 
            lineHeight: '1.8',
            letterSpacing: '0.3px'
          }}>
            {result.treatment}
          </div>
        </div>

        {/* 生活建议卡片 */}
        <div className="mb-5 p-6 rounded-2xl" style={{
          background: '#ffffff',
          boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
        }}>
          <div className="flex items-center gap-2 mb-4">
            <span style={{ fontSize: '20px' }}>🏃</span>
            <div style={{ color: '#2c4a3a', fontSize: '17px', fontWeight: '600' }}>
              休息与生活建议
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {result.lifestyle.map((advice, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{
                  background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)'
                }}>
                  <span style={{ color: '#ffffff', fontSize: '12px', fontWeight: '600' }}>
                    {index + 1}
                  </span>
                </div>
                <span style={{ 
                  color: '#5a7567', 
                  fontSize: '14px', 
                  lineHeight: '1.7',
                  flex: 1
                }}>
                  {advice}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 重要提示卡片 */}
        <div
          className="p-5 rounded-2xl text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(232, 168, 124, 0.1) 0%, rgba(232, 139, 124, 0.1) 100%)',
            border: '1.5px solid rgba(232, 168, 124, 0.3)'
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>⚠️</div>
          <div style={{ color: '#c76b3f', fontSize: '15px', fontWeight: '600', marginBottom: '8px' }}>
            重要提示
          </div>
          <div style={{ color: '#a0634e', fontSize: '13px', lineHeight: '1.7' }}>
            本结果仅供参考，不能替代专业医师诊断<br />
            请根据实际情况及时就医，遵医嘱用药
          </div>
        </div>
      </div>

      {/* 固定底部按钮 */}
      <div className="fixed bottom-0 left-0 right-0 p-4" style={{
        background: 'linear-gradient(to top, #f8faf9 0%, rgba(248, 250, 249, 0.95) 100%)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 -2px 12px rgba(44, 74, 58, 0.06)'
      }}>
        <div className="flex gap-3">
          <Button
            size="large"
            onClick={() => navigate('/symptom')}
            style={{
              flex: 1,
              background: '#ffffff',
              color: '#6b9e78',
              borderRadius: '16px',
              fontSize: '16px',
              fontWeight: '500',
              height: '52px',
              border: '1.5px solid #e1ebe5'
            }}
          >
            重新评估
          </Button>
          <Button
            size="large"
            onClick={() => navigate('/')}
            style={{
              flex: 1,
              background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
              color: '#ffffff',
              borderRadius: '16px',
              fontSize: '16px',
              fontWeight: '600',
              height: '52px',
              boxShadow: '0 4px 12px rgba(107, 158, 120, 0.25)',
              border: 'none'
            }}
          >
            返回首页
          </Button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
}
