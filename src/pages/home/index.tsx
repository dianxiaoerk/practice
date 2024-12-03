import { useRouteFunc } from '@/routes';
import { Button } from '@antd';
import { FC } from 'react';
import { Outlet } from 'react-router-dom';

const Home: FC = () => {
  const { navigate } = useRouteFunc();
  return (
    <div>
      home
      <Button onClick={() => navigate('/home/test')}>test</Button>
      <Outlet />
    </div>
  );
};

export default Home;
