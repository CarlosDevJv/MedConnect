import { Users, Circle } from 'lucide-react';

interface ChatUser {
  id: string;
  name: string;
  role: string;
  online: boolean;
  unreadCount?: number;
  lastMessage?: string;
}

interface ChatSidebarProps {
  users: ChatUser[];
  activeUserId: string;
  onSelectUser: (userId: string) => void;
}

export function ChatSidebar({ users, activeUserId, onSelectUser }: ChatSidebarProps) {
  return (
    <div className="bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
          Chat Interno
        </h2>
        <p className="text-xs mt-1" style={{ color: '#9D9D9D' }}>
          {users.filter(u => u.online).length} usuários online
        </p>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto chat-scrollbar">
        <div className="p-2">
          {users.map((user) => {
            const isActive = user.id === activeUserId;

            return (
              <button
                key={user.id}
                onClick={() => onSelectUser(user.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors mb-1 ${
                  isActive ? '' : 'hover:bg-gray-50'
                }`}
                style={
                  isActive
                    ? { backgroundColor: '#FEF3E7' }
                    : {}
                }
              >
                {/* Avatar */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <Users size={20} style={{ color: '#9D9D9D' }} />
                  </div>
                  {/* Online Indicator */}
                  {user.online && (
                    <Circle
                      size={12}
                      className="absolute bottom-0 right-0 fill-current"
                      style={{ color: '#10B981' }}
                    />
                  )}
                </div>

                {/* User Info */}
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold truncate" style={{ color: '#4E4D4D' }}>
                      {user.name}
                    </p>
                    {user.unreadCount && user.unreadCount > 0 && (
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-semibold"
                        style={{ backgroundColor: '#E79824', color: '#FFFFFF' }}
                      >
                        {user.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-xs truncate" style={{ color: '#9D9D9D' }}>
                    {user.role}
                  </p>
                  {user.lastMessage && (
                    <p className="text-xs truncate mt-1" style={{ color: '#9D9D9D' }}>
                      {user.lastMessage}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}