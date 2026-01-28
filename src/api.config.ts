/**
 * API 配置文件
 * 自动根据环境加载不同的基础路径
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  CHAT: `${API_BASE_URL}/api/chat`,
  ANALYZE: `${API_BASE_URL}/api/analyze`,
  CONSTITUTION_QUIZ: `${API_BASE_URL}/api/constitution-quiz`,
  SYMPTOM_COMPARISON: `${API_BASE_URL}/api/symptom-comparison`,
  ADMIN_SYNDROMES: `${API_BASE_URL}/api/admin/syndromes`,
};

export default API_BASE_URL;
