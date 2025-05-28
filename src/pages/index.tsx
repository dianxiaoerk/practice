import { MainLayout } from '@/layouts/MainLayout';

import { FC } from 'react';
import { Outlet } from 'react-router-dom';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { DndProvider } from 'react-dnd';

const Index: FC = () => {
  return (
    <DndProvider backend={HTML5Backend}>
      <MainLayout>
        <Outlet />
      </MainLayout>
    </DndProvider>
  );
};

export default Index;
