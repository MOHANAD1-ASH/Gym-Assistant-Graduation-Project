using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class ChatMessage
    {
        public Guid ConversationId { get; set; }
        public int MessageNo { get; set; }
        public ChatSender Sender { get; set; }
        public string Text { get; set; } = string.Empty;
        public DateTime SentAt { get; set; }

        public Conversation Conversation { get; set; } = null!;
    }
}
