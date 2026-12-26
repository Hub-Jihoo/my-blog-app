import { Card, Tag, Typography, Space } from 'antd';
import { UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Paragraph } = Typography;

export default function PostCard({ post }) {
  return (
    <Card hoverable className="post-card">
      <Link to={`/post/${post.id}`} className="post-card-title">
        {post.title}
      </Link>
      <div className="post-card-meta">
        <Space size="middle" wrap>
          <span>
            <UserOutlined /> {post.author}
          </span>
          <span>
            <CalendarOutlined /> {post.date.slice(0, 10)}
          </span>
          <Tag>{post.category}</Tag>
        </Space>
      </div>
      <Paragraph ellipsis={{ rows: 3 }} className="post-card-summary">
        {post.summary}
      </Paragraph>
      <Space size={[4, 8]} wrap>
        {post.tags.map((t) => (
          <Tag key={t} color="blue">
            {t}
          </Tag>
        ))}
      </Space>
    </Card>
  );
}
