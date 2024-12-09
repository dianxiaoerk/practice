import { useRouteFunc } from '@/routes';
import { Button, List } from '@antd';
import { FC } from 'react';
import { Outlet } from 'react-router-dom';

const TestList: FC = () => {
  const { navigate } = useRouteFunc();

  // 模拟的测试数据
  const testItems = [
    { id: 1, title: 'Test Item 1' },
    { id: 2, title: 'Test Item 2' },
    { id: 3, title: 'Test Item 3' },
  ];

  return (
    <div>
      <h2>Test List</h2>
      <List
        itemLayout="horizontal"
        dataSource={testItems}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button key="view" type="link" onClick={() => navigate(`/home/test/${item.id}`)}>
                查看详情
              </Button>,
            ]}
          >
            <List.Item.Meta title={item.title} description={`这是测试项 ${item.id} 的描述`} />
          </List.Item>
        )}
      />
      <Outlet />
    </div>
  );
};

export default TestList;
