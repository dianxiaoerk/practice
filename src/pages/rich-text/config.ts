//生成唯一link
const linkKey = '_link_';
export const generateNextLinkKey = (obj: Record<string, any>) => {
  if (!obj) return `${linkKey}1`;
  // 提取所有 _link_ 开头的键
  const linkKeys = Object.keys(obj).filter((key) => key.startsWith(linkKey));

  // 提取数字部分并找到最大值
  const maxNumber = linkKeys.reduce((max, key) => {
    const number = parseInt(key.replace(linkKey, ''), 10); // 提取数字
    return number > max ? number : max;
  }, 0);

  // 生成下一个数字
  return `${linkKey}${maxNumber + 1}`;
};
