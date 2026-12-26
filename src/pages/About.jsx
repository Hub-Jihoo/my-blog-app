import { useState } from 'react';
import {
  Card,
  Avatar,
  Tag,
  Button,
  Descriptions,
  Modal,
  Form,
  Input,
  Table,
  Typography,
  Space,
  App,
} from 'antd';
import { EditOutlined, UserOutlined } from '@ant-design/icons';
import { useUser } from '../context/UserContext';
import { usePosts } from '../context/PostsContext';

export default function About() {
  const { currentUser, isAdmin, users, updateProfile } = useUser();
  const { posts } = usePosts();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const about = currentUser.about;
  const myCount = posts.filter((p) => p.author === currentUser.username).length;

  const openEdit = () => {
    form.setFieldsValue(about);
    setOpen(true);
  };

  const onSave = async () => {
    const values = await form.validateFields();
    updateProfile(values);
    setOpen(false);
    message.success('资料已更新');
  };

  const link = (url, text) =>
    url && url !== '#' ? (
      <a href={url} target="_blank" rel="noreferrer">
        {text || url}
      </a>
    ) : (
      '未设置'
    );

  return (
    <div>
      <Card className="about-header">
        <Space size="large" align="start" wrap>
          <Avatar size={64} src={about.avatar || undefined} style={{ background: '#1677ff' }}>
            {about.name.slice(0, 1)}
          </Avatar>
          <div>
            <Space>
              <Typography.Title level={4} style={{ margin: 0 }}>
                {about.name}
              </Typography.Title>
              <Tag color={isAdmin ? 'gold' : 'blue'}>{isAdmin ? '管理员' : '普通用户'}</Tag>
            </Space>
            <Typography.Paragraph type="secondary" style={{ marginTop: 8, marginBottom: 0 }}>
              {about.intro}
            </Typography.Paragraph>
          </div>
        </Space>
        <div style={{ marginTop: 16 }}>
          <Button icon={<EditOutlined />} onClick={openEdit}>
            编辑资料
          </Button>
        </div>
      </Card>

      <Card title="个人信息" style={{ marginTop: 16 }}>
        <Descriptions
          bordered
          column={{ xs: 1, sm: 2 }}
          items={[
            { key: 'email', label: '邮箱', children: about.email },
            { key: 'tech', label: '技术栈', children: about.techStack },
            { key: 'interests', label: '兴趣', children: about.interests },
            { key: 'github', label: 'GitHub', children: link(about.github) },
            { key: 'homepage', label: '个人主页', children: link(about.personalHomepage) },
            { key: 'created', label: '注册时间', children: currentUser.createdAt },
            { key: 'posts', label: '我的文章', children: `${myCount} 篇${isAdmin ? `（全站共 ${posts.length} 篇，管理员可管理所有文章）` : ''}` },
          ]}
        />
        <Typography.Paragraph style={{ marginTop: 16 }}>{about.details}</Typography.Paragraph>
      </Card>

      {isAdmin && (
        <Card title="用户管理（管理员可见）" style={{ marginTop: 16 }}>
          <Table
            rowKey="username"
            size="small"
            pagination={false}
            dataSource={users}
            columns={[
              { title: '用户名', dataIndex: 'username' },
              { title: '昵称', dataIndex: 'name' },
              {
                title: '角色',
                dataIndex: 'role',
                render: (r) => <Tag color={r === 'admin' ? 'gold' : 'blue'}>{r === 'admin' ? '管理员' : '普通用户'}</Tag>,
              },
              { title: '注册时间', dataIndex: 'createdAt' },
            ]}
          />
        </Card>
      )}

      <Modal title="编辑资料" open={open} onOk={onSave} onCancel={() => setOpen(false)} okText="保存" cancelText="取消" forceRender>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="昵称" rules={[{ required: true, message: '请输入昵称' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="intro" label="一句话介绍">
            <Input />
          </Form.Item>
          <Form.Item name="email" label="邮箱">
            <Input />
          </Form.Item>
          <Form.Item name="techStack" label="技术栈">
            <Input />
          </Form.Item>
          <Form.Item name="interests" label="兴趣">
            <Input />
          </Form.Item>
          <Form.Item name="github" label="GitHub 地址">
            <Input />
          </Form.Item>
          <Form.Item name="personalHomepage" label="个人主页">
            <Input />
          </Form.Item>
          <Form.Item name="details" label="详细介绍">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
