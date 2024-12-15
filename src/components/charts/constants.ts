export const getResponsiveHeight = (width: number) => {
  if (width < 576) return '300px';
  if (width < 768) return '350px';
  return '400px';
};
