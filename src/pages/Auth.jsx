import { App, Card, Tabs, Form, Input, Button, Alert } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Auth() {
  const { currentUser, login, register } = useUser();
  const { message } = App.useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';

  // 已登录用户访问登录页，直接跳回原页面
  if (currentUser) return <Navigate to={from} replace />;

  const onLogin = (values) => {
    const res = login(values.username, values.password);
    if (res.ok) {
      message.success('登录成功');
      navigate(from, { replace: true });
    } else {
      message.error(res.message);
    }
  };

  const onRegister = (values) => {
    const res = register({
      username: values.username,
      password: values.password,
      name: values.name || values.username,
    });
    if (res.ok) {
      message.success('注册成功，已自动登录');
      navigate(from, { replace: true });
    } else {
      message.error(res.message);
    }
  };

  const loginForm = (
    <Form layout="vertical" onFinish={onLogin}>
      <Form.Item name="username" label="用户名" rules={[{ required: true, message: '请输入用户名' }]}>
        <Input prefix={<UserOutlined />} placeholder="用户名" autoComplete="username" />
      </Form.Item>
      <Form.Item name="password" label="密码" rules={[{ required: true, message: '请输入密码' }]}>
        <Input.Password prefix={<LockOutlined />} placeholder="密码" autoComplete="current-password" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>
        登录
      </Button>
    </Form>
  );

  const registerForm = (
    <Form layout="vertical" onFinish={onRegister}>
      <Form.Item
        name="username"
        label="用户名"
        rules={[
          { required: true, message: '请输入用户名' },
          { pattern: /^[A-Za-z0-9_]{3,16}$/, message: '3-16位字母、数字或下划线' },
        ]}
      >
        <Input prefix={<UserOutlined />} placeholder="3-16位字母、数字或下划线" />
      </Form.Item>
      <Form.Item name="name" label="昵称">
        <Input placeholder="不填则使用用户名" />
      </Form.Item>
      <Form.Item
        name="password"
        label="密码"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少6位' },
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="至少6位" autoComplete="new-password" />
      </Form.Item>
      <Form.Item
        name="confirm"
        label="确认密码"
        dependencies={['password']}
        rules={[
          { required: true, message: '请再次输入密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) return Promise.resolve();
              return Promise.reject(new Error('两次输入的密码不一致'));
            },
          }),
        ]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="再次输入密码" autoComplete="new-password" />
      </Form.Item>
      <Button type="primary" htmlType="submit" block>
        注册
      </Button>
    </Form>
  );

  return (
    <Card className="auth-card">
      <Tabs
        centered
        items={[
          { key: 'login', label: '登录', children: loginForm },
          { key: 'register', label: '注册', children: registerForm },
        ]}
      />
      <Alert
        type="info"
        showIcon
        title="演示账号"
        description="普通用户：Jiehao / 123456；管理员：admin / admin123"
      />
    </Card>
  );
}
