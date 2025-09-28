export function UserAvatar({ user, size = 'small' }) {
  const sizeClasses = {
    small: 'w-8 h-8 text-xs',
    large: 'w-12 h-12 text-sm'
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-primary text-white flex items-center justify-center font-semibold`}>
      {user.name.charAt(0).toUpperCase()}
    </div>
  );
}