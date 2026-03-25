interface MessageBubbleProps {
  message: string;
  timestamp: string;
  isSent: boolean;
  senderName?: string;
}

export function MessageBubble({ message, timestamp, isSent, senderName }: MessageBubbleProps) {
  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-md ${isSent ? 'items-end' : 'items-start'} flex flex-col`}>
        {!isSent && senderName && (
          <p className="text-xs mb-1 px-1" style={{ color: '#9D9D9D' }}>
            {senderName}
          </p>
        )}
        <div
          className="px-4 py-2 rounded-lg"
          style={
            isSent
              ? { backgroundColor: '#E79824', color: '#FFFFFF' }
              : { backgroundColor: '#F5F5F5', color: '#4E4D4D' }
          }
        >
          <p className="text-sm" style={{ lineHeight: '1.5' }}>
            {message}
          </p>
        </div>
        <p className="text-xs mt-1 px-1" style={{ color: '#9D9D9D' }}>
          {timestamp}
        </p>
      </div>
    </div>
  );
}
