import { App as AntdApp, ConfigProvider, Layout, theme as antdTheme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './context/ThemeContext.jsx';
import { UserProvider } from './context/UserContext.jsx';
import { PostsProvider } from './context/PostsContext.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import Home from './pages/Home.jsx';
import Auth from './pages/Auth.jsx';
import PostDetail from './pages/PostDetail.jsx';
import WritePost from './pages/WritePost.jsx';
import Archive from './pages/Archive.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import './App.css';

// 页面外壳：根据主题状态切换 antd 的明暗算法，路由变化时触发淡入动画
function Shell() {
  const { dark } = useTheme();
  const location = useLocation();
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
      }}
    >
      <AntdApp component={false}>
      <Layout className="app-layout">
        <Header />
        <Layout.Content className="app-content">
          <div className="page-fade" key={location.pathname}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/post/:id" element={<PostDetail />} />
              {/* 需要登录的页面统一由 PrivateRoute 守卫 */}
              <Route element={<PrivateRoute />}>
                <Route path="/write" element={<WritePost />} />
                <Route path="/archive" element={<Archive />} />
                <Route path="/about" element={<About />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </Layout.Content>
        <Footer />
      </Layout>
      </AntdApp>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <PostsProvider>
          <Shell />
        </PostsProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
