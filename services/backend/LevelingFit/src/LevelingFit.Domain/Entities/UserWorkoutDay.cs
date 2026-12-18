using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class UserWorkoutDay
    {
        public Guid UserId { get; set; }
        public DayOfWeek DayOfWeek { get; set; }

        public User User { get; set; } = null!;
    }
}
