using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class UserMedicalCondition
    {
        public Guid UserId { get; set; }
        public int ConditionId { get; set; }

        public User User { get; set; } = null!;
        public MedicalCondition Condition { get; set; } = null!;
    }
}
