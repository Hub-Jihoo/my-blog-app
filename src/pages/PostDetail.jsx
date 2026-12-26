import { useParams, Link, useNavigate } from 'react-router-dom';
import { App, Tag, Space, Button, Popconfirm, Result, Typography } from 'antd';
import { UserOutlined, CalendarOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { MdPreview } from 'md-editor-rt';
import 'md-editor-rt/lib/style.css';
import { usePosts } from '../context/PostsContext';
import { useTheme } from '../context/ThemeContext';

export default function PostDetail() {
  const { id } = useParams();
  const { posts, removePost, canManage } = usePosts();
  const { dark } = useTheme();
  const navigate = useNavigate();
  const { message } = App.useApp();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <Result
        status="404"
        title="文章不存在"
        subTitle="这篇文章可能已经被删除了。"
        extra={<Link to="/">返回首页</Link>}
      />
    );
  }

  const onDelete = () => {
    removePost(post.id);
    message.success('文章已删除');
    navigate('/');
  };

  return (
    <article className="detail">
      <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => navigate('/')} style={{ paddingLeft: 0 }}>
        返回首页
      </Button>
      <h1 className="detail-title">{post.title}</h1>
      <div className="detail-meta">
        <Space size="middle" wrap>
          <span>
            <UserOutlined /> {post.author}
          </span>
          <span>
            <CalendarOutlined /> {post.date}
          </span>
          <Tag>{post.category}</Tag>
          {post.tags.map((t) => (
            <Tag key={t} color="blue">
              {t}
            </Tag>
          ))}
        </Space>
      </div>
      {canManage(post) && (
        <Space className="detail-actions">
          <Button icon={<EditOutlined />} onClick={() => navigate(`/write?id=${post.id}`)}>
            编辑
          </Button>
          <Popconfirm title="确定删除这篇文章吗？" okText="删除" cancelText="取消" onConfirm={onDelete}>
            <Button danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      )}
      <MdPreview editorId="post-preview" modelValue={post.content} theme={dark ? 'dark' : 'light'} />
    </article>
  );
}
