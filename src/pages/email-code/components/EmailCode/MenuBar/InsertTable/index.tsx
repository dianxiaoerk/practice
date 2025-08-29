import { FC, useState, useCallback, ReactNode } from 'react';
import { Dropdown } from '@antd';
import { ToolbarButton } from '../ToolbarButton';
import { Grid3X3 } from 'lucide-react';
import { useEmailCodeContext } from '../../emailCodeContext';
import styles from './index.less';

interface TableGridSelectorProps {
  onTableSelect: (rows: number, cols: number) => void;
  maxRows?: number;
  maxCols?: number;
}

const TableGridSelector: FC<TableGridSelectorProps> = ({ onTableSelect, maxRows = 8, maxCols = 8 }) => {
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);

  const handleCellHover = useCallback((row: number, col: number) => {
    setHoveredCell({ row, col });
  }, []);

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      onTableSelect(row + 1, col + 1);
    },
    [onTableSelect],
  );

  const renderGrid = () => {
    const cells = [];
    for (let row = 0; row < maxRows; row++) {
      for (let col = 0; col < maxCols; col++) {
        const isHighlighted = hoveredCell && row <= hoveredCell.row && col <= hoveredCell.col;
        cells.push(
          <div
            key={`${row}-${col}`}
            className={`${styles.gridCell} ${isHighlighted ? styles.highlighted : ''}`}
            onMouseEnter={() => handleCellHover(row, col)}
            onClick={() => handleCellClick(row, col)}
          />,
        );
      }
    }
    return cells;
  };

  const getSizeText = () => {
    if (!hoveredCell) return '请选择表格大小';
    return `${hoveredCell.row + 1}行 × ${hoveredCell.col + 1}列`;
  };

  return (
    <div className={styles.tableGridSelector}>
      <div className={styles.title}>插入表格</div>
      <div className={styles.gridContainer}>{renderGrid()}</div>
      <div className={styles.sizeDisplay}>{getSizeText()}</div>
    </div>
  );
};

type InsertTableProps = {
  children?: ReactNode;
};

export const InsertTable: FC<InsertTableProps> = ({ children }) => {
  const { editor } = useEmailCodeContext();
  const [open, setOpen] = useState(false);

  const handleTableSelect = useCallback(
    (rows: number, cols: number) => {
      if (editor) {
        editor
          .chain()
          .focus()
          .insertTable({
            rows,
            cols,
            withHeaderRow: true,
          })
          .run();
        setOpen(false);
      }
    },
    [editor],
  );

  const handleOpenChange = useCallback((visible: boolean) => {
    setOpen(visible);
  }, []);

  const dropdownContent = <TableGridSelector onTableSelect={handleTableSelect} maxRows={8} maxCols={8} />;

  return (
    <Dropdown open={open} onOpenChange={handleOpenChange} popupRender={() => dropdownContent} placement="bottom" trigger={['click']}>
      {children ? children : <ToolbarButton title={'插入表格'} Icon={Grid3X3} />}
    </Dropdown>
  );
};
