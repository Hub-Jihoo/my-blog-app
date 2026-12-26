// localStorage 统一读写封装：登录状态、用户列表、文章数据、主题设置都经过这里持久化
const PREFIX = 'my-blog:';

export const KEYS = {
  USERS: 'users',
  CURRENT_USER: 'current-user',
  POSTS: 'posts',
  THEME: 'theme',
};

export function load(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

export function save(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch (e) {
    // 写入失败（如隐私模式）时忽略，不影响页面使用
  }
}

export function remove(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
  } catch (e) {
    // 忽略
  }
}
