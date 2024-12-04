import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';
import { Outlet } from 'react-router-dom';
import styles from './index.less';

const Home: FC = () => {
  const { navigate } = useRouteFunc();
  return (
    <div className={styles.box2}>
      home
      <Button onClick={() => navigate('/home/test')}>test</Button>
      <Outlet />
    </div>
  );
};

export default Home;
