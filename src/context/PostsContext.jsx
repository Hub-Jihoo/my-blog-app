import { createContext, useContext, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { load, save, KEYS } from '../api/localStorage.js';
import { mockPosts } from '../api/mockData.js';
import { useUser } from './UserContext.jsx';

const PostsContext = createContext(null);

// 文章数据全局状态：增删改后写入 localStorage，刷新页面不丢失（伪发布）
export function PostsProvider({ children }) {
  const { currentUser } = useUser();
  const [posts, setPosts] = useState(() => load(KEYS.POSTS, mockPosts));

  useEffect(() => {
    save(KEYS.POSTS, posts);
  }, [posts]);

  function addPost({ title, content, summary, tags, category }) {
    const post = {
      id: String(Date.now()),
      title,
      content,
      summary:
        summary ||
        content.replace(/[#*`>\-\n\r]/g, ' ').trim().slice(0, 80) + '……',
      tags: tags || [],
      category: category || '随笔',
      author: currentUser ? currentUser.username : '匿名',
      date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
    };
    setPosts((p) => [post, ...p]);
    return post;
  }

  function updatePost(id, patch) {
    setPosts((p) => p.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  }

  function removePost(id) {
    setPosts((p) => p.filter((x) => x.id !== id));
  }

  // 权限：作者本人或管理员可以编辑/删除文章
  function canManage(post) {
    return (
      !!currentUser &&
      (currentUser.username === post.author || currentUser.role === 'admin')
    );
  }

  return (
    <PostsContext.Provider value={{ posts, addPost, updatePost, removePost, canManage }}>
      {children}
    </PostsContext.Provider>
  );
}

export function usePosts() {
  return useContext(PostsContext);
}
