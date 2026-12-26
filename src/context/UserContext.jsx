import { createContext, useContext, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { load, save, remove, KEYS } from '../api/localStorage.js';
import { mockUsers, defaultAboutInfoTemplate } from '../api/mockData.js';

const UserContext = createContext(null);

// 用户状态用 Context API 全局管理（评分要求），登录状态持久化到 localStorage
// 注意：Mock 演示项目明文保存密码，真实项目必须由后端处理鉴权
export function UserProvider({ children }) {
  const [users, setUsers] = useState(() => load(KEYS.USERS, mockUsers));
  const [currentUser, setCurrentUser] = useState(() => load(KEYS.CURRENT_USER, null));

  useEffect(() => {
    save(KEYS.USERS, users);
  }, [users]);

  // 登录：校验 Mock 用户数据（含注册后新增的用户）
  function login(username, password) {
    const user = users.find((u) => u.username === username);
    if (!user || user.password !== password) {
      return { ok: false, message: '用户名或密码错误' };
    }
    setCurrentUser(user);
    save(KEYS.CURRENT_USER, user);
    return { ok: true };
  }

  // 注册：用户名查重后加入用户列表，并自动登录
  function register({ username, password, name }) {
    if (users.some((u) => u.username === username)) {
      return { ok: false, message: '用户名已存在' };
    }
    const user = {
      username,
      password,
      name: name || username,
      role: 'user',
      createdAt: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      about: { ...defaultAboutInfoTemplate, name: name || username },
    };
    setUsers((us) => [...us, user]);
    setCurrentUser(user);
    save(KEYS.CURRENT_USER, user);
    return { ok: true };
  }

  function logout() {
    setCurrentUser(null);
    remove(KEYS.CURRENT_USER);
  }

  // 编辑个人资料：同步更新当前用户与用户列表
  function updateProfile(patch) {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      name: patch.name || currentUser.name,
      about: { ...currentUser.about, ...patch },
    };
    setCurrentUser(updated);
    save(KEYS.CURRENT_USER, updated);
    setUsers((us) => us.map((u) => (u.username === updated.username ? updated : u)));
  }

  const isAdmin = currentUser?.role === 'admin';

  return (
    <UserContext.Provider
      value={{ users, currentUser, isAdmin, login, register, logout, updateProfile }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
