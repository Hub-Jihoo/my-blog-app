import { useMemo } from 'react';
import { Card, Row, Col, Statistic, Timeline, Typography } from 'antd';
import ArchiveItem from '../components/ArchiveItem';
import { usePosts } from '../context/PostsContext';

export default function Archive() {
  const { posts } = usePosts();

  // 按 年-月 分组，月份倒序
  const groups = useMemo(() => {
    const map = {};
    posts.forEach((p) => {
      const month = p.date.slice(0, 7);
      (map[month] = map[month] || []).push(p);
    });
    return Object.keys(map)
      .sort()
      .reverse()
      .map((month) => ({ month, posts: map[month] }));
  }, [posts]);

  const thisYear = String(new Date().getFullYear());
  const yearCount = posts.filter((p) => p.date.startsWith(thisYear)).length;
  const tagCount = new Set(posts.flatMap((p) => p.tags)).size;

  return (
    <div>
      <Typography.Title level={4}>文章归档</Typography.Title>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={8}>
          <Card>
            <Statistic title="文章总数" value={posts.length} suffix="篇" />
          </Card>
        </Col>
        <Col xs={8}>
          <Card>
            <Statistic title={`${thisYear}年发布`} value={yearCount} suffix="篇" />
          </Card>
        </Col>
        <Col xs={8}>
          <Card>
            <Statistic title="标签数量" value={tagCount} suffix="个" />
          </Card>
        </Col>
      </Row>
      <Timeline
        items={groups.map((g) => ({
          key: g.month,
          content: <ArchiveItem month={g.month} posts={g.posts} />,
        }))}
      />
    </div>
  );
}
