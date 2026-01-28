import { useNavigate } from 'react-router';
import { Button } from 'antd-mobile';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, #e8f5ec 0%, #f8faf9 50%, #ffffff 100%)'
    }}>
      {/* 装饰性背景元素 */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20" style={{
        background: 'radial-gradient(circle, #6b9e78 0%, transparent 70%)',
        transform: 'translate(30%, -30%)'
      }}></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-15" style={{
        background: 'radial-gradient(circle, #7cb992 0%, transparent 70%)',
        transform: 'translate(-30%, 30%)'
      }}></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        {/* 顶部插画区域 */}
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center" style={{
            background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
            boxShadow: '0 8px 24px rgba(107, 158, 120, 0.25)'
          }}>
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 8C32 8 24 12 24 20C24 24 26 28 32 32C38 28 40 24 40 20C40 12 32 8 32 8Z" 
                    stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
              <path d="M32 32V56M32 56C26 52 20 48 20 40V32M32 56C38 52 44 48 44 40V32" 
                    stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
              <circle cx="32" cy="24" r="3" fill="white" opacity="0.8"/>
              <circle cx="32" cy="40" r="2.5" fill="white" opacity="0.7"/>
            </svg>
          </div>
        </div>

        {/* 主内容卡片 */}
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            {/* 主标题 */}
            <h1 className="mb-3" style={{ 
              color: '#2c4a3a',
              fontSize: '32px',
              fontWeight: '600',
              letterSpacing: '1px',
              lineHeight: '1.4'
            }}>
              中医智能健康评估
            </h1>
            
            {/* 副标题 */}
            <p className="mb-2" style={{ 
              color: '#5a7567',
              fontSize: '15px',
              fontWeight: '400',
              letterSpacing: '0.3px',
              lineHeight: '1.6'
            }}>
              基于症状进行中医证型参考分析
            </p>
            <p style={{ 
              color: '#8b9e94',
              fontSize: '13px',
              fontWeight: '400'
            }}>
              · 专业 · 温和 · 可信 ·
            </p>
          </div>
          
          {/* 功能卡片 */}
          <div className="mb-8 p-6 rounded-2xl" style={{
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 20px rgba(44, 74, 58, 0.08)',
            border: '1px solid rgba(225, 235, 229, 0.5)'
          }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{
                background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.15) 0%, rgba(124, 185, 146, 0.15) 100%)'
              }}>
                <span style={{ color: '#6b9e78', fontSize: '20px' }}>✓</span>
              </div>
              <div>
                <div style={{ color: '#2c4a3a', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                  简单问答
                </div>
                <div style={{ color: '#8b9e94', fontSize: '12px', lineHeight: '1.5' }}>
                  根据您的症状回答几个问题
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{
                background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.15) 0%, rgba(124, 185, 146, 0.15) 100%)'
              }}>
                <span style={{ color: '#6b9e78', fontSize: '20px' }}>✓</span>
              </div>
              <div>
                <div style={{ color: '#2c4a3a', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                  智能分析
                </div>
                <div style={{ color: '#8b9e94', fontSize: '12px', lineHeight: '1.5' }}>
                  AI 辅助判断可能的中医证型
                </div>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{
                background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.15) 0%, rgba(124, 185, 146, 0.15) 100%)'
              }}>
                <span style={{ color: '#6b9e78', fontSize: '20px' }}>✓</span>
              </div>
              <div>
                <div style={{ color: '#2c4a3a', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>
                  健康建议
                </div>
                <div style={{ color: '#8b9e94', fontSize: '12px', lineHeight: '1.5' }}>
                  获得专业的调理与生活建议
                </div>
              </div>
            </div>
          </div>
          
          {/* 开始按钮 */}
          <Button
            block
            size="large"
            onClick={() => navigate('/symptom')}
            style={{
              background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
              color: '#ffffff',
              borderRadius: '16px',
              fontSize: '17px',
              fontWeight: '600',
              height: '56px',
              boxShadow: '0 4px 16px rgba(107, 158, 120, 0.3)',
              border: 'none',
              letterSpacing: '1px'
            }}
          >
            开始健康评估
          </Button>
          
          {/* 底部说明 */}
          <div className="mt-8 text-center">
            <p style={{ 
              color: '#8b9e94', 
              fontSize: '12px', 
              lineHeight: '1.8',
              letterSpacing: '0.2px'
            }}>
              请根据近期实际情况如实填写<br />
              结果仅供参考，请遵医嘱
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
