using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class UserStreak
    {
        public Guid UserId { get; set; }
        public StreakType StreakType { get; set; }
        public int CurrentCount { get; set; }            
        public int LongestCount { get; set; }
        public DateOnly LastActivityDate { get; set; }

        public User User { get; set; } = null!;
    }
}
