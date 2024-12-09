import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';
import { Outlet } from 'react-router-dom';
import styles from './index.less';
import { STYLES_VARIABLES } from '@/constants';
import { AccessControl } from '@/permissions';

const Home: FC = () => {
  const { goTo } = useRouteFunc();

  const handleClick = () => {
    goTo('/home/test/123', { o: 12, type: 'add', obj: { a: 1, b: 2 }, list: [1, 2, 3] });
  };

  return (
    <div className={styles.box2} style={{ color: STYLES_VARIABLES.b3 }}>
      home
      <Button onClick={handleClick}>跳转到测试页面</Button>
      <AccessControl access={'showType'}>
        <div>type=add 渲染</div>
      </AccessControl>
      <AccessControl access={'asyncShow'}>
        <div>异步渲染</div>
      </AccessControl>
      <Outlet />
    </div>
  );
};

export default Home;
