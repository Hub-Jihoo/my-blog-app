import { Layout, Menu, Switch, Dropdown, Avatar, Tag, Button, Space, theme } from 'antd';
import { MoonOutlined, SunOutlined, UserOutlined, LogoutOutlined, ProfileOutlined } from '@ant-design/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { useTheme } from '../context/ThemeContext';

const menuItems = [
  { key: '/', label: '首页' },
  { key: '/archive', label: '归档' },
  { key: '/write', label: '写文章' },
  { key: '/about', label: '我的' },
];

export default function Header() {
  const { currentUser, isAdmin, logout } = useUser();
  const { dark, toggle } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { token } = theme.useToken();

  // 文章详情页归到"首页"菜单项
  const selectedKey = location.pathname.startsWith('/post') ? '/' : location.pathname;

  const userMenu = {
    items: [
      { key: 'about', icon: <ProfileOutlined />, label: '我的资料' },
      { type: 'divider' },
      { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
    ],
    onClick: ({ key }) => {
      if (key === 'about') navigate('/about');
      if (key === 'logout') {
        logout();
        navigate('/');
      }
    },
  };

  return (
    <Layout.Header className="app-header" style={{ background: token.colorBgContainer }}>
      <Link to="/" className="brand">
        Jiehao的博客
      </Link>
      <Menu
        mode="horizontal"
        items={menuItems}
        selectedKeys={[selectedKey]}
        onClick={({ key }) => navigate(key)}
        className="nav"
        style={{ background: 'transparent', borderBottom: 'none' }}
      />
      <Space className="actions">
        <Switch
          checked={dark}
          onChange={toggle}
          checkedChildren={<MoonOutlined />}
          unCheckedChildren={<SunOutlined />}
          title="切换暗色主题"
        />
        {currentUser ? (
          <Dropdown menu={userMenu} placement="bottomRight">
            <Space style={{ cursor: 'pointer' }}>
              <Avatar size="small" style={{ background: token.colorPrimary }}>
                {currentUser.name.slice(0, 1)}
              </Avatar>
              <span className="header-username">{currentUser.name}</span>
              {isAdmin && <Tag color="gold">管理员</Tag>}
            </Space>
          </Dropdown>
        ) : (
          <Button type="primary" onClick={() => navigate('/auth')}>
            登录
          </Button>
        )}
      </Space>
    </Layout.Header>
  );
}
