using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class Conversation
    {
        public Guid ConversationId { get; set; }
        public Guid UserId { get; set; }
        public DateTime StartedAt { get; set; }

        public User User { get; set; } = null!;
        public ICollection<ChatMessage> Messages { get; set; } = new List<ChatMessage>();
        public ICollection<Meal> Meals { get; set; } = new List<Meal>();
    }
}
