import { MainLayout } from '@/layouts/MainLayout';

import { FC } from 'react';
import { Outlet } from 'react-router-dom';

const Index: FC = () => {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
};

export default Index;
