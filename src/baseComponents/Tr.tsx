import { FC } from "react";

interface TProps extends React.HTMLAttributes<HTMLTableRowElement> {
  // React+emotion некорректно отрабатывает isSelected, isNotFirstRow, isHover в E:\Программирование\Vampire the masquerade\project\src\commonComponents\StyledRow.tsx
  // Поэтому явно его исключаем из пропсов tr
  isSelected?: boolean;
  isNotFirstRow?: boolean;
  isHover?: boolean;
}

export const Tr: FC<TProps> = ({
  isSelected: _,
  isNotFirstRow: _isNotFirstRow,
  isHover: _isHover,
  ...props
}) => {
  return <tr {...props} />;
};
