import { useState } from 'react';
import { MenuOutlined } from '@ant-design/icons';
import { DragItem } from './components/DragElement';
import DragElementDemo from './components/DragElement/demo';

interface DragItem {
  id: number;
  name: string;
  age: number;
  job: string;
}

const demo: DragItem[] = [
  { id: 1, name: '王小明', age: 28, job: '前端开发' },
  { id: 2, name: '李华', age: 32, job: '产品经理' },
  { id: 3, name: '张伟', age: 25, job: 'UI设计师' },
  { id: 4, name: '刘芳', age: 29, job: '数据分析师' },
  { id: 5, name: '陈晨', age: 35, job: '后端开发' },
  { id: 6, name: '杨洋', age: 27, job: '测试工程师' },
  { id: 7, name: '周杰', age: 31, job: '运维工程师' },
  { id: 8, name: '吴丽', age: 26, job: '市场营销' },
  { id: 9, name: '赵刚', age: 33, job: '项目经理' },
  { id: 10, name: '孙燕', age: 30, job: '人力资源' },
];

const DragPage = () => {
  const [list, setList] = useState<DragItem[]>(demo);

  const moveItem = (dragIndex: number, hoverIndex: number) => {
    setList((prevList) => {
      const newList = [...prevList];
      const dragItem = newList[dragIndex];
      if (!dragItem) return prevList;

      newList.splice(dragIndex, 1);
      newList.splice(hoverIndex, 0, dragItem);
      return newList;
    });
  };

  return (
    <>
      <table border={1} style={{ margin: '0px auto', width: 500, textAlign: 'center' }}>
        <thead>
          <tr>
            <th>拖动</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>职业</th>
          </tr>
        </thead>
        <tbody>
          {list.map((item, index) => (
            <DragItem key={item.id} type="table" data={item} index={index} moveItem={moveItem}>
              <tr>
                <td data-drag={true} data-drop={true}>
                  <MenuOutlined style={{ fontSize: 20 }} />
                </td>
                <td>{item.name}</td>
                <td>{item.age}</td>
                <td>{item.job}</td>
              </tr>
            </DragItem>
          ))}
        </tbody>
      </table>
      <DragElementDemo />
    </>
  );
};

export default DragPage;
