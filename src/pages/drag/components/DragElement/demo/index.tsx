import React, { useState } from 'react';
import { MenuOutlined, DragOutlined } from '@ant-design/icons';
import { DragItem } from '../DragItem';
import { DRAG_CONFIG } from '../config';
import { DragCallbacks, DragData } from '../types';
import styles from './index.less';
import classNames from 'classnames';

interface DemoItem extends DragData {
  title: string;
  description: string;
  priority: number;
}

const demoData: DemoItem[] = [
  { id: 1, title: '任务1', description: '完成首页开发', priority: 1 },
  { id: 2, title: '任务2', description: '实现用户认证', priority: 2 },
  { id: 3, title: '任务3', description: '优化性能', priority: 3 },
  { id: 4, title: '任务4', description: '修复BUG', priority: 4 },
];

/**
 * DragElement 使用示例
 *
 * 本示例展示了 DragElement 的各种使用方式：
 * 1. 基础拖拽功能
 * 2. 自定义样式
 * 3. 拖拽回调
 * 4. 方向限制
 * 5. 自定义手柄
 */
const DragElementDemo: React.FC = () => {
  // 基础列表数据
  const [basicList, setBasicList] = useState<DemoItem[]>(demoData);
  // 自定义样式列表数据
  const [styledList, setStyledList] = useState<DemoItem[]>(demoData);
  // 方向限制列表数据
  const [horizontalList, setHorizontalList] = useState<DemoItem[]>(demoData);

  // 基础移动处理函数
  const handleBasicMove = (dragIndex: number, hoverIndex: number) => {
    const newList = [...basicList];
    const dragItem = newList[dragIndex];
    if (!dragItem) return;
    newList.splice(dragIndex, 1);
    newList.splice(hoverIndex, 0, dragItem);

    setBasicList(newList);
  };

  // 带样式的移动处理函数
  const handleStyledMove = (dragIndex: number, hoverIndex: number) => {
    const newList = [...styledList];
    const dragItem = newList[dragIndex];
    if (!dragItem) return;
    newList.splice(dragIndex, 1);
    newList.splice(hoverIndex, 0, dragItem);
    setStyledList(newList);
  };

  // 水平移动处理函数
  const handleHorizontalMove = (dragIndex: number, hoverIndex: number) => {
    const newList = [...horizontalList];
    const dragItem = newList[dragIndex];
    if (!dragItem) return;
    newList.splice(dragIndex, 1);
    newList.splice(hoverIndex, 0, dragItem);
    setHorizontalList(newList);
  };

  // 拖拽回调处理
  const handleDragCallbacks: DragCallbacks<DemoItem> = {
    onDragStart: (item) => {
      // eslint-disable-next-line no-console
      console.log('开始拖拽:', item);
    },
    onDragEnd: (item) => {
      // eslint-disable-next-line no-console
      console.log('结束拖拽:', item);
    },
    onHover: (dragIndex, hoverIndex) => {
      // eslint-disable-next-line no-console
      console.log('hover:', dragIndex, '>', hoverIndex);
    },
  };

  return (
    <div className={styles.dragDemo}>
      {/* 1. 基础用法示例 */}
      <section className={styles.demoSection}>
        <h2>基础用法</h2>
        <div className={styles.demoList}>
          {basicList.map((item, index) => (
            <DragItem key={item.id} type="basic" data={item} index={index} moveItem={handleBasicMove}>
              <div className={styles.demoItem}>
                <MenuOutlined className="handle" data-handle />
                <span>{item.title}</span>
                <span>{item.description}</span>
              </div>
            </DragItem>
          ))}
        </div>
      </section>

      {/* 2. 自定义样式示例 */}
      <section className={styles.demoSection}>
        <h2>自定义样式</h2>
        <div className={styles.demoList}>
          {styledList.map((item, index) => (
            <DragItem<DemoItem>
              key={item.id}
              type="styled"
              data={item}
              index={index}
              moveItem={handleStyledMove}
              style={{
                dragging: {
                  backgroundColor: '#e6f7ff',
                  transform: 'scale(1.05)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                },
                handle: {
                  cursor: 'grab',
                },
              }}
              callbacks={handleDragCallbacks}
            >
              <div className={classNames(styles.demoItem, styles.styled)}>
                <DragOutlined className="handle" data-handle />
                <span className="title">{item.title}</span>
                <span className="description">{item.description}</span>
                <span className="priority">优先级: {item.priority}</span>
              </div>
            </DragItem>
          ))}
        </div>
      </section>

      {/* 3. 水平拖拽示例 */}
      <section className={styles.demoSection}>
        <h2>水平拖拽</h2>
        <div className={classNames(styles.demoList, styles.horizontal)}>
          {horizontalList.map((item, index) => (
            <DragItem
              key={item.id}
              type="horizontal"
              data={item}
              index={index}
              moveItem={handleHorizontalMove}
              options={{
                allowHorizontal: true,
                allowVertical: false,
              }}
              style={{
                dragging: {
                  ...DRAG_CONFIG.STYLE.DRAGGING,
                  backgroundColor: '#f6ffed',
                },
              }}
            >
              <div className={classNames(styles.demoItem, styles.card)}>
                <MenuOutlined className="handle" data-handle />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </DragItem>
          ))}
        </div>
      </section>
    </div>
  );
};

export default DragElementDemo;
