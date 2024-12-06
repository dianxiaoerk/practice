import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';
import { Outlet } from 'react-router-dom';
import styles from './index.less';
import { STYLES_VARIABLES } from '@/constants';
const Home: FC = () => {
  const { navigate } = useRouteFunc();

  const handleClick = () => {
    navigate('/home/test');
  };

  return (
    <div className={styles.box2} style={{ color: STYLES_VARIABLES.b3 }}>
      home
      <Button onClick={handleClick}>test</Button>
      <Outlet />
    </div>
  );
};

export default Home;
