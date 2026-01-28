import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button, Radio, Checkbox, Form, NavBar } from 'antd-mobile';

export default function SymptomForm() {
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    sessionStorage.setItem('symptomData', JSON.stringify(values));
    navigate('/result');
  };

  return (
    <div className="min-h-screen" style={{ background: '#f8faf9' }}>
      <NavBar
        onBack={() => navigate(-1)}
        style={{
          background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
          '--height': '56px'
        }}
      >
        <span style={{ color: '#ffffff', fontSize: '17px', fontWeight: '500' }}>症状填写</span>
      </NavBar>

      <div className="px-4 pt-4 pb-32">
        {/* 顶部提示卡片 */}
        <div className="mb-6 p-4 rounded-2xl" style={{
          background: 'linear-gradient(135deg, rgba(107, 158, 120, 0.08) 0%, rgba(124, 185, 146, 0.08) 100%)',
          border: '1px solid rgba(107, 158, 120, 0.15)'
        }}>
          <div className="flex items-center gap-3">
            <span style={{ fontSize: '20px' }}>ℹ️</span>
            <div>
              <div style={{ color: '#2c4a3a', fontSize: '13px', fontWeight: '500', marginBottom: '2px' }}>
                填写提示
              </div>
              <div style={{ color: '#5a7567', fontSize: '12px', lineHeight: '1.5' }}>
                请根据近期实际情况选择，填写越详细越准确
              </div>
            </div>
          </div>
        </div>

        <Form
          form={form}
          onFinish={onFinish}
          layout="vertical"
          footer={null}
        >
          {/* 基础症状组 */}
          <div className="mb-5 p-5 rounded-2xl" style={{
            background: '#ffffff',
            boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
          }}>
            <div className="mb-4 pb-3" style={{ borderBottom: '1px solid #e1ebe5' }}>
              <div style={{ color: '#2c4a3a', fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                基础症状
              </div>
              <div style={{ color: '#8b9e94', fontSize: '12px' }}>
                请选择当前主要症状表现
              </div>
            </div>

            <Form.Item
              name="fever"
              label="发热情况"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group>
                <Radio value="none">无</Radio>
                <Radio value="low">低热</Radio>
                <Radio value="high">高热</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="chills"
              label="恶寒情况"
              rules={[{ required: true, message: '请选择' }]}
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="severe">明显</Radio>
                <Radio value="mild">轻微</Radio>
                <Radio value="none">无</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="soreThroat"
              label="咽痛情况"
              rules={[{ required: true, message: '请选择' }]}
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="none">无</Radio>
                <Radio value="mild">轻度</Radio>
                <Radio value="severe">严重</Radio>
              </Radio.Group>
            </Form.Item>
          </div>

          {/* 体征表现组 */}
          <div className="mb-5 p-5 rounded-2xl" style={{
            background: '#ffffff',
            boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
          }}>
            <div className="mb-4 pb-3" style={{ borderBottom: '1px solid #e1ebe5' }}>
              <div style={{ color: '#2c4a3a', fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                体征表现
              </div>
              <div style={{ color: '#8b9e94', fontSize: '12px' }}>
                描述您的身体状况
              </div>
            </div>

            <Form.Item
              name="nasal"
              label="鼻涕颜色"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group>
                <Radio value="clear">清稀</Radio>
                <Radio value="yellow">黄稠</Radio>
                <Radio value="none">无</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="sweat"
              label="汗出情况"
              rules={[{ required: true, message: '请选择' }]}
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="none">无汗</Radio>
                <Radio value="afterSweat">汗出热不退</Radio>
                <Radio value="spontaneous">动则汗出</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="cough"
              label="咳嗽情况"
              rules={[{ required: true, message: '请选择' }]}
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="none">无</Radio>
                <Radio value="dry">干咳</Radio>
                <Radio value="yellowPhlegm">黄痰</Radio>
                <Radio value="clearPhlegm">白痰</Radio>
              </Radio.Group>
            </Form.Item>
          </div>

          {/* 饮食起居组 */}
          <div className="mb-5 p-5 rounded-2xl" style={{
            background: '#ffffff',
            boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
          }}>
            <div className="mb-4 pb-3" style={{ borderBottom: '1px solid #e1ebe5' }}>
              <div style={{ color: '#2c4a3a', fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                饮食起居
              </div>
              <div style={{ color: '#8b9e94', fontSize: '12px' }}>
                日常生活状态
              </div>
            </div>

            <Form.Item
              name="thirst"
              label="口渴情况"
              rules={[{ required: true, message: '请选择' }]}
            >
              <Radio.Group>
                <Radio value="cold">口渴喜冷饮</Radio>
                <Radio value="hot">不渴或喜热饮</Radio>
                <Radio value="none">无明显口渴</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="stool"
              label="大小便"
              rules={[{ required: true, message: '请选择' }]}
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="dry">小便黄、大便干</Radio>
                <Radio value="loose">大便稀、口黏</Radio>
                <Radio value="normal">正常</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="headache"
              label="头痛性质"
              style={{ marginTop: '20px' }}
            >
              <Radio.Group>
                <Radio value="none">无头痛</Radio>
                <Radio value="distending">胀痛/跳痛</Radio>
                <Radio value="heavy">沉痛/紧痛</Radio>
              </Radio.Group>
            </Form.Item>
          </div>

          {/* 其他症状组 */}
          <div className="mb-5 p-5 rounded-2xl" style={{
            background: '#ffffff',
            boxShadow: '0 2px 12px rgba(44, 74, 58, 0.06)'
          }}>
            <div className="mb-4 pb-3" style={{ borderBottom: '1px solid #e1ebe5' }}>
              <div style={{ color: '#2c4a3a', fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>
                其他症状
              </div>
              <div style={{ color: '#8b9e94', fontSize: '12px' }}>
                如有以下症状请勾选（可多选）
              </div>
            </div>

            <Form.Item
              name="otherSymptoms"
            >
              <Checkbox.Group>
                <Checkbox value="fatigue">乏力</Checkbox>
                <Checkbox value="chestTightness">胸闷</Checkbox>
                <Checkbox value="nausea">恶心想吐</Checkbox>
                <Checkbox value="bloating">肚子胀</Checkbox>
                <Checkbox value="weakConstitution">体质虚弱</Checkbox>
              </Checkbox.Group>
            </Form.Item>
          </div>
        </Form>
      </div>

      {/* 固定底部按钮 */}
      <div className="fixed bottom-0 left-0 right-0 p-4" style={{
        background: 'linear-gradient(to top, #f8faf9 0%, rgba(248, 250, 249, 0.95) 100%)',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 -2px 12px rgba(44, 74, 58, 0.06)'
      }}>
        <Button
          block
          size="large"
          onClick={() => form.submit()}
          style={{
            background: 'linear-gradient(135deg, #6b9e78 0%, #7cb992 100%)',
            color: '#ffffff',
            borderRadius: '16px',
            fontSize: '17px',
            fontWeight: '600',
            height: '56px',
            boxShadow: '0 4px 16px rgba(107, 158, 120, 0.3)',
            border: 'none',
            letterSpacing: '0.5px'
          }}
        >
          开始 AI 分析
        </Button>
      </div>
    </div>
  );
}
