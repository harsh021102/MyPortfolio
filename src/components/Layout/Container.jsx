import { cn } from '../../utils/cn';

const Container = ({ as: Tag = 'div', children, className }) => (
  <Tag className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}>{children}</Tag>
);

export default Container;
