import { useMemo, useState } from 'react';
import { Row, Col, Input, Select, Pagination, Empty, Space, Typography } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import PostCard from '../components/PostCard';
import { usePosts } from '../context/PostsContext';
import { CATEGORIES, TAG_POOL } from '../api/mockData';

const PAGE_SIZE = 6;

export default function Home() {
  const { posts } = usePosts();
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('全部');
  const [tag, setTag] = useState('全部');
  const [page, setPage] = useState(1);

  // 关键词 + 分类 + 标签 组合筛选，按时间倒序
  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return [...posts]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((p) => {
        if (category !== '全部' && p.category !== category) return false;
        if (tag !== '全部' && !p.tags.includes(tag)) return false;
        if (!kw) return true;
        return (
          p.title.toLowerCase().includes(kw) ||
          p.summary.toLowerCase().includes(kw) ||
          p.content.toLowerCase().includes(kw) ||
          p.tags.some((t) => t.toLowerCase().includes(kw))
        );
      });
  }, [posts, keyword, category, tag]);

  const pagePosts = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // 筛选条件变化时回到第一页
  const resetPage = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <div>
      <Space className="home-toolbar" wrap>
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder="搜索标题、内容或标签"
          style={{ width: 240 }}
          value={keyword}
          onChange={(e) => resetPage(setKeyword)(e.target.value)}
        />
        <Select
          value={category}
          onChange={resetPage(setCategory)}
          style={{ width: 120 }}
          options={['全部', ...CATEGORIES].map((c) => ({ value: c, label: c === '全部' ? '全部分类' : c }))}
        />
        <Select
          value={tag}
          onChange={resetPage(setTag)}
          style={{ width: 120 }}
          options={['全部', ...TAG_POOL].map((t) => ({ value: t, label: t === '全部' ? '全部标签' : t }))}
        />
        <Typography.Text type="secondary">共 {filtered.length} 篇</Typography.Text>
      </Space>

      {pagePosts.length === 0 ? (
        <Empty description="没有找到符合条件的文章" style={{ marginTop: 64 }} />
      ) : (
        <Row gutter={[16, 16]}>
          {pagePosts.map((p) => (
            <Col key={p.id} xs={24} sm={12} lg={8}>
              <PostCard post={p} />
            </Col>
          ))}
        </Row>
      )}

      <Pagination
        className="home-pagination"
        current={page}
        pageSize={PAGE_SIZE}
        total={filtered.length}
        onChange={setPage}
        showTotal={(total) => `共 ${total} 篇文章`}
        hideOnSinglePage
      />
    </div>
  );
}
