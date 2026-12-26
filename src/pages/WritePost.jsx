import { useState } from 'react';
import { App, Form, Input, Select, Button, Result, Typography } from 'antd';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { MdEditor } from 'md-editor-rt';
import 'md-editor-rt/lib/style.css';
import { usePosts } from '../context/PostsContext';
import { useTheme } from '../context/ThemeContext';
import { CATEGORIES, TAG_POOL } from '../api/mockData';

export default function WritePost() {
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  const { posts, addPost, updatePost, canManage } = usePosts();
  const { dark } = useTheme();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { message } = App.useApp();
  const editing = editId ? posts.find((p) => p.id === editId) : null;
  const [content, setContent] = useState(editing ? editing.content : '');

  if (editId && !editing) {
    return (
      <Result
        status="404"
        title="文章不存在"
        subTitle="要编辑的文章可能已经被删除了。"
        extra={<Link to="/">返回首页</Link>}
      />
    );
  }
  if (editing && !canManage(editing)) {
    return (
      <Result
        status="403"
        title="没有权限"
        subTitle="只能编辑自己发布的文章。"
        extra={<Link to="/">返回首页</Link>}
      />
    );
  }

  const onFinish = (values) => {
    if (!content.trim()) {
      message.error('正文不能为空');
      return;
    }
    const data = { ...values, content };
    if (editing) {
      updatePost(editing.id, data);
      message.success('文章已更新');
      navigate(`/post/${editing.id}`);
    } else {
      const post = addPost(data);
      message.success('发布成功');
      navigate(`/post/${post.id}`);
    }
  };

  return (
    <div>
      <Typography.Title level={4}>{editing ? '编辑文章' : '写文章'}</Typography.Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={
          editing
            ? { title: editing.title, category: editing.category, tags: editing.tags, summary: editing.summary }
            : { category: '技术', tags: [] }
        }
      >
        <Form.Item name="title" label="标题" rules={[{ required: true, message: '请输入标题' }, { max: 60, message: '标题不超过60字' }]}>
          <Input placeholder="文章标题" />
        </Form.Item>
        <Form.Item name="category" label="分类" rules={[{ required: true, message: '请选择分类' }]}>
          <Select options={CATEGORIES.map((c) => ({ value: c, label: c }))} style={{ width: 200 }} />
        </Form.Item>
        <Form.Item name="tags" label="标签（可多选，也可输入新标签）">
          <Select mode="tags" placeholder="选择或输入标签" options={TAG_POOL.map((t) => ({ value: t, label: t }))} />
        </Form.Item>
        <Form.Item name="summary" label="摘要（选填）">
          <Input.TextArea rows={2} placeholder="不填则自动截取正文前80字" />
        </Form.Item>
        <Form.Item label="正文（Markdown）" required>
          <MdEditor
            editorId="write-editor"
            modelValue={content}
            onChange={setContent}
            theme={dark ? 'dark' : 'light'}
            style={{ height: 420 }}
            placeholder="用 Markdown 写正文，支持标题、列表、代码块等格式"
          />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          {editing ? '保存修改' : '发布文章'}
        </Button>
      </Form>
    </div>
  );
}
