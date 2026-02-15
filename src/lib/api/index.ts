import axios from 'axios';

const baseUrl = import.meta.env.VITE_API_URL;
const api = axios.create({
  baseURL: baseUrl});
  // APIリクエストのContent-TypeをJSONに設定
  api.defaults.headers.common['Content-Type'] = 'application/json';

  // モジュール間でコードを共有するために、APIインスタンスをエクスポート
  export default api;